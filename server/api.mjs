/**
 * Dev API server: REST on /api/* + Socket.IO signaling on /socket.io (same port).
 *
 * Run: npm run dev:api  →  node --import tsx/esm server/api.mjs  (port 3001)
 * Full dev: npm run dev  →  api + Vite :8080 (proxies /api and /socket.io → :3001)
 *
 * Startup order: loadEnv → createServer → attachSignaling(server) → server.listen()
 */
import http from "http";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = join(__dirname, "..", ".env");
  try {
    const content = readFileSync(envPath, "utf-8");
    for (const line of content.split("\n")) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
      if (m) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "").trim();
    }
  } catch (_) {}
}

loadEnv();

// Render/Railway set PORT; local dev uses CHAT_API_PORT or 3001
const PORT = Number(process.env.PORT) || Number(process.env.CHAT_API_PORT) || 3001;
const { getPresignedUrl, getUploadPresignedUrl } = await import("./presign.mjs");
const { handleChat } = await import("./chat.mjs");
const { handleHrFeedback } = await import("./hr-feedback.mjs");
const { handleMentor, handleVoice, MENTOR_FREE } = await import("./ai-mentor.mjs");
const { handleResume } = await import("./resume.mjs");
const { handleBookSession } = await import("./book-session.mjs");
const { handleInterest } = await import("./interest.mjs");
const { createPayments } = await import("./payments.mjs");
const payments = createPayments();
const { createProgress } = await import("./progress.mjs");
const progress = createProgress();
const { createReminders } = await import("./reminders.mjs");
const reminders = createReminders();
const { handleRunCode } = await import("./run-code.mjs");
const { getUser, isAdminEmail, rateLimited } = await import("./security.mjs");

const DEFAULT_ALLOWED_ORIGINS = [
  "https://btechverse.online",
  "https://www.btechverse.online",
  "http://localhost:8080",
  "http://127.0.0.1:8080",
];

function getAllowedOrigins() {
  const fromEnv = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return fromEnv.length > 0 ? fromEnv : DEFAULT_ALLOWED_ORIGINS;
}

