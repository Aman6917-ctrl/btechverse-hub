import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Flame, X } from "lucide-react";
import { ToolPage } from "@/components/ToolPage";
import { Button } from "@/components/ui/button";
import { APTITUDE, TECHNICAL, type Mcq } from "@/data/practiceBank";
import { dailyCodingPool, dayKey, pickForDay, recordAnswer, streakOf, useDaily } from "@/lib/daily";
import { questionKey, useProgress } from "@/lib/progress";
import { usePlanAccess } from "@/lib/use-plan-access";
import { cn } from "@/lib/utils";

function Question({ label, mcq }: { label: string; mcq: Mcq }) {
  const { answers } = useDaily();
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null || mcq.id in answers;

  return (
    <section className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-md md:p-7">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
        <span>{label}</span>
        <span className="rounded-full bg-muted px-2.5 py-1">{mcq.topic}</span>
      </div>
      <p className="mt-5 font-display text-lg font-semibold leading-snug text-foreground">{mcq.q}</p>
      <div className="mt-5 grid gap-2.5">
        {mcq.options.map((option, i) => {
          const right = answered && i === mcq.answer;
          const wrong = chosen === i && i !== mcq.answer;
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => {
                setChosen(i);
                recordAnswer(mcq.id, i === mcq.answer);
              }}
              className={cn(
                "group flex items-center gap-3 rounded-2xl border border-border p-2.5 text-left text-sm text-foreground transition-all",
                !answered && "hover:-translate-y-0.5 hover:border-primary hover:shadow-md",
                right && "border-primary bg-primary/10",
                wrong && "border-destructive bg-destructive/10",
              )}
            >
              <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-muted font-mono text-xs", !answered && "group-hover:bg-accent", right && "bg-primary text-primary-foreground", wrong && "bg-destructive text-destructive-foreground")}>
                {right ? <Check className="h-4 w-4" /> : wrong ? <X className="h-4 w-4" /> : "ABCD"[i]}
              </span>
              {option}
            </button>
          );
        })}
      </div>
      {answered && <p className="mt-4 border-l-2 border-primary pl-3 text-sm text-muted-foreground">{mcq.why}</p>}
    </section>
  );
}

/** The last seven days, oldest first. */
function lastWeek() {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return { key: dayKey(date), label: date.toLocaleDateString("en-IN", { weekday: "narrow" }) };
  });
}

export default function DailyChallenge() {
  const { days, answers } = useDaily();
  const { solved } = useProgress();
  const { hasAccess } = usePlanAccess();
  const coding = useMemo(() => pickForDay(dailyCodingPool()), []);
  const results = Object.values(answers);
  const next = [...APTITUDE, ...TECHNICAL].find((m) => !(m.id in answers));
  const [extra, setExtra] = useState<Mcq | null>(null);
  const accuracy = results.length ? `${Math.round((results.filter(Boolean).length / results.length) * 100)}%` : "–";
  const done = solved.has(questionKey("dsa", coding.question));

  const streak = (
    <div className="rounded-3xl border border-border bg-card p-5">
      <p className="flex items-center gap-3">
        <Flame className="h-8 w-8 text-primary" />
        <span className="font-display text-5xl font-semibold">{streakOf(days)}</span>
        <span className="text-sm text-muted-foreground">day<br />streak</span>
      </p>
      <ul className="mt-4 flex gap-2" aria-label="Last seven days">
        {lastWeek().map((day) => (
          <li key={day.key} className="text-center">
            <span className={cn("block h-7 w-7 rounded-lg border border-border", days.includes(day.key) && "border-primary bg-primary")}>
              <span className="sr-only">{days.includes(day.key) ? `${day.key} done` : `${day.key} missed`}</span>
            </span>
            <span aria-hidden className="mt-1 block font-mono text-[10px] text-muted-foreground">{day.label}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">{results.length} answered · {accuracy} correct</p>
    </div>
  );

  return (
    <ToolPage eyebrow="Daily Challenge" title="Three questions." accent="Every day." lead="One to code, one aptitude, one technical. Small daily reps beat one long weekend." aside={streak}>
      <section className="flex flex-col gap-5 rounded-3xl bg-accent p-7 text-accent-foreground shadow-lg md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold">Today's code</p>
          <p className="mt-2 font-serif text-3xl italic md:text-4xl">{coding.question}</p>
          {done && <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium"><Check className="h-4 w-4" /> Solved</p>}
        </div>
        <Link to={coding.href} className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5">
          {done ? "Open again" : "Solve it"} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Question label="Aptitude" mcq={pickForDay(APTITUDE)} />
        <Question label="Technical" mcq={pickForDay(TECHNICAL)} />
        {extra && <Question key={extra.id} label="Extra practice" mcq={extra} />}
      </div>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Your streak and answers are saved in this browser.</p>
        {hasAccess && next && <Button variant="outline" className="rounded-full" onClick={() => setExtra(next)}>Practice one more</Button>}
      </div>
    </ToolPage>
  );
}
