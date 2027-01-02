import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Scribble } from "@/components/Scribble";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { text: "O(n)", right: false, why: "That would be checking one by one. Binary search never needs to." },
  { text: "O(log n)", right: true, why: "Yes. Every step drops half: a million items take about 20 looks." },
  { text: "O(1)", right: false, why: "Only if you are lucky on the first look. Count the worst case." },
];

/** The last thing on the home page: one question, then the way in. */
export function ClosingSection() {
  const [picked, setPicked] = useState<number | null>(null);
  const answer = picked === null ? null : OPTIONS[picked];

  return (
    <section className="py-20 md:py-28">
      <div className="container max-w-3xl">
        <div className="lux tape px-5 py-12 text-center md:px-12">
          <p className="font-hand text-2xl text-[hsl(var(--pen-red))]">one question, 1 mark</p>
          <h2 className="mt-1 font-display text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">Surprise test!</h2>
          <p className="mt-5 text-lg">Q1. How long does binary search take on a sorted array?</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            {OPTIONS.map((option, i) => (
              <button key={option.text} type="button" aria-pressed={picked === i} onClick={() => setPicked(i)}
                className={cn("relative px-8 py-4 font-mono text-xl font-semibold transition-colors hover:bg-accent/50", picked === i && "bg-accent/60")}>
                <span className="mr-2 text-muted-foreground">({"abc"[i]})</span>
                {option.text}
                {picked === i && (
                  <Scribble shape={option.right ? "circle" : "underline"} className={cn("absolute left-0 w-full text-[hsl(var(--pen-red))]", option.right ? "inset-y-0 h-full" : "top-1/2 h-3 -translate-y-1/2")} />
                )}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mx-auto mt-7 min-h-[4rem] max-w-xl font-hand text-3xl leading-tight text-primary">
            {answer && (answer.right ? "1/1. " : "0/1. ")}
            {answer?.why}
          </p>
          <Button size="xl" className="mt-3" asChild>
            <Link to="/dsa-sheet">
              {answer?.right ? "You are ready. Start the sheet" : "Learn it from the start"}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
