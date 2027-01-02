/**
 * DSA Sheet progress per student, in Firestore "progress/{uid}". Browsers cannot read that collection
 * (no rule allows it); they sync through here. For every item the newer change wins.
 */
import { decodeFields, firestore } from "./payments.mjs";

const MAX_ITEMS = 3000;
const MAX_STORED = 900_000; // a Firestore document holds about 1 MB

const fail = (statusCode, error) => ({ statusCode, body: { error } });

function clean(items, now) {
  const out = {};
  if (!items || typeof items !== "object" || Array.isArray(items)) return out;
  for (const [key, item] of Object.entries(items).slice(0, MAX_ITEMS)) {
    if (!/^[srn]\|/.test(key) || key.length > 300 || !Array.isArray(item)) continue;
    const [value, at] = item;
    const valid = key.startsWith("n|") ? typeof value === "string" && value.length <= 1000 : value === 0 || value === 1;
    // A phone with its clock far ahead must not win every later change.
    if (valid && Number.isFinite(at)) out[key] = [value, Math.min(at, now + 60_000)];
  }
  return out;
}

async function loadFromFirestore(account, uid) {
  const call = await firestore(account);
  const res = await call(`/progress/${encodeURIComponent(uid)}`, undefined, "GET");
  if (res.status === 404) return {};
  if (!res.ok) throw new Error(`Firestore read failed (${res.status})`);
  return JSON.parse(decodeFields((await res.json()).fields).items || "{}");
}

async function saveProgress(account, uid, items) {
  const call = await firestore(account);
  const res = await call(`/progress/${encodeURIComponent(uid)}`, { fields: { items: { stringValue: JSON.stringify(items) } } }, "PATCH");
  if (!res.ok) throw new Error(`Firestore write failed (${res.status})`);
}

export function createProgress({ env = process.env, load, save } = {}) {
  const read = load || ((uid) => loadFromFirestore(env.FIREBASE_SERVICE_ACCOUNT, uid));
  const write = save || ((uid, items) => saveProgress(env.FIREBASE_SERVICE_ACCOUNT, uid, items));

  return {
    async sync(raw, user) {
      if (!env.FIREBASE_SERVICE_ACCOUNT) return fail(503, "Progress sync is not set up.");
      let sent;
      try {
        sent = clean(JSON.parse(raw)?.items, Date.now());
      } catch {
        return fail(400, "Invalid request.");
      }
      const items = await read(user.uid);
      let changed = false;
      for (const [key, item] of Object.entries(sent)) {
        if (items[key] && items[key][1] >= item[1]) continue;
        items[key] = item;
        changed = true;
      }
      if (changed) {
        if (Object.keys(items).length > MAX_ITEMS || JSON.stringify(items).length > MAX_STORED) return fail(413, "Too much saved progress.");
        await write(user.uid, items);
      }
      return { statusCode: 200, body: { items } };
    },
  };
}
