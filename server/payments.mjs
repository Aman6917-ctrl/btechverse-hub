/**
 * Razorpay payments for paid plans.
 * Off unless PAYMENTS_ENABLED=true and every key below is set:
 *   RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET, FIREBASE_SERVICE_ACCOUNT (JSON)
 * The price is always decided here. A purchase is stored once per order in Firestore "purchases",
 * which browsers cannot read or write (no rule allows it).
 */
import crypto from "node:crypto";
import { Resend } from "resend";
import { normalizeFromEmail } from "./email-from.mjs";

export const PAID_PLANS = {
  starter: { name: "Starter", amount: 19900, validDays: 30 },
  interview: { name: "Interview Ready", amount: 59900, validDays: 45 },
};

const fail = (statusCode, error) => ({ statusCode, body: { error } });
const parse = (raw) => {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

function signatureMatches(payload, signature, secret) {
  const expected = Buffer.from(crypto.createHmac("sha256", secret).update(payload).digest("hex"));
  const given = Buffer.from(String(signature || ""));
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}

/** Creates the document; returns false when it already exists. */
async function saveToFirestore(serviceAccountJson, id, data) {
  const account = JSON.parse(serviceAccountJson);
  const now = Math.floor(Date.now() / 1000);
  const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: account.client_email,
    scope: "https://www.googleapis.com/auth/datastore",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 600,
  })}`;
  const jwt = `${unsigned}.${crypto.sign("RSA-SHA256", Buffer.from(unsigned), account.private_key).toString("base64url")}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }),
  });
  if (!tokenRes.ok) throw new Error(`Google token request failed (${tokenRes.status})`);
  const { access_token: token } = await tokenRes.json();

  const fields = Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      typeof value === "number" ? { integerValue: String(value) } : { stringValue: String(value) },
    ]),
  );
  const res = await fetch(
    `https://firestore.googleapis.com/v1/projects/${account.project_id}/databases/(default)/documents/purchases?documentId=${encodeURIComponent(id)}`,
    {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ fields }),
    },
  );
  if (res.status === 409) return false;
  if (!res.ok) throw new Error(`Firestore write failed (${res.status})`);
  return true;
}

async function emailAdmin(env, purchase) {
  if (!env.RESEND_API_KEY || !env.BOOK_SESSION_ADMIN_EMAIL) return;
  await new Resend(env.RESEND_API_KEY).emails.send({
    from: normalizeFromEmail(env.RESEND_FROM_EMAIL),
    to: env.BOOK_SESSION_ADMIN_EMAIL,
    subject: `New payment: ${purchase.planName} (₹${purchase.amount / 100})`,
    text: `${purchase.email} paid for ${purchase.planName}.\nOrder: ${purchase.orderId}\nPayment: ${purchase.paymentId}`,
  });
}

export function createPayments({ env = process.env, request = fetch, save, notify } = {}) {
  const store = save || ((id, data) => saveToFirestore(env.FIREBASE_SERVICE_ACCOUNT, id, data));
  const tell = notify || ((purchase) => emailAdmin(env, purchase));
  const enabled = () =>
    env.PAYMENTS_ENABLED === "true" &&
    !!(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET && env.RAZORPAY_WEBHOOK_SECRET && env.FIREBASE_SERVICE_ACCOUNT);
  const off = fail(503, "Payments are not open yet.");

  async function razorpay(path, body) {
    const res = await request(`https://api.razorpay.com/v1/${path}`, {
      method: body ? "POST" : "GET",
      headers: {
        Authorization: `Basic ${Buffer.from(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`).toString("base64")}`,
        "Content-Type": "application/json",
      },
      body: body && JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`Razorpay ${path} failed (${res.status})`);
    return res.json();
  }

  /** Stores a paid order. Safe to call from both the browser check and the webhook. */
  async function record(order, paymentId) {
    const planId = order.notes?.plan;
    const plan = Object.hasOwn(PAID_PLANS, planId) ? PAID_PLANS[planId] : null;
    if (!plan || order.status !== "paid" || order.amount_paid !== plan.amount) return false;
    const purchase = {
      orderId: order.id,
      paymentId,
      uid: order.notes.uid,
      email: order.notes.email,
      plan: planId,
      planName: plan.name,
      amount: plan.amount,
      validDays: plan.validDays,
      paidAt: new Date().toISOString(),
    };
    if (await store(order.id, purchase)) {
      await tell(purchase).catch((err) => console.error("[payments] email failed:", err.message));
    }
    return true;
  }

  return {
    config: () => ({ statusCode: 200, body: { enabled: enabled(), testMode: !!env.RAZORPAY_KEY_ID?.startsWith("rzp_test_") } }),

    async order(raw, user) {
      if (!enabled()) return off;
      const planId = parse(raw)?.plan;
      if (!Object.hasOwn(PAID_PLANS, planId)) return fail(400, "Unknown plan.");
      const order = await razorpay("orders", {
        amount: PAID_PLANS[planId].amount,
        currency: "INR",
        notes: { uid: user.uid, email: user.email, plan: planId },
      });
      return { statusCode: 200, body: { orderId: order.id, amount: order.amount, keyId: env.RAZORPAY_KEY_ID } };
    },

    async verify(raw, user) {
      if (!enabled()) return off;
      const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = parse(raw) || {};
      if (!/^order_\w+$/.test(orderId) || !signatureMatches(`${orderId}|${paymentId}`, signature, env.RAZORPAY_KEY_SECRET)) {
        return fail(400, "Payment could not be verified.");
      }
      const order = await razorpay(`orders/${orderId}`);
      if (order.notes?.uid !== user.uid) return fail(403, "This payment belongs to another account.");
      const done = await record(order, paymentId);
      // Not captured yet: the webhook records it once Razorpay marks the order paid.
      return { statusCode: done ? 200 : 202, body: { status: done ? "paid" : "pending" } };
    },

    async webhook(raw, signature) {
      if (!enabled()) return off;
      if (!signatureMatches(raw, signature, env.RAZORPAY_WEBHOOK_SECRET)) return fail(400, "Bad signature.");
      const event = parse(raw);
      if (event?.event === "order.paid") {
        await record(event.payload.order.entity, event.payload.payment.entity.id);
      }
      return { statusCode: 200, body: { ok: true } };
    },
  };
}
