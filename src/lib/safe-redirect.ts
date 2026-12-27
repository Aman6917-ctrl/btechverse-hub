/**
 * Where to go after login, from ?redirect=. The value arrives already decoded, so it is not decoded again
 * (that turned /branch/AI%2FML into a missing page). Only paths on this site are accepted.
 */
export function safeRedirect(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || /^\/auth([/?#]|$)/.test(value)) return "/";
  return value;
}
