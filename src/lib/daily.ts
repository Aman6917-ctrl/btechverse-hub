import { useSyncExternalStore } from "react";
import { INTERVIEW_COMPANIES } from "@/data/companies";
import { getCompanyDsaQuestions } from "@/data/companyDsaQuestions";
import { FREE_PER_ROUND } from "@/lib/prep-access";

/** Daily Challenge results, kept in this browser like solved questions. */
export type DailyState = { days: string[]; answers: Record<string, boolean> };
const KEY = "bv-daily";
const listeners = new Set<() => void>();
const empty: DailyState = { days: [], answers: {} };
let cache = { raw: "", state: empty };

function read(): DailyState {
  let raw = "";
  try {
    raw = localStorage.getItem(KEY) ?? "";
  } catch {
    return cache.state;
  }
  if (raw !== cache.raw) {
    let state = empty;
    try {
      const value = JSON.parse(raw);
      if (Array.isArray(value?.days) && value.answers) state = value;
    } catch {
      /* damaged or missing: start again */
    }
    cache = { raw, state };
  }
  return cache.state;
}

export const dayKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const dayNumber = (key: string) => Math.round(Date.parse(`${key}T00:00:00Z`) / 86_400_000);

/** Days in a row up to today; yesterday still counts, so a streak is not lost before today's attempt. */
export function streakOf(days: string[], today = dayKey()) {
  const done = new Set(days.map(dayNumber));
  let day = dayNumber(today);
  if (!done.has(day)) day -= 1;
  let streak = 0;
  while (done.has(day - streak)) streak += 1;
  return streak;
}

export const pickForDay = <T,>(list: T[], key = dayKey()) => list[dayNumber(key) % list.length];

/** Coding questions everyone can open: the free first questions of each company. */
export function dailyCodingPool() {
  const seen = new Set<string>();
  return INTERVIEW_COMPANIES.flatMap((company) => {
    const set = getCompanyDsaQuestions(company.id);
    return [...set.easy, ...set.medium, ...set.hard].slice(0, FREE_PER_ROUND).flatMap((question, index) => {
      if (seen.has(question)) return [];
      seen.add(question);
      return [{ question, href: `/interview-prep/${company.id}/dsa/practice/${index}` }];
    });
  });
}

/** The first answer to a question is the one that counts. */
export function recordAnswer(id: string, correct: boolean) {
  const state = read();
  const today = dayKey();
  const next: DailyState = {
    days: state.days.includes(today) ? state.days : [...state.days, today],
    answers: id in state.answers ? state.answers : { ...state.answers, [id]: correct },
  };
  const raw = JSON.stringify(next);
  cache = { raw, state: next };
  try {
    localStorage.setItem(KEY, raw);
  } catch {
    /* storage blocked: kept until the page is closed */
  }
  listeners.forEach((fn) => fn());
}

export function useDaily() {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    read,
    read,
  );
}
