import { TrendingUp, Users, Clock, Heart } from "lucide-react";
import { Reveal, SpotlightCard } from "@/components/motion/primitives";

const features = [
  { icon: TrendingUp, title: "Updated regularly", description: "New notes and PYQs from toppers across colleges, added as soon as we get them." },
  { icon: Users, title: "Mentors from product companies", description: "Guidance from engineers at Adobe, Amazon, Oracle and more, one-on-one." },
  { icon: Clock, title: "Study Buddy, 24/7", description: "Stuck at 2 AM? Ask in plain language and get an explanation that sticks." },
  { icon: Heart, title: "Built by students", description: "Made by people who lived the same notes-and-backlogs struggle, so you don't have to." },
];

export function StatsSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <Reveal className="section-header">
          <span className="eyebrow">Why Btechverse</span>
          <h2 className="section-title mt-4">Built for <span className="font-serif font-normal italic">real semester</span> pressure.</h2>
          <p className="section-lead">Notes, mentors and an AI study buddy in one place, so you spend less time hunting and more time learning.</p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08} className="h-full">
              <SpotlightCard className="h-full p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 md:p-7">
                <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100" aria-hidden />
                <span className="mb-6 font-mono text-[11px] tracking-[0.18em] text-muted-foreground">{String(i + 1).padStart(2, "0")} /</span>
                <span className="icon-tile mb-6 transition-all duration-300 group-hover/spot:scale-110 group-hover/spot:bg-primary group-hover/spot:text-primary-foreground">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mb-2 text-base font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
