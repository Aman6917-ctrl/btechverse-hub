/**
 * Emails the admin when a signed-in student shows interest in a planned paid plan.
 * Uses the same RESEND_API_KEY and BOOK_SESSION_ADMIN_EMAIL as Book Session.
 */
import { Resend } from "resend";
import { normalizeFromEmail } from "./email-from.mjs";

export const PLANS = { starter: "Starter (₹199)", interview: "Interview Ready (₹599)" };

export async function handleInterest(body, user) {
  let planId;
  try {
    planId = JSON.parse(body || "{}").plan;
  } catch {
    return { statusCode: 400, body: { error: "Invalid request." } };
  }
  if (!Object.hasOwn(PLANS, planId)) return { statusCode: 400, body: { error: "Unknown plan." } };

  const { RESEND_API_KEY, BOOK_SESSION_ADMIN_EMAIL, RESEND_FROM_EMAIL } = process.env;
  const unavailable = { statusCode: 503, body: { error: "We could not record this right now. Please try later." } };
  if (!RESEND_API_KEY || !BOOK_SESSION_ADMIN_EMAIL) return unavailable;

  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: normalizeFromEmail(RESEND_FROM_EMAIL),
    to: BOOK_SESSION_ADMIN_EMAIL,
    subject: `Plan interest: ${PLANS[planId]}`,
    text: `${user.email} is interested in ${PLANS[planId]}.`,
  });
  if (error) {
    console.error("[interest] email failed:", error.name, error.message);
    return unavailable;
  }
  return { statusCode: 200, body: { ok: true } };
}
