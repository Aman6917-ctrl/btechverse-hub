import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Scribble } from "@/components/Scribble";

const TABS = ["bg-[#ffe873]", "bg-[#cfe6ff]", "bg-[#ffd5d2]", "bg-[#d5f0c8]"];

type Step = { do: string; why: string; label: string; to: string };

/** Written the way a senior would say it: what to do in each year, and where on the site to do it. */
const YEARS: { name: string; advice: string; steps: Step[] }[] = [
  {
    name: "1st year",
    advice: "Clear your subjects and learn one language properly. Nothing else is urgent.",
    steps: [
      { do: "Keep your subject notes in one place", why: "Sorted by branch and semester.", label: "Notes", to: "/#branches" },
      { do: "Start coding with basic maths and arrays", why: "The Free Sheet is a good first step.", label: "Free Sheet", to: "/dsa-sheet" },
      { do: "Ask when a concept does not click", why: "Plain English, as many times as you like.", label: "Study Buddy", to: "/#ai-assistant" },
    ],
  },
  {
    name: "2nd year",
    advice: "This is when DSA is built. Twenty minutes a day beats one long Sunday.",
    steps: [
      { do: "Work down the DSA sheet, level by level", why: "Free Sheet first, then pattern wise with Plus.", label: "DSA Sheet", to: "/dsa-sheet" },
      { do: "Solve three questions a day", why: "A streak makes you come back.", label: "Daily Challenge", to: "/daily" },
      { do: "Study together before exams", why: "Open a room and share the code.", label: "Study Rooms", to: "/study" },
    ],
  },
  {
    name: "3rd year",
    advice: "Internships ask DSA and core subjects. Find your weak area now, while there is time.",
    steps: [
      { do: "Check where you stand", why: "A score for each area, from your own practice.", label: "Readiness", to: "/readiness" },
      { do: "Revise DBMS, OS, networks and OOPs", why: "Technical rounds come back to these.", label: "Core CS notes", to: "/notes" },
      { do: "Talk to someone who got in", why: "One 1:1 session comes with Pro.", label: "Mentors", to: "/mentors" },
    ],
  },
  {
    name: "Final year",
    advice: "Stop collecting resources. Prepare for the companies that are actually coming.",
    steps: [
      { do: "Practise that company's questions", why: "DSA, SQL and HR rounds.", label: "Interview prep", to: "/interview-prep" },
      { do: "Plan the weeks you have left", why: "Day by day, up to your interview.", label: "Planner", to: "/planner" },
      { do: "Fix your resume before sending it", why: "See what is weak first.", label: "Resume check", to: "/resume" },
    ],
  },
];

export function YearGuideSection() {
  const [year, setYear] = useState(1);
  const current = YEARS[year];

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container max-w-5xl">
        <h2 className="section-title">Which year are you in?</h2>
        {/* Coloured divider tabs, like the ones between subjects in a thick copy. */}
        <div role="tablist" aria-label="Your year" className="mt-10 flex items-end gap-1 overflow-x-auto sm:gap-1.5 sm:pl-3">
          {YEARS.map((y, i) => (
            <button key={y.name} type="button" role="tab" aria-selected={i === year} onClick={() => setYear(i)}
              className={cn("whitespace-nowrap rounded-t-xl border-[1.5px] border-b-0 border-foreground/75 px-2.5 font-display font-bold text-[#16234a] transition-all sm:px-7", TABS[i], i === year ? "py-4 text-base sm:text-lg" : "py-2.5 text-[13px] opacity-75 hover:py-3.5 sm:text-sm")}>
              {y.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="lux px-5 py-7 sm:px-10">
          <p className="max-w-2xl font-hand text-3xl leading-tight text-primary md:text-4xl">{current.advice}</p>
          <ol className="mt-6">
            {current.steps.map((step, i) => (
              <li key={step.do} className="border-t border-border">
                <Link to={step.to} className="group grid grid-cols-[2.5rem_1fr] items-center gap-x-3 gap-y-2 py-5 sm:grid-cols-[3rem_1fr_auto]">
                  <span aria-hidden className="relative h-7 w-7 border-2 border-foreground/70">
                    <Scribble key={`${year}-${i}`} shape="tick" delay={0.25 + i * 0.35} className="absolute -top-2 left-0.5 h-8 w-10 text-[hsl(var(--pen-red))]" />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold text-foreground">{step.do}</span>
                    <span className="text-sm text-muted-foreground">{step.why}</span>
                  </span>
                  <span className="col-start-2 inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-2 underline-offset-4 sm:col-start-3">
                    {step.label}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
