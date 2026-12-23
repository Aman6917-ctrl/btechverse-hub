/** Public support address shown on the site. Set VITE_CONTACT_EMAIL where the site is built. */
export const CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || "";
