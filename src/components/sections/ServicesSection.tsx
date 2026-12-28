import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BookOpen, Briefcase, Calculator, Code2, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/primitives";
import { CATALOG } from "@/data/catalog";

const TOOL_NOTES: Record<string, string> = {
  "Daily Challenge": "Three questions a day. Keep the streak.",
  "Placement Readiness Score": "See where you stand, area by area.",
  "Company Preparation Mode": "One company, one focused page.",
  "Placement Planner": "Your weeks, planned to the hour.",
  "Resume Analyzer": "Fix your resume before a recruiter sees it.",
};

const ICONS = [Code2, BookOpen, Calculator, Briefcase, Sparkles];
const SAMPLE = [["DSA", 65], ["Aptitude", 80], ["Core CS", 45]] as const;

/** A flagship panel for the tools, then an index of subjects: rows instead of a wall of identical boxes. */
export function ServicesSection() {
  const [tools, ...tracks] = CATALOG;

  return (
    <section id="services" className="border-t border-border py-20 md:py-28">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">What's inside</span>
          <h2 className="section-title mt-4">
            Placement preparation, <span className="font-serif font-normal italic">all in one place.</span>
          </h2>
        </div>

        <Reveal>
          <div className="dark overflow-hidden rounded-[2rem] bg-background text-foreground shadow-xl">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative flex flex-col justify-between gap-10 p-8 md:p-12">
                <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
                <div className="relative">
                  <p className="text-xs font-semibold text-primary">Prep tools</p>
                  <p className="mt-5 font-serif text-4xl italic leading-[1.05] md:text-5xl">Stop guessing what to study next.</p>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{tools.blurb}</p>
                </div>
                <figure className="relative rounded-2xl border border-border bg-card p-5">
                  <figcaption className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <span>Readiness score</span>
                    <span className="rounded-full border border-border px-2 py-0.5">Example</span>
                  </figcaption>
                  {SAMPLE.map(([name, score]) => (
                    <div key={name} className="mt-3 flex items-center gap-3 text-xs">
                      <span className="w-16 text-muted-foreground">{name}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-primary" style={{ width: `${score}%` }} /></span>
                      <span className="w-9 text-right font-mono">{score}%</span>
                    </div>
                  ))}
                </figure>
                <Link to="/daily" className="relative inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
                  Start today's challenge <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <ol className="border-t border-border lg:border-l lg:border-t-0">
                {tools.items.map((tool, i) => (
                  <li key={tool.name} className="border-b border-border last:border-b-0">
                    <Link to={tool.href!} className="group flex items-center gap-5 px-8 py-6 transition-colors hover:bg-card">
                      <span className="font-mono text-xs text-muted-foreground group-hover:text-primary">0{i + 1}</span>
                      <span className="flex-1">
                        <span className="block font-display text-lg font-semibold">{tool.name}</span>
                        <span className="mt-0.5 block text-sm text-muted-foreground">{TOOL_NOTES[tool.name]}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

        <div className="mt-16">
          {tracks.map((track, index) => {
            const Icon = ICONS[index];
            const ready = track.items.filter((item) => item.href).length;
            return (
            <Reveal key={track.title} y={16}>
              <div className="grid gap-4 border-t border-foreground/15 py-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
                <div className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-foreground/15 bg-card shadow-xs">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-foreground">{track.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{track.blurb}</p>
                    <p className="mt-2 text-xs font-semibold text-muted-foreground">{ready ? `${ready} of ${track.items.length} ready` : "Coming soon"}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap content-start gap-2.5">
                  {track.items.map((item) => (
                    <li key={item.name}>
                      {item.href ? (
                        <Link to={item.href} className="group inline-flex items-center gap-1.5 rounded-full border border-foreground/20 bg-card px-4 py-2 text-sm font-medium text-foreground shadow-xs transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
                          {item.name}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-50 group-hover:opacity-100" />
                        </Link>
                      ) : (
                        <span title="Coming soon" className="inline-block rounded-full border border-dashed border-foreground/25 px-4 py-2 text-sm text-muted-foreground">
                          {item.name}
                          <span className="sr-only"> (coming soon)</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            );
          })}
          <p className="flex items-center gap-2 border-t border-foreground/15 pt-4 text-xs text-muted-foreground">
            <span aria-hidden className="inline-block h-3 w-6 rounded-full border border-dashed border-foreground/40" /> Dashed means coming soon.
          </p>
        </div>
      </div>
    </section>
  );
}
