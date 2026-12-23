import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CountUp, Reveal } from "@/components/motion/primitives";
import { useStudentCount } from "@/lib/student-count";

/** Full-bleed lime band: the loud, high-contrast "numbers" moment. */
export function ImpactSection() {
  const ref = useRef<HTMLElement>(null);
  const studentCount = useStudentCount();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const wordsX = useTransform(scrollYProgress, [0, 1], ["8%", "-38%"]);

  const stats = [
    { to: studentCount, suffix: "", label: "Students helped" },
    { to: 1000, suffix: "+", label: "Free resources" },
    { to: 15, suffix: "+", label: "Industry mentors" },
    { to: 50, suffix: "+", label: "Companies covered" },
  ];

  return (
    <section
      ref={ref}
      className="relative mx-2 overflow-hidden rounded-[2rem] bg-accent py-20 text-accent-foreground md:mx-4 md:rounded-[3.5rem] md:py-32"
    >
      {/* Oversized drifting words */}
      <motion.div
        style={{ x: wordsX }}
        className="pointer-events-none absolute -top-6 left-0 whitespace-nowrap font-display text-[26vw] font-semibold leading-none tracking-[-0.06em] text-accent-foreground/[0.06] md:-top-14"
        aria-hidden
      >
        Notes · PYQs · Mentors · Notes · PYQs
      </motion.div>

      <div className="container relative">
        <Reveal>
          <span className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
            <span className="h-2 w-2 bg-accent-foreground" />
            By the numbers
          </span>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
            Real students. <span className="font-serif font-normal italic">Real</span> numbers.
          </h2>
        </Reveal>

        <dl className="mt-14 grid grid-cols-2 border-t border-accent-foreground/25 md:mt-20 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="h-full">
              <div
                className={`h-full border-b border-accent-foreground/25 py-8 pr-4 md:py-12 lg:border-b-0 lg:pr-8 ${
                  i % 2 === 1 ? "pl-4 md:pl-8" : ""
                } ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 === 1 ? "border-l border-accent-foreground/25 lg:border-l" : ""}`}
              >
                <dd className="font-display text-[2.6rem] font-semibold leading-none tracking-[-0.05em] sm:text-6xl xl:text-[4.4rem]">
                  <CountUp to={s.to} suffix={s.suffix} />
                </dd>
                <dt className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-foreground/70">{s.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
