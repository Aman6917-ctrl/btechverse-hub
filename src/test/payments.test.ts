// @vitest-environment node
import crypto from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { createPayments } from "../../server/payments.mjs";

const env = {
  PAYMENTS_ENABLED: "true",
  RAZORPAY_KEY_ID: "rzp_test_x",
  RAZORPAY_KEY_SECRET: "test-secret",
  RAZORPAY_WEBHOOK_SECRET: "test-hook",
  FIREBASE_SERVICE_ACCOUNT: "{}",
};
const user = { uid: "u1", email: "student@example.test" };
const sign = (text: string, secret: string) => crypto.createHmac("sha256", secret).update(text).digest("hex");
const paid = { id: "order_1", status: "paid", amount_paid: 19900, notes: { uid: "u1", email: user.email, plan: "starter" } };

function setup(order: object = paid) {
  const saved = new Set<string>();
  const request = vi.fn(async () => new Response(JSON.stringify(order)));
  const save = vi.fn(async (id: string) => !saved.has(id) && !!saved.add(id));
  const notify = vi.fn(async () => {});
  return { request, save, notify, payments: createPayments({ env, request, save, notify }) };
}
const verifyBody = (signature = sign("order_1|pay_1", "test-secret")) =>
  JSON.stringify({ razorpay_order_id: "order_1", razorpay_payment_id: "pay_1", razorpay_signature: signature });
const hook = JSON.stringify({ event: "order.paid", payload: { order: { entity: paid }, payment: { entity: { id: "pay_1" } } } });

describe("payments", () => {
  it("stays off without configuration", async () => {
    const off = createPayments({ env: {} });
    expect(off.config().body.enabled).toBe(false);
    expect((await off.order('{"plan":"starter"}', user)).statusCode).toBe(503);
  });
  it("takes the price from the server, not the browser", async () => {
    const { payments, request } = setup({ id: "order_1", amount: 19900 });
    await payments.order('{"plan":"plus","amount":100}', user);
    const init = (request.mock.calls[0] as unknown as [string, RequestInit])[1];
    expect(JSON.parse(init.body as string).amount).toBe(29900);
  });
  it("rejects a forged signature and another user's order", async () => {
    const { payments, save } = setup();
    expect((await payments.verify(verifyBody("0".repeat(64)), user)).statusCode).toBe(400);
    expect((await payments.verify(verifyBody(), { uid: "u2", email: "x@example.test" })).statusCode).toBe(403);
    expect((await payments.webhook(hook, "bad")).statusCode).toBe(400);
    expect(save).not.toHaveBeenCalled();
  });
  it("records a purchase once even when browser and webhook both report it", async () => {
    const { payments, notify } = setup();
    expect((await payments.verify(verifyBody(), user)).body).toEqual({ status: "paid" });
    await payments.webhook(hook, sign(hook, "test-hook"));
    expect(notify).toHaveBeenCalledTimes(1);
  });
  it("does not record an underpaid order", async () => {
    const { payments, save } = setup({ ...paid, amount_paid: 100 });
    expect((await payments.verify(verifyBody(), user)).statusCode).toBe(202);
    expect(save).not.toHaveBeenCalled();
  });
  it("lists only the plans that are still valid", async () => {
    const day = 86_400_000;
    const find = vi.fn(async () => [
      { plan: "starter", validDays: 30, paidAt: new Date(Date.now() - 40 * day).toISOString() },
      { plan: "interview", validDays: 45, paidAt: new Date(Date.now() - day).toISOString() },
    ]);
    const out = await createPayments({ env, find, spent: async () => [] }).mine(user);
    expect((out.body as { plans: { plan: string }[] }).plans.map((p) => p.plan)).toEqual(["interview"]);
    expect(find).toHaveBeenCalledWith("u1");
  });
  it("allows one mentor session per paid plan, and returns it when the request fails", async () => {
    const used = new Set<string>();
    const find = async () => [{ orderId: "order_1", plan: "starter", validDays: 30, paidAt: new Date().toISOString() }];
    const payments = createPayments({
      env,
      find,
      take: async (id: string) => !used.has(id) && !!used.add(id),
      giveBack: async (id: string) => void used.delete(id),
      spent: async () => [...used],
    });
    const release = await payments.claimSession(user, "Mentor");
    expect(release).not.toBeNull();
    expect(await payments.claimSession(user, "Mentor")).toBeNull();
    expect((await payments.mine(user)).body).toMatchObject({ plans: [{ sessionAvailable: false }] });
    // The session is used up, but the rest of the plan is not.
    expect(await payments.hasPlan(user)).toBe(true);
    await release!();
    expect(await payments.claimSession(user, "Mentor")).not.toBeNull();
  });
  it("needs a plan for a session only while payments are open", async () => {
    const find = async () => [];
    expect(await createPayments({ env, find }).claimSession(user, "Mentor")).toBeNull();
    expect(await createPayments({ env: {}, find }).claimSession(user, "Mentor")).not.toBeNull();
  });

  it("sells only Plus and Pro, and gives a mentor session with Pro only", async () => {
    const { payments } = setup({ id: "order_1", amount: 29900 });
    expect((await payments.order('{"plan":"starter"}', user)).statusCode).toBe(400);
    expect((await payments.order('{"plan":"plus"}', user)).statusCode).toBe(200);

    const env = { PAYMENTS_ENABLED: "true", RAZORPAY_KEY_ID: "k", RAZORPAY_KEY_SECRET: "s", RAZORPAY_WEBHOOK_SECRET: "w", FIREBASE_SERVICE_ACCOUNT: "{}" };
    const bought = (plan: string) =>
      createPayments({ env, find: async () => [{ orderId: "o", plan, validDays: 30, paidAt: new Date().toISOString() }], take: async () => true, spent: async () => [] });
    expect(await bought("plus").claimSession(user, "Mentor")).toBeNull();
    expect(await bought("plus").hasPlan(user)).toBe(true);
    expect(await bought("pro").claimSession(user, "Mentor")).not.toBeNull();
    expect(await bought("starter").claimSession(user, "Mentor")).not.toBeNull();
  });
});
