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
  plus: { name: "Plus", amount: 29900, validDays: 30 },
  pro: { name: "Pro", amount: 69900, validDays: 45, session: true, pro: true },
  // No longer sold. Kept so students who bought them keep what they paid for.
  starter: { name: "Starter", amount: 19900, validDays: 30, session: true, retired: true },
  interview: { name: "Interview Ready", amount: 59900, validDays: 45, session: true, pro: true, retired: true },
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

export async function firestore(serviceAccountJson) {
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
  const root = `https://firestore.googleapis.com/v1/projects/${account.project_id}/databases/(default)/documents`;
  return (path, body, method = "POST") =>
    fetch(`${root}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
}

/** Firestore's typed fields as a plain object; we only store strings and whole numbers. */
export const decodeFields = (fields = {}) =>
  Object.fromEntries(
    Object.entries(fields).map(([key, value]) => [key, "integerValue" in value ? Number(value.integerValue) : value.stringValue]),
  );

/** Creates the document; returns false when it already exists. */
export async function saveToFirestore(serviceAccountJson, collection, id, data) {
  const post = await firestore(serviceAccountJson);
  const fields = Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      typeof value === "number" ? { integerValue: String(value) } : { stringValue: String(value) },
    ]),
  );
  const res = await post(`/${collection}?documentId=${encodeURIComponent(id)}`, { fields });
  if (res.status === 409) return false;
  if (!res.ok) throw new Error(`Firestore write failed (${res.status})`);
  return true;
}

export async function removeFromFirestore(serviceAccountJson, collection, id) {
  const call = await firestore(serviceAccountJson);
  const res = await call(`/${collection}/${encodeURIComponent(id)}`, undefined, "DELETE");
  if (!res.ok) throw new Error(`Firestore delete failed (${res.status})`);
}

async function findInFirestore(serviceAccountJson, collection, uid) {
  const post = await firestore(serviceAccountJson);
  const res = await post(":runQuery", {
    structuredQuery: {
      from: [{ collectionId: collection }],
      where: { fieldFilter: { field: { fieldPath: "uid" }, op: "EQUAL", value: { stringValue: uid } } },
    },
  });
  if (!res.ok) throw new Error(`Firestore query failed (${res.status})`);
  return (await res.json())
    .filter((row) => row.document)
    .map((row) => decodeFields(row.document.fields));
}

/** One mail to the team and one receipt to the student; a failure of one does not stop the other. */
async function sendPurchaseEmails(env, purchase) {
  if (!env.RESEND_API_KEY) return;
  const resend = new Resend(env.RESEND_API_KEY);
  const from = normalizeFromEmail(env.RESEND_FROM_EMAIL);
  const admin = env.BOOK_SESSION_ADMIN_EMAIL;
  const price = `₹${purchase.amount / 100}`;
  const ids = `Order: ${purchase.orderId}\nPayment: ${purchase.paymentId}`;
  const mails = [
    admin && {
      to: admin,
      replyTo: purchase.email,
      subject: `New payment: ${purchase.planName} (${price})`,
      text: `${purchase.email} paid for ${purchase.planName}.\n${ids}`,
    },
    {
      to: purchase.email,
      replyTo: admin || undefined,
      subject: `Your Btechverse ${purchase.planName} plan`,
      text: `We received your payment of ${price} for ${purchase.planName}, valid for ${purchase.validDays} days.\nFull interview prep is now open on your account.${PAID_PLANS[purchase.plan]?.session ? " We will email you to schedule your session." : ""}\n\n${ids}`,
    },
  ].filter(Boolean);
  for (const mail of mails) {
    const { error } = await resend.emails.send({ from, ...mail });
    if (error) console.error("[payments] email failed:", error.name, error.message);
  }
}

/**
 * A plan is good for one session request. "sessions/{orderId}" marks it as used;
 * Firestore creates a document only once, so two requests cannot share a plan.
 */
export function createPayments({ env = process.env, request = fetch, save, find, notify, take, giveBack, spent } = {}) {
  const account = () => env.FIREBASE_SERVICE_ACCOUNT;
  const store = save || ((id, data) => saveToFirestore(account(), "purchases", id, data));
  const use = take || ((id, data) => saveToFirestore(account(), "sessions", id, data));
  const undo = giveBack || ((id) => removeFromFirestore(account(), "sessions", id));
  const usedOrders = spent || (async (uid) => (await findInFirestore(account(), "sessions", uid)).map((s) => s.orderId));
  const tell = notify || ((purchase) => sendPurchaseEmails(env, purchase));
  const lookup = find || ((uid) => findInFirestore(account(), "purchases", uid));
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

  /** Paid plans still inside their validity, oldest first. */
  async function activePurchases(uid) {
    return (await lookup(uid))
      .map((p) => ({ ...p, validTill: new Date(Date.parse(p.paidAt) + p.validDays * 86_400_000).toISOString() }))
      .filter((p) => Date.parse(p.validTill) > Date.now())
      .sort((a, b) => Date.parse(a.paidAt) - Date.parse(b.paidAt));
  }

  return {
    /**
     * Mentor sessions are paid once payments are open. Returns null when the student has no unused plan,
     * otherwise a function that gives the session back if the request could not be sent.
     */
    async claimSession(user, mentorName) {
      if (!enabled()) return async () => {};
      for (const { orderId, plan } of await activePurchases(user.uid)) {
        if (!PAID_PLANS[plan]?.session) continue;
        const data = { orderId, uid: user.uid, mentorName: String(mentorName).slice(0, 200), usedAt: new Date().toISOString() };
        if (await use(orderId, data)) return () => undo(orderId);
      }
      return null;
    },

    config: () => ({ statusCode: 200, body: { enabled: enabled(), testMode: !!env.RAZORPAY_KEY_ID?.startsWith("rzp_test_") } }),

    /** Paid features are open to anyone with a plan still in its validity, even after the session is booked. */
    async hasPlan(user) {
      return !enabled() || (await activePurchases(user.uid)).length > 0;
    },

    /** Pro tools: a Pro plan, or the old Interview Ready plan. */
    async hasPro(user) {
      return !enabled() || (await activePurchases(user.uid)).some((p) => PAID_PLANS[p.plan]?.pro);
    },

    /** Plans still valid; sessionAvailable says whether the plan's mentor session is unused. */
    async mine(user) {
      if (!env.FIREBASE_SERVICE_ACCOUNT) return { statusCode: 200, body: { plans: [] } };
      const active = await activePurchases(user.uid);
      const used = new Set(active.length ? await usedOrders(user.uid) : []);
      // sessionAvailable is left out for a plan that never had a session.
      const plans = active.map((p) => ({
        plan: p.plan,
        validTill: p.validTill,
        sessionAvailable: PAID_PLANS[p.plan]?.session ? !used.has(p.orderId) : undefined,
      }));
      return { statusCode: 200, body: { plans } };
    },

    async order(raw, user) {
      if (!enabled()) return off;
      const planId = parse(raw)?.plan;
      if (!Object.hasOwn(PAID_PLANS, planId) || PAID_PLANS[planId].retired) return fail(400, "Unknown plan.");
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
