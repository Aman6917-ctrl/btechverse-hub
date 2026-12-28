import { useState } from "react";
import { ToolPage } from "@/components/ToolPage";
import { Input } from "@/components/ui/input";
import { dayKey } from "@/lib/daily";
import { TRACKS, buildPlan, weeksUntil } from "@/lib/planner";
import { cn } from "@/lib/utils";

const KEY = "bv-planner";
const SHARES = TRACKS.map((track) => Math.round(track.share * 100));
const HOURS = [1, 2, 3, 4, 5, 6, 8];
const COLORS = ["bg-primary", "bg-accent", "bg-foreground", "bg-amber-500"];
function saved(): { date: string; hours: number } {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "");
    if (typeof value.date === "string" && typeof value.hours === "number") return value;
  } catch {
    /* nothing saved yet */
  }
  return { date: "", hours: 2 };
}

export default function Planner() {
  const [form, setForm] = useState(saved);
  const update = (next: typeof form) => {
    setForm(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* storage blocked: the plan lasts until the page is closed */
    }
  };
  const weeks = form.date ? weeksUntil(form.date) : 0;
  const hours = Math.min(12, Math.max(0, form.hours || 0));
  const plan = weeks && hours ? buildPlan(weeks, hours) : [];

  const total = plan[0]?.reduce((sum, t) => sum + t.hours, 0) ?? 0;

  return (
    <ToolPage plan="pro" eyebrow="Placement Planner" title="Your weeks," accent="planned." lead="Tell us when placements start and how long you can study each day.">
      <div className="grid gap-6 rounded-3xl border border-border bg-card p-7 shadow-lg md:grid-cols-[1fr_1.4fr]">
        <label className="block text-sm font-semibold text-foreground">
          Placement date
          <Input type="date" min={dayKey()} value={form.date} onChange={(e) => update({ ...form, date: e.target.value })} className="mt-2 h-12 rounded-2xl" />
        </label>
        <fieldset>
          <legend className="text-sm font-semibold text-foreground">Study hours a day</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {HOURS.map((h) => (
              <button key={h} type="button" aria-pressed={form.hours === h} onClick={() => update({ ...form, hours: h })}
                className={cn("h-12 w-12 rounded-2xl border border-border font-display font-semibold text-foreground hover:border-primary", form.hours === h && "border-primary bg-primary text-primary-foreground")}>
                {h}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {!plan.length ? (
        <div className="mt-10">
          <h2 className="font-serif text-3xl italic text-foreground">How your time is split</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {buildPlan(1, 1)[0].map((track, i) => (
              <li key={track.name} className="rounded-3xl border border-border bg-card p-6">
                <span className={cn("block h-1.5 w-10 rounded-full", COLORS[i])} />
                <p className="mt-5 font-display text-4xl font-semibold text-foreground">{SHARES[i]}%</p>
                <p className="mt-1 text-sm text-muted-foreground">{track.name}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">Pick a future date above to get your week-by-week schedule.</p>
        </div>
      ) : (
        <>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
            <p className="font-serif text-3xl italic text-foreground">{weeks} weeks · {total} hours a week</p>
            <ul className="flex flex-wrap gap-4 text-xs text-muted-foreground">
              {plan[0].map((t, i) => <li key={t.name} className="flex items-center gap-1.5"><span className={cn("h-2.5 w-2.5 rounded-full", COLORS[i])} />{t.name}</li>)}
            </ul>
          </div>
          <ol className="mt-5 space-y-4">
            {plan.map((tracks, week) => (
              <li key={week} className="rounded-3xl border border-border bg-card p-6">
                <div className="flex items-center gap-4">
                  <h2 className="w-20 shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-foreground">Week {week + 1}</h2>
                  <div aria-hidden className="flex h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                    {tracks.map((t, i) => <span key={t.name} className={COLORS[i]} style={{ width: `${(t.hours / total) * 100}%` }} />)}
                  </div>
                </div>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {tracks.map((t) => (
                    <li key={t.name}>
                      <p className="text-xs text-muted-foreground">{t.name} · {t.hours} h</p>
                      <p className="mt-1 text-sm font-medium text-foreground">{t.topic}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </>
      )}
    </ToolPage>
  );
}
