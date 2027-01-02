/**
 * One email a few days before a plan ends. A daily GitHub Actions job calls this with CRON_SECRET,
 * because a sleeping server cannot keep its own timer. "reminders/{orderId}" stops a second mail.
 */
import crypto from "node:crypto";
import { Resend } from "resend";
import { normalizeFromEmail } from "./email-from.mjs";
import { decodeFields, firestore, removeFromFirestore, saveToFirestore } from "./payments.mjs";

export const REMIND_DAYS = 5;
const DAY = 86_400_000;

async function allPurchases(account) {
  const call = await firestore(account);
  const out = [];
  let page = "";
  do {
    const res = await call(`/purchases?pageSize=300${page && `&pageToken=${encodeURIComponent(page)}`}`, undefined, "GET");
    if (!res.ok) throw new Error(`Firestore list failed (${res.status})`);
    const data = await res.json();
    out.push(...(data.documents ?? []).map((d) => decodeFields(d.fields)));
    page = data.nextPageToken ?? "";
  } while (page);
  return out;
}

/** Each student's last plan to end, if it ends within REMIND_DAYS. A renewal moves the date, so no mail. */
export function endingSoon(purchases, now = Date.now()) {
  const last = new Map();
  for (const p of purchases) {
    const till = Date.parse(p.paidAt) + p.validDays * DAY;
    if (Number.isFinite(till) && till > (last.get(p.uid)?.till ?? 0)) last.set(p.uid, { ...p, till });
  }
  return [...last.values()]
    .map((p) => ({ ...p, daysLeft: Math.ceil((p.till - now) / DAY) }))
    .filter((p) => p.email && p.daysLeft > 0 && p.daysLeft <= REMIND_DAYS);
}

export function reminderMail(p) {
  const when = p.daysLeft === 1 ? "in 1 day" : `in ${p.daysLeft} days`;
  const date = new Date(p.till).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  return {
    to: p.email,
    subject: `Your Btechverse ${p.planName} plan ends ${when}`,
    text: `Your ${p.planName} plan ends on ${date}.\n\nUntil then, everything in your plan stays open: https://btechverse.online/my-plan\nIf your plan includes a mentor session that you have not booked, book it before that date.\n\nTo continue after it ends: https://btechverse.online/#pricing\nNothing is charged automatically.`,
  };
}

export function createReminders({ env = process.env, list, claim, unclaim, send } = {}) {
  const account = () => env.FIREBASE_SERVICE_ACCOUNT;
  const purchases = list || (() => allPurchases(account()));
  const take = claim || ((id) => saveToFirestore(account(), "reminders", id, { orderId: id, sentAt: new Date().toISOString() }));
  const giveBack = unclaim || ((id) => removeFromFirestore(account(), "reminders", id));
  const deliver =
    send ||
    (async (mail) => {
      const { error } = await new Resend(env.RESEND_API_KEY).emails.send({
        from: normalizeFromEmail(env.RESEND_FROM_EMAIL),
        replyTo: env.BOOK_SESSION_ADMIN_EMAIL || undefined,
        ...mail,
      });
      if (error) throw new Error(`${error.name}: ${error.message}`);
    });

  const allowed = (header) => {
    // Trimmed: a secret pasted into a dashboard often brings its trailing newline with it.
    const digest = (text) => crypto.createHash("sha256").update(String(text).trim()).digest();
    return crypto.timingSafeEqual(digest(header), digest(`Bearer ${env.CRON_SECRET.trim()}`));
  };

  return {
    async run(authorization) {
      if (!env.CRON_SECRET || !env.FIREBASE_SERVICE_ACCOUNT || !env.RESEND_API_KEY) {
        return { statusCode: 503, body: { error: "Reminders are not set up." } };
      }
      if (!allowed(authorization)) return { statusCode: 401, body: { error: "Not allowed." } };
      let sent = 0;
      let failed = 0;
      for (const p of endingSoon(await purchases())) {
        if (!(await take(p.orderId))) continue;
        try {
          await deliver(reminderMail(p));
          sent++;
        } catch (err) {
          failed++;
          console.error("[reminders] email failed:", err.message);
          await giveBack(p.orderId); // try again tomorrow
        }
      }
      return { statusCode: failed ? 502 : 200, body: { sent, failed } };
    },
  };
}
