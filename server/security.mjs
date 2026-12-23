/**
 * Shared request security: Firebase ID token verification, admin check, rate limiting.
 * No extra dependency: tokens are RS256 JWTs signed with Google's public certificates.
 */
import crypto from "crypto";

const CERTS_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
/** Public identifier (also shipped in the frontend bundle). */
const DEFAULT_PROJECT_ID = "btechverse-c469b";

const projectId = () =>
  process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || DEFAULT_PROJECT_ID;

let certCache = { certs: null, expires: 0 };

async function getCerts() {
  if (certCache.certs && Date.now() < certCache.expires) return certCache.certs;
  const res = await fetch(CERTS_URL);
  if (!res.ok) throw new Error(`Could not load Google certificates (${res.status})`);
  const maxAge = Number(/max-age=(\d+)/.exec(res.headers.get("cache-control") || "")?.[1] || 3600);
  certCache = { certs: await res.json(), expires: Date.now() + maxAge * 1000 };
  return certCache.certs;
}

const decode = (part) => JSON.parse(Buffer.from(part, "base64url").toString("utf8"));

/** Returns { uid, email } for a valid Firebase ID token, otherwise null. */
export async function verifyIdToken(token) {
  try {
    const [h, p, s] = String(token || "").split(".");
    if (!h || !p || !s) return null;
    const header = decode(h);
    const claims = decode(p);
    if (header.alg !== "RS256") return null;
    const now = Math.floor(Date.now() / 1000);
    if (
      claims.aud !== projectId() ||
      claims.iss !== `https://securetoken.google.com/${projectId()}` ||
      !claims.sub ||
      claims.exp <= now ||
      claims.iat > now + 300
    ) {
      return null;
    }
    const cert = (await getCerts())[header.kid];
    if (!cert) return null;
    const ok = crypto.verify(
      "RSA-SHA256",
      Buffer.from(`${h}.${p}`),
      new crypto.X509Certificate(cert).publicKey,
      Buffer.from(s, "base64url"),
    );
    return ok ? { uid: claims.sub, email: String(claims.email || "").toLowerCase() } : null;
  } catch (err) {
    console.error("[auth] token check failed:", err?.message || err);
    return null;
  }
}

export function getUser(req) {
  const match = /^Bearer (.+)$/.exec(req.headers.authorization || "");
  return match ? verifyIdToken(match[1]) : Promise.resolve(null);
}

export function isAdminEmail(email) {
  const list = (process.env.ADMIN_EMAILS || process.env.VITE_ADMIN_EMAILS || "amanvverma109@gmail.com")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return !!email && list.includes(email.toLowerCase());
}

const hits = new Map();

/** Fixed-window limiter, per key, in memory (single API instance). */
export function rateLimited(key, limit, windowMs = 60_000) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  const entry = hits.get(key);
  if (!entry || entry.reset <= now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}
