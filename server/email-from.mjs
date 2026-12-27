/**
 * Resend expects from = "email@domain.com" or "Name <email@domain.com>".
 * Normalize env value (strip quotes, fix format) so it always passes validation.
 */
export function normalizeFromEmail(raw) {
  const s = String(raw || "").trim().replace(/^["']|["']$/g, "").trim();
  if (!s) return "Btechverse <onboarding@resend.dev>";
  const match = s.match(/<([^>]+)>/);
  const email = match ? match[1].trim() : s.includes("@") ? s : "";
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const name = match ? s.replace(/<[^>]+>/, "").trim() || "Btechverse" : "Btechverse";
    return `${name} <${email}>`;
  }
  return "Btechverse <onboarding@resend.dev>";
}
