import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ToolPage } from "@/components/ToolPage";
import { useDaily } from "@/lib/daily";
import { useProgress } from "@/lib/progress";
import { readiness } from "@/lib/readiness";
import { cn } from "@/lib/utils";

const TICKS = 25;
const R = 52;
const C = 2 * Math.PI * R;

export default function Readiness() {
  const { solved } = useProgress();
  const { answers } = useDaily();
  const { areas, overall, improve } = readiness(solved, answers);

  return (
    <ToolPage plan="plus" eyebrow="Placement Readiness" title="Where do you" accent="stand?" lead="Built from what you have practised here: solved questions and daily answers.">
      {!overall && (
        <Link to="/daily" className="mb-5 flex items-center justify-between gap-4 rounded-3xl bg-accent p-6 text-accent-foreground shadow-lg">
          <span>
            <span className="block font-display text-lg font-semibold">Your score starts with your first answer.</span>
            <span className="mt-0.5 block text-sm opacity-80">Try today's challenge. It takes a few minutes.</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0" />
        </Link>
      )}
      <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-lg lg:grid-cols-[18rem_1fr]">
        <div className="flex flex-col items-center justify-center border-b border-border p-8 lg:border-b-0 lg:border-r">
          <div className="relative h-48 w-48">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
              <circle cx="60" cy="60" r={R} fill="none" strokeWidth="9" className="stroke-muted" />
              <circle cx="60" cy="60" r={R} fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-primary transition-all duration-700"
                strokeDasharray={C} strokeDashoffset={C * (1 - overall / 100)} opacity={overall ? 1 : 0} />
            </svg>
            <p className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-5xl font-semibold text-foreground">{overall}%</span>
              <span className="text-xs font-semibold text-muted-foreground">ready</span>
            </p>
          </div>
        </div>
        <ul className="divide-y divide-border">
          {areas.map((area) => (
            <li key={area.name} className="p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-lg font-semibold text-foreground">{area.name}</h2>
                <span className="font-mono text-sm text-foreground">{area.score}%</span>
              </div>
              <div className="mt-3 flex gap-1" role="img" aria-label={`${area.name} ${area.score} percent`}>
                {Array.from({ length: TICKS }, (_, i) => (
                  <span key={i} className={cn("h-3 flex-1 rounded-sm bg-muted", i < Math.ceil((area.score / 100) * TICKS) && "bg-primary")} />
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{area.how}</p>
            </li>
          ))}
        </ul>
      </div>

      <h2 className="mt-12 font-serif text-3xl italic text-foreground">Work on these next</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {improve.map((area, i) => (
          <Link key={area.name} to={area.href} className={cn("group flex items-center justify-between rounded-3xl p-6 transition-transform hover:-translate-y-1", i === 0 ? "bg-accent text-accent-foreground" : "border border-border bg-card text-foreground")}>
            <span>
              <span className="block text-xs font-semibold opacity-70">Priority {i + 1}</span>
              <span className="mt-1 block font-display text-2xl font-semibold">{area.name}</span>
            </span>
            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Saved in this browser. It measures your practice here and does not predict selection by any company.</p>
    </ToolPage>
  );
}
