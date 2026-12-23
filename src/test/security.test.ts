// @vitest-environment node
import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import crypto from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { isAdminEmail, rateLimited, verifyIdToken } from "../../server/security.mjs";

const PROJECT = "btechverse-c469b";
let dir = "";
let privateKey = "";

function sign(claims: Record<string, unknown>) {
  const b64 = (v: unknown) => Buffer.from(JSON.stringify(v)).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const body = `${b64({ alg: "RS256", kid: "test" })}.${b64({
    aud: PROJECT, iss: `https://securetoken.google.com/${PROJECT}`,
    sub: "user-1", email: "A@Example.test", iat: now, exp: now + 3600, ...claims,
  })}`;
  return `${body}.${crypto.sign("RSA-SHA256", Buffer.from(body), privateKey).toString("base64url")}`;
}

describe("token verification", () => {
  beforeAll(() => {
    // A throwaway certificate stands in for Google's signing certificate.
    dir = mkdtempSync(join(tmpdir(), "bv-test-"));
    execFileSync("openssl", ["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1",
      "-subj", "/CN=test", "-keyout", join(dir, "k.pem"), "-out", join(dir, "c.pem")], { stdio: "ignore" });
    privateKey = readFileSync(join(dir, "k.pem"), "utf8");
    const cert = readFileSync(join(dir, "c.pem"), "utf8");
    vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ test: cert })));
  });
  afterAll(() => {
    vi.unstubAllGlobals();
    rmSync(dir, { recursive: true, force: true });
  });

  it("accepts a correctly signed token", async () => {
    expect(await verifyIdToken(sign({}))).toEqual({ uid: "user-1", email: "a@example.test" });
  });
  it("rejects expired, foreign-project and tampered tokens", async () => {
    expect(await verifyIdToken(sign({ exp: 1 }))).toBeNull();
    expect(await verifyIdToken(sign({ aud: "someone-else" }))).toBeNull();
    const [h, , s] = sign({}).split(".");
    const forged = Buffer.from(JSON.stringify({ aud: PROJECT, sub: "admin" })).toString("base64url");
    expect(await verifyIdToken(`${h}.${forged}.${s}`)).toBeNull();
    expect(await verifyIdToken("")).toBeNull();
  });
  it("checks admin emails and rate limits", () => {
    expect(isAdminEmail("nobody@example.test")).toBe(false);
    expect([1, 2, 3].map(() => rateLimited("k", 2))).toEqual([false, false, true]);
  });
});

describe("API server", () => {
  const port = 3902;
  const url = (path: string) => `http://127.0.0.1:${port}${path}`;
  let server: ChildProcess;

  beforeAll(async () => {
    server = spawn("node", ["server/api.mjs"], {
      env: { ...process.env, PORT: String(port), NODE_ENV: "production" }, stdio: "ignore",
    });
    for (let i = 0; i < 50; i++) {
      if (await fetch(url("/health")).then((r) => r.ok, () => false)) return;
      await new Promise((r) => setTimeout(r, 100));
    }
    throw new Error("API did not start");
  });
  afterAll(() => {
    server.kill();
  });

  const post = (path: string) => fetch(url(path), { method: "POST", body: "{}" });

  it("requires login for paid and private endpoints", async () => {
    for (const path of ["/api/chat", "/api/upload-presign", "/api/book-session"]) {
      expect((await post(path)).status, path).toBe(401);
    }
    expect((await fetch(url("/api/presign?url=x"))).status).toBe(401);
  });
  it("does not run code in production", async () => {
    expect((await post("/api/run-code")).status).toBe(503);
  });
  it("only proxies LinkedIn images", async () => {
    for (const bad of ["https://media.licdn.com.evil.test/a.png", "http://127.0.0.1/", "nonsense"]) {
      expect((await fetch(url(`/api/mentor-image?url=${encodeURIComponent(bad)}`))).status, bad).toBe(400);
    }
  });
  it("refuses signaling without a token", async () => {
    const { io } = await import("socket.io-client");
    const socket = io(`http://127.0.0.1:${port}`, { transports: ["websocket"], reconnection: false });
    const message = await new Promise<string>((resolve) => {
      socket.on("connect", () => resolve("connected"));
      socket.on("connect_error", (err) => resolve(err.message));
    });
    socket.close();
    expect(message).toContain("log in");
  });
});
