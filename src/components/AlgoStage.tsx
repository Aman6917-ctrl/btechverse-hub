import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play, SkipForward } from "lucide-react";
import { binarySearch, pairSum, slidingWindow, type Frame } from "@/lib/algo-frames";
import { cn } from "@/lib/utils";

const SORTED = [3, 7, 11, 15, 18, 24, 29, 33, 41, 47, 52];
const MIXED = [12, 5, 23, 9, 31, 28, 7, 19, 36, 14, 8];

const DEMOS = [
  {
    name: "Binary search",
    values: SORTED,
    pickable: true,
    code: ["let lo = 0, hi = a.length - 1;", "while (lo <= hi) {", "  const mid = (lo + hi) >> 1;", "  if (a[mid] === target) return mid;", "  if (a[mid] < target) lo = mid + 1;", "  else hi = mid - 1;", "}"],
    frames: (target: number) => binarySearch(SORTED, target),
  },
  {
    name: "Sliding window",
    values: MIXED,
    pickable: false,
    code: ["let sum = first k items, best = sum;", "for (let i = k; i < a.length; i++) {", "  // one in, one out", "  sum += a[i] - a[i - k];", "  best = Math.max(best, sum);", "}", "return best;"],
    frames: () => slidingWindow(MIXED, 3),
  },
  {
    name: "Two pointers",
    values: SORTED,
    pickable: false,
    code: ["let l = 0, r = a.length - 1;", "while (l < r) {", "  const sum = a[l] + a[r];", "  if (sum === target) return [l, r];", "  if (sum < target) l++;", "  else r--;", "}"],
    frames: () => pairSum(SORTED, 44),
  },
];

const calm = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** A playable algorithm: bars on the left, the line being run on the right. */
export function AlgoStage() {
  const [demo, setDemo] = useState(0);
  const [target, setTarget] = useState(41);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(() => !calm());
  const current = DEMOS[demo];
  const frames: Frame[] = useMemo(() => current.frames(target), [current, target]);
  const frame = frames[Math.min(step, frames.length - 1)];
  const top = Math.max(...current.values);

  useEffect(() => {
    if (!playing) return;
    // The last step stays a little longer before starting again.
    const id = setTimeout(() => setStep((s) => (s + 1) % frames.length), step === frames.length - 1 ? 2800 : 1200);
    return () => clearTimeout(id);
  }, [playing, step, frames]);

  const choose = (i: number) => {
    setDemo(i);
    setStep(0);
  };

  return (
    <div className="tape rounded-[4px] border-[1.5px] border-foreground/75 bg-card text-left shadow-[8px_10px_0_hsl(var(--foreground)/0.12)]">
      <div role="tablist" aria-label="Pick an algorithm" className="flex overflow-x-auto border-b border-border">
        {DEMOS.map((d, i) => (
          <button key={d.name} type="button" role="tab" aria-selected={i === demo} onClick={() => choose(i)}
            className={cn("whitespace-nowrap border-r border-border px-4 py-3 text-sm font-semibold sm:px-6", i === demo ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>
            {d.name}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1.35fr_1fr]">
        <div className="p-4 sm:p-7">
          <p className="min-h-[3rem] font-mono text-sm leading-relaxed text-foreground" aria-live="off">{frame.note}</p>
          <div className="mt-4 flex h-52 items-end gap-1 sm:h-64 sm:gap-2">
            {current.values.map((v, i) => {
              const found = frame.found?.includes(i);
              const active = i >= frame.from && i <= frame.to;
              const mark = frame.marks[i];
              return (
                <button key={`${demo}-${i}`} type="button" disabled={!current.pickable} aria-label={current.pickable ? `Search for ${v}` : `Value ${v}`}
                  onClick={() => { setTarget(v); setStep(0); setPlaying(true); }}
                  className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1.5 enabled:cursor-pointer">
                  <span className={cn("text-center font-mono text-[10px] sm:text-xs", active ? "text-foreground" : "text-muted-foreground/40")}>{v}</span>
                  <span
                    style={{ height: `${Math.max(8, (v / top) * 100) * 0.74}%` }}
                    className={cn(
                      "w-full rounded-t-[3px] border-[1.5px] border-b-0 transition-all duration-500",
                      found ? "border-foreground bg-accent" : mark ? "border-primary bg-primary/75" : active ? "border-foreground/70 bg-[repeating-linear-gradient(45deg,transparent_0_5px,hsl(var(--primary)/0.28)_5px_7px)]" : "border-foreground/20",
                    )}
                  />
                  <span className="h-4 text-center font-mono text-[10px] font-semibold text-primary sm:text-xs">{mark}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-border bg-muted/40 p-4 sm:p-7 lg:border-l lg:border-t-0">
          <pre className="overflow-x-auto font-mono text-xs leading-7 text-muted-foreground sm:text-[13px]">
            {current.code.map((line, i) => (
              <code key={i} className={cn("block border-l-2 border-transparent pl-3", i === frame.line && "border-primary bg-primary/10 text-foreground")}>{line}</code>
            ))}
          </pre>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setPlaying((p) => !p)} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:border-primary">
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? "Pause" : "Play"}
            </button>
            <button type="button" onClick={() => { setPlaying(false); setStep((s) => (s + 1) % frames.length); }} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:border-primary">
              <SkipForward className="h-4 w-4" /> Next step
            </button>
            <span className="ml-auto font-mono text-xs text-muted-foreground">{Math.min(step + 1, frames.length)}/{frames.length}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-border px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <span className="text-muted-foreground">{current.pickable ? "Click any bar to search for that number." : "Step through it at your own speed."}</span>
        <Link to="/dsa-sheet/premium" className="inline-flex items-center gap-2 font-semibold text-primary">
          Practise this pattern <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
