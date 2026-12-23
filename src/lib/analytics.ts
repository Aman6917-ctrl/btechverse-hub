/**
 * Firebase Analytics, loaded only after the visitor allows it.
 * Query strings and room ids are never sent.
 */
import type { Analytics } from "firebase/analytics";
import { getApp, getApps } from "firebase/app";
import { getFirebaseAuth, isFirebaseConfigured } from "@/integrations/firebase/config";

const MEASUREMENT_ID = import.meta.env.VITE_FIREBASE_MEASUREMENT_ID as string | undefined;
const KEY = "bv-analytics-consent";
export const CONSENT_EVENT = "bv:consent-change";

export const analyticsAvailable = isFirebaseConfigured && Boolean(MEASUREMENT_ID?.startsWith("G-"));

export type Consent = "granted" | "denied" | null;

export function getConsent(): Consent {
  try {
    const value = localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function setConsent(value: Consent) {
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    /* storage blocked: the banner will simply ask again */
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export const cleanPath = (pathname: string) => pathname.replace(/^\/study\/room\/[^/]+/, "/study/room/:id");

let client: Promise<Analytics | null> | undefined;

async function load(): Promise<Analytics | null> {
  const sdk = await import("firebase/analytics");
  if (!(await sdk.isSupported())) return null;
  getFirebaseAuth(); // makes sure the Firebase app exists
  const app = getApps().length ? getApp() : null;
  if (!app) return null;
  // The measurement id is passed here so the shared app config stays unchanged.
  Object.assign(app.options, { measurementId: MEASUREMENT_ID });
  return sdk.initializeAnalytics(app, {
    config: { send_page_view: false, page_location: window.location.origin + cleanPath(window.location.pathname) },
  });
}

/** No-op unless analytics is configured and the visitor said yes. */
export async function track(event: string, params: Record<string, string> = {}) {
  if (!analyticsAvailable || getConsent() !== "granted") return;
  try {
    client ??= load();
    const analytics = await client;
    if (!analytics) return;
    const { logEvent } = await import("firebase/analytics");
    const path = cleanPath(window.location.pathname);
    logEvent(analytics, event, { page_path: path, page_location: window.location.origin + path, ...params });
  } catch {
    /* analytics must never break the app */
  }
}
