import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ChevronDown, Lock, NotebookPen, Search, Star } from "lucide-react";
import { ToolPage } from "@/components/ToolPage";
import { DSA_SHEET, type SheetProblem } from "@/data/dsaSheet";
import { questionKey, useProgress } from "@/lib/progress";
import { usePlanAccess } from "@/lib/use-plan-access";
import { cn } from "@/lib/utils";

/** Revision marks and notes, kept in this browser. */
function useStored<T>(key: string, empty: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "") as T;
    } catch {
      return empty;
    }
  });
  const save = (next: T) => {
    setValue(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* storage blocked: kept until the page is closed */
    }
  };
  return [value, save] as const;
}

const LEVELS = ["easy", "medium", "hard"] as const;
const FILTERS = ["all", ...LEVELS, "revise"] as const;
const LEVEL_TEXT = { easy: "text-primary", medium: "text-amber-700", hard: "text-red-700" };

export default function DsaSheet() {
  const { solved, toggle } = useProgress();
  const { hasAccess } = usePlanAccess();
  const [revise, setRevise] = useStored<string[]>("bv-revise", []);
  const [notes, setNotes] = useStored<Record<string, string>>("bv-notes", {});
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [open, setOpen] = useState<string | null>(DSA_SHEET[0].topic);
  const [writing, setWriting] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const problems = DSA_SHEET.flatMap((t) => t.problems);
  const isDone = (p: SheetProblem) => solved.has(questionKey("dsa", p.name));
  const done = problems.filter(isDone).length;
  const search = query.trim().toLowerCase();
  const matches = (p: SheetProblem) =>
    p.name.toLowerCase().includes(search) && (filter === "all" || (filter === "revise" ? revise.includes(p.name) : p.level === filter));
  const next = problems.find((p) => !isDone(p) && (p.free || hasAccess));
  const percent = Math.round((done / problems.length) * 100);

  return (
    <ToolPage
      eyebrow="DSA Sheet"
      title="One sheet."
      accent="Top to bottom."
      lead={`${problems.length} interview problems in the order to learn them. Solve, run your code, and ask the AI Mentor when you are stuck.`}
      aside={
        <div className="flex items-center gap-6 rounded-3xl border border-border bg-card p-6">
          <div className="relative h-28 w-28 shrink-0" role="img" aria-label={`${done} of ${problems.length} solved`}>
            <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
              <circle cx="18" cy="18" r="16" fill="none" strokeWidth="3" className="stroke-muted" />
              <circle cx="18" cy="18" r="16" fill="none" strokeWidth="3" strokeLinecap="round" pathLength="100" strokeDasharray={`${percent} 100`} className={cn("stroke-primary transition-all duration-500", !done && "opacity-0")} />
            </svg>
            <p className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-2xl font-semibold">{done}</span>
              <span className="text-xs text-muted-foreground">of {problems.length}</span>
            </p>
          </div>
          <ul className="w-32 space-y-2 text-sm">
            {LEVELS.map((level) => {
              const list = problems.filter((p) => p.level === level);
              return (
                <li key={level} className="flex justify-between gap-4">
                  <span className="capitalize text-muted-foreground">{level}</span>
                  <span className="tabular-nums">{list.filter(isDone).length}/{list.length}</span>
                </li>
              );
            })}
          </ul>
        </div>
      }
    >
      {next ? (
        <Link to={next.href} className="group flex items-center justify-between gap-4 rounded-3xl bg-accent p-6 text-accent-foreground shadow-lg transition-transform hover:-translate-y-0.5">
          <span>
            <span className="block text-sm font-semibold">{done ? "Continue where you left off" : "Start here"}</span>
            <span className="mt-1 block font-display text-2xl font-semibold">{next.name}</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      ) : (
        <p className="rounded-3xl bg-accent p-6 font-semibold text-accent-foreground shadow-lg">
          {done === problems.length ? "You finished the sheet. Revise your starred problems." : "You finished the free problems. The rest open with Plus."}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter problems" className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-full bg-muted p-1">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
              className={cn("whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium capitalize text-muted-foreground sm:px-4", filter === f && "bg-card text-foreground shadow-sm")}>
              {f === "revise" ? "Revision" : f}
            </button>
          ))}
        </div>
        <label className="relative block md:w-72">
          <Search aria-hidden className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search problems" aria-label="Search problems"
            className="h-11 w-full rounded-full border border-border bg-card pl-11 pr-4 text-sm text-foreground" />
        </label>
      </div>

      <div className="mt-8 space-y-3">
        {DSA_SHEET.map(({ topic, problems: all }, step) => {
          const list = all.filter(matches);
          if (!list.length) return null;
          const count = all.filter(isDone).length;
          const expanded = filter !== "all" || search !== "" || open === topic;
          return (
            <section key={topic} className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              <h2>
                <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : topic)} className="flex w-full items-center gap-3 px-4 py-5 text-left sm:gap-4 sm:px-6">
                  <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground", count === all.length && "bg-primary text-primary-foreground")}>
                    {count === all.length ? <Check className="h-4 w-4" /> : step + 1}
                  </span>
                  <span className="flex-1 font-display text-lg font-semibold text-foreground">{topic}</span>
                  <span className="hidden h-1.5 w-32 overflow-hidden rounded-full bg-muted sm:block"><span className="block h-full bg-primary" style={{ width: `${(count / all.length) * 100}%` }} /></span>
                  <span className="w-12 text-right text-sm tabular-nums text-muted-foreground">{count}/{all.length}</span>
                  <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", expanded && "rotate-180")} />
                </button>
              </h2>
              {expanded && (
                <ul className="border-t border-border">
                  {list.map((p) => {
                    const locked = !p.free && !hasAccess;
                    const starred = revise.includes(p.name);
                    return (
                      <li key={p.name} className="border-b border-border last:border-b-0">
                        <div className="flex items-center gap-2 px-3 py-3 sm:gap-3 sm:px-6">
                          <button type="button" role="checkbox" aria-checked={isDone(p)} aria-label={`Solved: ${p.name}`} onClick={() => toggle(questionKey("dsa", p.name))}
                            className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-foreground/20", isDone(p) && "border-primary bg-primary text-primary-foreground")}>
                            {isDone(p) && <Check className="h-3.5 w-3.5" />}
                          </button>
                          <div className="min-w-0 flex-1">
                            <p className={cn("text-sm font-medium text-foreground", isDone(p) && "text-muted-foreground line-through")}>{p.name}</p>
                            <p className={cn("text-xs capitalize", LEVEL_TEXT[p.level])}>{p.level}</p>
                          </div>
                          <button type="button" aria-pressed={starred} aria-label={`Revise later: ${p.name}`} onClick={() => setRevise(starred ? revise.filter((n) => n !== p.name) : [...revise, p.name])}
                            className={cn("rounded-full p-1.5 text-muted-foreground sm:p-2 hover:bg-muted", starred && "text-amber-600")}>
                            <Star className={cn("h-4 w-4", starred && "fill-current")} />
                          </button>
                          <button type="button" aria-expanded={writing === p.name} aria-label={`Note: ${p.name}`} onClick={() => setWriting(writing === p.name ? null : p.name)}
                            className={cn("rounded-full p-1.5 text-muted-foreground sm:p-2 hover:bg-muted", notes[p.name] && "text-primary")}>
                            <NotebookPen className="h-4 w-4" />
                          </button>
                          <Link to={locked ? "/#pricing" : p.href} className={cn("inline-flex w-16 shrink-0 items-center sm:w-20 justify-center gap-1 rounded-full py-1.5 text-xs font-semibold", locked ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground")}>
                            {locked ? <><Lock className="h-3 w-3" /> Unlock</> : "Solve"}
                          </Link>
                        </div>
                        {writing === p.name && (
                          <textarea autoFocus value={notes[p.name] ?? ""} onChange={(e) => setNotes({ ...notes, [p.name]: e.target.value })} aria-label={`Your note for ${p.name}`}
                            placeholder="The idea, the mistake you made, the complexity…" maxLength={1000}
                            className="mx-4 mb-4 min-h-[5rem] w-[calc(100%-2rem)] rounded-2xl bg-muted p-3 text-sm text-foreground sm:mx-6 sm:w-[calc(100%-3rem)]" />
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
        {!problems.some(matches) && <p className="py-10 text-center text-muted-foreground">{filter === "revise" && !search ? "Star a problem to see it here." : "No problem matches."}</p>}
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">Progress, stars and notes are saved in this browser.</p>
    </ToolPage>
  );
}