function setCors(req, res) {
  const origin = req.headers.origin;
  const allowed = getAllowedOrigins();
  if (origin && allowed.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

const MAX_BODY_BYTES = 200_000;

function send(res, statusCode, body) {
  if (res.headersSent) return;
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

async function readBody(req, limit = MAX_BODY_BYTES) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw Object.assign(new Error("Request is too large."), { status: 413 });
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8") || "{}";
}

/** Signed-in + rate limit. Sends the error response itself and returns null when refused. */
async function requireUser(req, res, route, perMinute) {
  const user = await getUser(req);
  if (!user) {
    send(res, 401, { error: "Please log in again to use this feature." });
    return null;
  }
  if (rateLimited(`${route}:${user.uid}`, perMinute)) {
    send(res, 429, { error: "Too many requests. Wait a minute and try again." });
    return null;
  }
  return user;
}

const isLoopback = (req) => /^(::1|127\.|::ffff:127\.)/.test(req.socket.remoteAddress || "");

/** Arbitrary code execution: local development only, unless explicitly enabled. */
function codeRunnerAllowed(req) {
  if (process.env.ENABLE_CODE_RUNNER === "true") return true;
  return !process.env.RENDER && process.env.NODE_ENV !== "production" && isLoopback(req);
}

async function route(req, res, url) {
  const pathname = url.pathname.replace(/\/+/g, "/").replace(/\/$/, "") || "/";
  const method = (req.method || "GET").toUpperCase();
  const is = (m, path) => method === m && pathname === path;

  if (is("GET", "/") || is("GET", "/health")) return send(res, 200, { ok: true });

  if (is("GET", "/api/presign")) {
    if (!(await requireUser(req, res, "presign", 60))) return;
    const target = url.searchParams.get("url");
    if (!target) return send(res, 400, { error: "Missing url query" });
    const { url: signed } = await getPresignedUrl(target);
    return send(res, 200, { url: signed });
  }

  if (is("POST", "/api/upload-presign")) {
    const user = await requireUser(req, res, "upload", 20);
    if (!user) return;
    if (!isAdminEmail(user.email)) return send(res, 403, { error: "Admin only" });
    const data = JSON.parse(await readBody(req));
    const { uploadUrl, fileUrl } = await getUploadPresignedUrl({
      branchCode: data.branchCode,
      category: data.category,
      fileName: data.fileName,
      contentType: data.contentType,
    });
    return send(res, 200, { uploadUrl, fileUrl });
  }

  if (is("POST", "/api/chat")) {
    if (!(await requireUser(req, res, "chat", 20))) return;
    const out = await handleChat(await readBody(req));
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/hr-feedback")) {
    const user = await requireUser(req, res, "hr-feedback", 10);
    if (!user) return;
    if (!(await payments.hasPlan(user))) return send(res, 402, { error: "AI feedback needs a paid plan. Pick one in the Plans section." });
    const out = await handleHrFeedback(await readBody(req));
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/mentor")) {
    const user = await requireUser(req, res, "mentor", 10);
    if (!user) return;
    if (!MENTOR_FREE && !(await payments.hasPlan(user))) return send(res, 402, { error: "AI Mentor needs a paid plan. Pick one in the Plans section." });
    const out = await handleMentor(await readBody(req), user.uid);
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/mentor-voice")) {
    const user = await requireUser(req, res, "mentor-voice", 10);
    if (!user) return;
    if (!MENTOR_FREE && !(await payments.hasPlan(user))) return send(res, 402, { error: "AI Mentor needs a paid plan. Pick one in the Plans section." });
    const out = await handleVoice(user.uid);
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/resume")) {
    const user = await requireUser(req, res, "resume", 3);
    if (!user) return;
    if (!(await payments.hasPro(user))) return send(res, 402, { error: "Resume Analyzer is part of the Pro plan." });
    // Base64 of a 2 MB PDF is about 2.8 MB.
    const out = await handleResume(await readBody(req, 3_000_000), user.uid);
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/run-code")) {
    if (!codeRunnerAllowed(req)) {
      return send(res, 503, {
        error: "Running Python, Java, C and C++ is temporarily unavailable. JavaScript and TypeScript work in your browser.",
      });
    }
    if (!(await requireUser(req, res, "run-code", 15))) return;
    const out = await handleRunCode(await readBody(req));
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/book-session")) {
    const user = await requireUser(req, res, "book", 3);
    if (!user) return;
    const body = await readBody(req);
    let mentorName = "";
    try {
      mentorName = JSON.parse(body).mentorName || "";
    } catch {
      /* handleBookSession rejects it */
    }
    const release = await payments.claimSession(user, mentorName);
    if (!release) return send(res, 402, { error: "Mentor sessions come with the Pro plan. See the Plans section." });
    const out = await handleBookSession(body);
    if (out.statusCode !== 200) await release().catch((err) => console.error("[book-session] release failed:", err.message));
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/interest")) {
    const user = await requireUser(req, res, "interest", 5);
    if (!user) return;
    const out = await handleInterest(await readBody(req), user);
    return send(res, out.statusCode, out.body);
  }

  if (is("GET", "/api/payments/config")) {
    const out = payments.config();
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/payments/order") || is("POST", "/api/payments/verify")) {
    const user = await requireUser(req, res, "payments", 10);
    if (!user) return;
    const step = pathname.endsWith("/order") ? "order" : "verify";
    const out = await payments[step](await readBody(req), user);
    return send(res, out.statusCode, out.body);
  }

  if (is("GET", "/api/payments/mine")) {
    const user = await requireUser(req, res, "my-plans", 30);
    if (!user) return;
    const out = await payments.mine(user);
    return send(res, out.statusCode, out.body);
  }

  if (is("POST", "/api/progress")) {
    const user = await requireUser(req, res, "progress", 40);
    if (!user) return;
    const out = await progress.sync(await readBody(req, 1_200_000), user);
    return send(res, out.statusCode, out.body);
  }

  // Called by the daily GitHub Actions job; the secret is the proof.
  if (is("POST", "/api/cron/reminders")) {
    const out = await reminders.run(req.headers.authorization);
    return send(res, out.statusCode, out.body);
  }

  // Called by Razorpay, so there is no login; the signature is the proof.
  if (is("POST", "/api/payments/webhook")) {
    const out = await payments.webhook(await readBody(req), req.headers["x-razorpay-signature"]);
    return send(res, out.statusCode, out.body);
  }

  // Proxy LinkedIn photos (hotlinking is blocked). Only LinkedIn hosts are fetched.
  if (is("GET", "/api/mentor-image")) {
    let target;
    try {
      target = new URL(url.searchParams.get("url") || "");
    } catch {
      return send(res, 400, { error: "Invalid url" });
    }
    if (target.protocol !== "https:" || !target.hostname.endsWith(".licdn.com")) {
      return send(res, 400, { error: "Invalid url" });
    }
    const resp = await fetch(target, {
      headers: { "User-Agent": "Mozilla/5.0", Referer: "https://www.linkedin.com/" },
    });
    const contentType = resp.headers.get("content-type") || "";
    if (!resp.ok || !contentType.startsWith("image/")) return send(res, 502, { error: "Image fetch failed" });
    res.writeHead(200, { "Content-Type": contentType, "Cache-Control": "public, max-age=86400" });
    return res.end(Buffer.from(await resp.arrayBuffer()));
  }

  return send(res, 404, { error: "Not found" });
}

const server = http.createServer(async (req, res) => {
  // Socket.IO handles /socket.io on the same server.
  if ((req.url || "").startsWith("/socket.io")) return;

  setCors(req, res);
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    await route(req, res, new URL(req.url || "/", "http://localhost"));
  } catch (err) {
    console.error("[api]", req.method, req.url?.split("?")[0], err);
    const status = err?.status || (err instanceof SyntaxError ? 400 : 500);
    send(res, status, { error: status === 500 ? "Something went wrong on the server." : err.message });
  }
});

// ---------------------------------------------------------------------------
// Phase 1 signaling: Socket.IO on the SAME http.Server (port 3001)
// Requires: npm install socket.io — run api with: node server/api.mjs (or npm start)
// ---------------------------------------------------------------------------
const { attachSignaling } = await import("./signaling/attach.mjs");
attachSignaling(server, { allowedOrigins: getAllowedOrigins() });

server.listen(PORT, () => {
  console.log(
    `API: http://localhost:${PORT} (presign + chat + book-session + signaling /socket.io)`
  );
}).on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} in use. Run: kill $(lsof -t -i:${PORT})`);
    process.exit(1);
  }
  throw err;
});
