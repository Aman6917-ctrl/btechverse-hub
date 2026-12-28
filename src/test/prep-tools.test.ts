// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { APTITUDE, TECHNICAL } from "@/data/practiceBank";
import { streakOf } from "@/lib/daily";
import { buildPlan, weeksUntil } from "@/lib/planner";
import { readiness } from "@/lib/readiness";
import { handleResume } from "../../server/resume.mjs";
import { createPayments } from "../../server/payments.mjs";

describe("preparation tools", () => {
  it("has well formed questions", () => {
    for (const m of [...APTITUDE, ...TECHNICAL]) {
      expect(new Set(m.options).size).toBe(4);
      expect(m.options[m.answer]).toBeTruthy();
    }
  });
  it("counts a streak and keeps it until today is missed too", () => {
    expect(streakOf(["2026-03-01", "2026-03-02"], "2026-03-02")).toBe(2);
    expect(streakOf(["2026-03-01", "2026-03-02"], "2026-03-03")).toBe(2);
    expect(streakOf(["2026-03-01"], "2026-03-03")).toBe(0);
  });
  it("plans every topic whether weeks are few or many", () => {
    expect(weeksUntil("2026-01-15", new Date("2026-01-01T10:00:00"))).toBe(3);
    expect(weeksUntil("2025-01-01", new Date("2026-01-01T10:00:00"))).toBe(0);
    for (const weeks of [1, 3, 24]) {
      const dsa = buildPlan(weeks, 2).map((w) => w[0].topic).join(", ");
      expect(dsa).toContain("Arrays and strings");
      expect(dsa).toContain("Dynamic programming");
    }
  });
  it("starts readiness at zero and counts correct answers", () => {
    expect(readiness(new Set(), {}).overall).toBe(0);
    const all = Object.fromEntries(APTITUDE.map((m) => [m.id, true]));
    expect(readiness(new Set(), all).areas[1].score).toBe(100);
  });
  it("accepts only a PDF and returns the review", async () => {
    const env = { GEMINI_API_KEY: "test" };
    const request = vi.fn(async () => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: '{"summary":"Ok","ats":["Use headings"]}' }] } }] })));
    expect((await handleResume(JSON.stringify({ pdf: "aGVsbG8=" }), "u", { env, request })).statusCode).toBe(400);
    expect(request).not.toHaveBeenCalled();
    const out = await handleResume(JSON.stringify({ pdf: Buffer.from("%PDF-1.4").toString("base64") }), "u", { env, request });
    expect(out.body).toEqual({ summary: "Ok", missingSkills: [], projects: [], formatting: [], ats: ["Use headings"] });
  });
  it("opens Pro tools for Pro and the old Interview Ready plan only", async () => {
    const env = { PAYMENTS_ENABLED: "true", RAZORPAY_KEY_ID: "k", RAZORPAY_KEY_SECRET: "s", RAZORPAY_WEBHOOK_SECRET: "w", FIREBASE_SERVICE_ACCOUNT: "{}" };
    const has = (plan: string) =>
      createPayments({ env, find: async () => [{ orderId: "o", plan, validDays: 30, paidAt: new Date().toISOString() }] }).hasPro({ uid: "u" });
    expect(await has("pro")).toBe(true);
    expect(await has("interview")).toBe(true);
    expect(await has("plus")).toBe(false);
    expect(await has("starter")).toBe(false);
  });
});
