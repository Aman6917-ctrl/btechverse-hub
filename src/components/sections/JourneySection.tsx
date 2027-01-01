import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { CalendarCheck, Check, FileClock, FileText, Presentation, Search, Sparkles } from "lucide-react";
import { EASE, Reveal, Typewriter } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

const steps = [
  {
    kicker: "01 · Find",
    title: "Find exactly what you need.",
    body: "Branch, semester, subject. Notes, PYQs and slides are sorted so you land on the right file in two clicks, not twenty tabs.",
  },
  {
    kicker: "02 · Understand",
    title: "Understand it, don't just memorise it.",
    body: "Ask Study Buddy anything in plain English. It breaks concepts down with real-world analogies and simplifies them further whenever you need clarity.",
  },
  {
    kicker: "03 · Level up",
    title: "Talk to someone who's done it.",
    body: "Book a 1:1 with engineers from product companies. Resume, interviews, placements. Straight answers, no fluff.",
  },
];

/* ----------------------------- Scenes ----------------------------- */
function SceneFind() {
  const chips = ["Notes", "PYQs", "Slides"];
  const rows = [
    { icon: FileText, t: "Data Structures: Unit 3", m: "Notes · Sem 3" },
    { icon: FileClock, t: "DBMS PYQ 2019–2024", m: "Papers · with solutions" },
    { icon: Presentation, t: "OS: Process Scheduling", m: "Slides · 32 slides" },
    { icon: FileText, t: "Computer Networks: OSI", m: "Notes · Sem 5" },
  ];
  return (
    <div className="p-6 sm:p-8">
      <div className="mb-5 flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-muted-foreground">
        <Search className="h-4 w-4" />
        <Typewriter text="DBMS previous year papers" speed={45} startDelay={200} className="text-foreground" />
      </div>
      <div className="mb-5 flex gap-2">
        {chips.map((c, i) => (
          <motion.span
            key={c}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.08, ease: EASE }}
            className={cn("chip", i === 1 && "border-primary bg-primary text-primary-foreground")}
          >
            {c}
          </motion.span>
        ))}
      </div>
      <ul className="space-y-2.5">
        {rows.map((r, i) => (
          <motion.li
            key={r.t}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: i === 1 ? 1 : 0.55, x: 0, scale: i === 1 ? 1.02 : 1 }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: EASE }}
            className={cn(
              "flex items-center gap-3 rounded-xl border bg-card p-3.5",
              i === 1 ? "border-primary/40 shadow-md" : "border-border",
            )}
          >
            <span className="icon-tile h-10 w-10">
              <r.icon className="h-[18px] w-[18px]" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{r.t}</p>
              <p className="text-xs text-muted-foreground">{r.m}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function SceneUnderstand() {
  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </span>
        <span className="text-sm font-semibold">Study Buddy</span>
      </div>
      <div className="space-y-3 text-sm leading-relaxed">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, ease: EASE }}
          className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground"
        >
          What is a deadlock?
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, ease: EASE }}
          className="max-w-[90%] rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3 text-muted-foreground shadow-xs"
        >
          <Typewriter
            text="Two processes wait endlessly for each other because each holds the exact resource the other requires. Neither can proceed—much like two cars facing off on a narrow one-lane bridge."
            startDelay={900}
            speed={22}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 5.2, ease: EASE }}
          className="w-fit rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-xs font-medium text-primary"
        >
          Still unclear? Explain with a real example
        </motion.div>
      </div>
    </div>
  );
}

function SceneLevelUp() {
  const slots = ["Sat 6 PM", "Sun 11 AM", "Sun 4 PM"];
  return (
    <div className="p-6 sm:p-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: EASE }}
        className="mb-5 flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-emerald-400 text-lg font-semibold text-primary-foreground">
          SV
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-foreground">Suraj Verma</p>
          <p className="text-xs text-muted-foreground">SDE-2 · Backend & System Design</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
          Available
        </span>
      </motion.div>

      <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">Pick a slot</p>
      <div className="mb-5 grid grid-cols-3 gap-2">
        {slots.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08, ease: EASE }}
            className="relative rounded-xl border border-border bg-card px-3 py-3 text-center text-sm font-medium"
          >
            {s}
            {i === 0 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.4 }}
                className="absolute inset-0 rounded-xl border-2 border-primary bg-primary/5"
              />
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 1.7, duration: 0.6, ease: EASE }}
        className="flex items-center gap-3 rounded-2xl bg-primary px-4 py-3.5 text-primary-foreground shadow-lg shadow-primary/25"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
          <Check className="h-4 w-4" strokeWidth={3} />
        </span>
        <div>
          <p className="text-sm font-semibold">Session confirmed</p>
          <p className="text-xs text-primary-foreground/80">Saturday, 6 PM · Google Meet link sent</p>
        </div>
        <CalendarCheck className="ml-auto h-5 w-5 opacity-80" />
      </motion.div>
    </div>
  );
}

const scenes = [SceneFind, SceneUnderstand, SceneLevelUp];

/* --------------------------- Step list item ------------------------ */
function Step({ i, active, progress }: { i: number; active: boolean; progress: MotionValue<number> }) {
  const fill = useTransform(progress, [i / 3, (i + 1) / 3], [0, 1]);
  const s = steps[i];
  return (
    <div className={cn("relative border-l-2 py-1 pl-6 transition-opacity duration-500", active ? "border-transparent opacity-100" : "border-border opacity-40")}>
      {active && (
        <motion.span
          className="absolute -left-[2px] top-0 h-full w-[2px] origin-top bg-primary"
          style={{ scaleY: fill }}
        />
      )}
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{s.kicker}</p>
      <h3 className="mt-2 text-2xl font-semibold leading-tight text-foreground md:text-3xl">{s.title}</h3>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
    </div>
  );
}

/* ------------------------------ Section ---------------------------- */
function Frame({ children, k }: { children: React.ReactNode; k: number }) {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-muted/40 shadow-xl ring-1 ring-foreground/5">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/15 blur-3xl" aria-hidden />
      <AnimatePresence mode="wait">
        <motion.div
          key={k}
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.98 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="relative flex min-h-[24rem] flex-col justify-center [&>*]:w-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function JourneySection() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(2, Math.max(0, Math.floor(v * 3)))));
  const Scene = scenes[active];

  return (
    <section className="border-y border-border bg-muted/30">
      {/* Desktop: pinned storytelling */}
      <div ref={ref} className="relative hidden h-[300vh] lg:block">
        <div className="sticky top-0 flex h-screen items-center">
          <div className="container grid grid-cols-[1fr_1.05fr] items-center gap-16">
            <div className="space-y-10">
              <Reveal>
                <span className="eyebrow">How it works</span>
              </Reveal>
              {steps.map((_, i) => (
                <Step key={i} i={i} active={active === i} progress={scrollYProgress} />
              ))}
            </div>
            <Frame k={active}>
              <Scene />
            </Frame>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: stacked */}
      <div className="container space-y-16 py-20 lg:hidden">
        <span className="eyebrow">How it works</span>
        {steps.map((s, i) => {
          const S = scenes[i];
          return (
            <Reveal key={s.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{s.kicker}</p>
              <h3 className="mt-2 text-2xl font-semibold leading-tight">{s.title}</h3>
              <p className="mb-6 mt-3 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
              <Frame k={i}>
                <S />
              </Frame>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
