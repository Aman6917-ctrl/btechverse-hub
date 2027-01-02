// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { createProgress } from "../../server/progress.mjs";
import { createReminders, endingSoon } from "../../server/reminders.mjs";
import { mergeItems, type Items } from "@/lib/progress-store";

const env = { FIREBASE_SERVICE_ACCOUNT: "{}", RESEND_API_KEY: "test", CRON_SECRET: "test-cron" };

describe("progress sync", () => {
  it("keeps the newer change, including an un-tick", () => {
    expect(mergeItems({ "s|a": [1, 5] }, { "s|a": [0, 9], "n|a": ["hi", 2] })).toEqual({ "s|a": [0, 9], "n|a": ["hi", 2] });
  });

  it("merges with what the account has and drops junk", async () => {
    let stored: Items = { "s|a": [1, 10], "s|b": [1, 10] };
    const progress = createProgress({ env, load: async () => ({ ...stored }), save: async (_: string, items: Items) => void (stored = items) });
    const out = await progress.sync(JSON.stringify({ items: { "s|a": [0, 20], "s|b": [0, 5], "x|c": [1, 1], "s|d": ["bad", 1] } }), { uid: "u1" });
    expect(out.body.items).toEqual({ "s|a": [0, 20], "s|b": [1, 10] });
    expect(stored).toEqual(out.body.items);
  });
});

describe("plan reminders", () => {
  const now = Date.now();
  const bought = (uid: string, daysLeft: number) => ({
    orderId: `${uid}-${daysLeft}`,
    uid,
    email: `${uid}@example.test`,
    planName: "Plus",
    validDays: 30,
    paidAt: new Date(now - (30 - daysLeft) * 86_400_000).toISOString(),
  });

  it("picks only plans about to end, and not after a renewal", () => {
    const due = endingSoon([bought("a", 3), bought("b", 12), bought("c", -1), bought("d", 2), bought("d", 30)], now);
    expect(due.map((p: { uid: string }) => p.uid)).toEqual(["a"]);
  });

  it("needs the secret and sends each reminder once", async () => {
    const claimed = new Set<string>();
    const send = vi.fn(async () => {});
    const reminders = createReminders({ env: { ...env, CRON_SECRET: "test-cron\n" }, list: async () => [bought("a", 3)], claim: async (id: string) => !claimed.has(id) && !!claimed.add(id), send });
    expect((await reminders.run("Bearer wrong")).statusCode).toBe(401);
    expect((await reminders.run("Bearer test-cron")).body).toEqual({ sent: 1, failed: 0 });
    expect((await reminders.run("Bearer test-cron")).body).toEqual({ sent: 0, failed: 0 });
    expect(send).toHaveBeenCalledTimes(1);
  });
});
