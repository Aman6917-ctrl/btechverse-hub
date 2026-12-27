import { useCallback, useSyncExternalStore } from "react";

/**
 * Which practice questions are marked solved, kept in this browser.
 * Keyed by question text, so a question shared by two companies counts for both.
 */
const KEY = "bv-solved";
const listeners = new Set<() => void>();
let cache: { raw: string; set: ReadonlySet<string> } = { raw: "[]", set: new Set() };

export const questionKey = (type: string, question: string) => `${type}:${question}`;

function read(): ReadonlySet<string> {
  let raw = "[]";
  try {
    raw = localStorage.getItem(KEY) ?? "[]";
  } catch {
    return cache.set;
  }
  if (raw !== cache.raw) {
    let list: string[] = [];
    try {
      const value = JSON.parse(raw);
      if (Array.isArray(value)) list = value;
    } catch {
      /* a damaged entry counts as no progress */
    }
    cache = { raw, set: new Set(list) };
  }
  return cache.set;
}

export function toggleSolved(key: string) {
  const next = new Set(read());
  if (!next.delete(key)) next.add(key);
  const raw = JSON.stringify([...next]);
  cache = { raw, set: next };
  try {
    localStorage.setItem(KEY, raw);
  } catch {
    /* storage blocked: progress lasts until the page is closed */
  }
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
}

export function useProgress() {
  const solved = useSyncExternalStore(subscribe, read, read);
  const toggle = useCallback((key: string) => toggleSolved(key), []);
  return { solved, toggle };
}
