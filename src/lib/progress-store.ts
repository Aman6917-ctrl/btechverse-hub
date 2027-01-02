/**
 * DSA Sheet progress (solved, revision marks, notes) as timed items, so two devices can be merged:
 * for every item the newer change wins, and an un-tick is a change too.
 */
export type Item = [value: number | string, at: number];
export type Items = Record<string, Item>;

export const PROGRESS_CHANGED = "bv-progress-changed";
export const PROGRESS_SYNCED = "bv-progress-synced";
const KEYS = ["bv-solved", "bv-revise", "bv-notes", "bv-times"];
const OWNER = "bv-progress-owner";

function stored<T>(key: string, empty: T): T {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? "") as T) ?? empty;
  } catch {
    return empty;
  }
}

export function mergeItems(a: Items, b: Items): Items {
  const out = { ...a };
  for (const [key, item] of Object.entries(b)) if (!out[key] || item[1] > out[key][1]) out[key] = item;
  return out;
}

export function readItems(): Items {
  const times = stored<Record<string, number>>("bv-times", {});
  const items: Items = {};
  // Progress saved before times were kept counts as the oldest.
  const add = (key: string, value: number | string) => (items[key] = [value, times[key] ?? 1]);
  stored<string[]>("bv-solved", []).forEach((name) => add(`s|${name}`, 1));
  stored<string[]>("bv-revise", []).forEach((name) => add(`r|${name}`, 1));
  Object.entries(stored<Record<string, string>>("bv-notes", {})).forEach(([name, text]) => text && add(`n|${name}`, text));
  for (const key of Object.keys(times)) if (!items[key]) add(key, key.startsWith("n|") ? "" : 0);
  return items;
}

export function writeItems(items: Items) {
  const names = (prefix: string) => Object.keys(items).filter((k) => k.startsWith(prefix) && items[k][0]).map((k) => k.slice(2));
  try {
    localStorage.setItem("bv-solved", JSON.stringify(names("s|")));
    localStorage.setItem("bv-revise", JSON.stringify(names("r|")));
    localStorage.setItem("bv-notes", JSON.stringify(Object.fromEntries(names("n|").map((n) => [n, items[`n|${n}`][0]]))));
    localStorage.setItem("bv-times", JSON.stringify(Object.fromEntries(Object.entries(items).map(([k, v]) => [k, v[1]]))));
  } catch {
    /* storage blocked: nothing to keep */
  }
}

/** Call after changing progress: remembers when each item changed and asks for a sync. */
export function touch(...keys: string[]) {
  if (!keys.length) return;
  try {
    const times = stored<Record<string, number>>("bv-times", {});
    keys.forEach((key) => (times[key] = Date.now()));
    localStorage.setItem("bv-times", JSON.stringify(times));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(PROGRESS_CHANGED));
}

/** On a shared computer, one student's progress must not be saved into another's account. */
export function switchOwner(uid: string) {
  try {
    const owner = localStorage.getItem(OWNER);
    if (owner === uid) return;
    if (owner) {
      for (const key of KEYS) {
        const mine = localStorage.getItem(key);
        if (mine !== null) localStorage.setItem(`${key}:${owner}`, mine);
        const theirs = localStorage.getItem(`${key}:${uid}`);
        if (theirs === null) localStorage.removeItem(key);
        else localStorage.setItem(key, theirs);
      }
    }
    localStorage.setItem(OWNER, uid);
    window.dispatchEvent(new Event(PROGRESS_SYNCED));
  } catch {
    /* storage blocked */
  }
}
