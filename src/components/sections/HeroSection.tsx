import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles, CalendarCheck, Search, FileText, FileClock, Presentation, Download, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStudentCount } from "@/lib/student-count";
import { CountUp, EASE, Magnetic, Typewriter, WordReveal, usePointerParallax } from "@/components/motion/primitives";

// Company logos
import oracleLogo from "@/assets/logos/oracle.png";
import zoomcarLogo from "@/assets/logos/zoomcar.png";
import fampayLogo from "@/assets/logos/fampay.png";
import juspayLogo from "@/assets/logos/juspay.png";
import fivetranLogo from "@/assets/logos/fivetran.png";
import innovapptiveLogo from "@/assets/logos/innovapptive.png";
import pharmeasyLogo from "@/assets/logos/pharmeasy.png";
import kickdrumLogo from "@/assets/logos/kickdrum.png";
import indiamartLogo from "@/assets/logos/indiamart.png";
import amadeusLogo from "@/assets/logos/amadeus.png";
import elitmusLogo from "@/assets/logos/elitmus.png";
import adobeLogo from "@/assets/logos/adobe.png";

const AMAZON_LOGO_URL =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/960px-Amazon_logo.svg.png";

const NVIDIA_LOGO_URL =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/NVIDIA_logo.svg/1280px-NVIDIA_logo.svg.png";

const companyLogos = [
  { name: "Oracle", logo: oracleLogo },
  { name: "Zoomcar", logo: zoomcarLogo },
  { name: "Fampay", logo: fampayLogo },
  { name: "Juspay", logo: juspayLogo },
  { name: "Fivetran", logo: fivetranLogo },
  { name: "Innovapptive", logo: innovapptiveLogo },
  { name: "Pharmeasy", logo: pharmeasyLogo },
  { name: "Kickdrum", logo: kickdrumLogo },
  { name: "Indiamart", logo: indiamartLogo },
  { name: "Amadeus", logo: amadeusLogo },
  { name: "eLitmus", logo: elitmusLogo },
  { name: "Adobe", logo: adobeLogo },
  { name: "Amazon", logo: AMAZON_LOGO_URL },
  { name: "NVIDIA", logo: NVIDIA_LOGO_URL },
];

const sidebar = [
  { code: "CSE", active: true },
  { code: "AI/ML" },
  { code: "DS" },
  { code: "ECE" },
  { code: "ME" },
];

const files = [
  { icon: FileText, title: "Data Structures: Unit 3", meta: "Notes · 45 pages", tag: "Top rated" },
  { icon: FileClock, title: "DBMS PYQ 2019–2024", meta: "Papers · with solutions", tag: "Exam ready" },
  { icon: Presentation, title: "OS: Process Scheduling", meta: "Slides · 32 slides", tag: "Free" },
  { icon: FileText, title: "Computer Networks: OSI", meta: "Notes · 28 pages", tag: "Free" },
];

function AppWindow() {
  return (
    <div className="overflow-hidden rounded-[1.25rem] border border-border bg-card shadow-xl ring-1 ring-foreground/5">
      {/* Title bar */}
      <div className="flex items-center gap-3 border-b border-border bg-muted/60 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex h-7 w-full max-w-xs items-center justify-center rounded-md bg-background text-[11px] text-muted-foreground shadow-xs">
          btechverse.online/branch/CSE
        </div>
        <div className="w-12" />
      </div>

      <div className="grid min-h-[22rem] grid-cols-1 md:grid-cols-[9rem_1fr] lg:grid-cols-[9rem_1fr_17rem]">
        {/* Sidebar */}
        <aside className="hidden border-r border-border bg-muted/30 p-3 md:block">
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Branches</p>
          <ul className="space-y-0.5">
            {sidebar.map((b, i) => (
              <motion.li
                key={b.code}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.07, duration: 0.5, ease: EASE }}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-medium ${
                  b.active ? "bg-card text-foreground shadow-xs ring-1 ring-border" : "text-muted-foreground"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${b.active ? "bg-primary" : "bg-border"}`} />
                {b.code}
              </motion.li>
            ))}
          </ul>
        </aside>

        {/* Main list */}
        <div className="p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs text-muted-foreground">
            <Search className="h-3.5 w-3.5" />
            <Typewriter text="binary search notes" startDelay={1200} speed={55} className="text-foreground" />
          </div>
          <ul className="space-y-2">
            {files.map((f, i) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.1, duration: 0.6, ease: EASE }}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:border-primary/30"
              >
                <span className="icon-tile h-9 w-9 rounded-lg">
                  <f.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-foreground">{f.title}</p>
                  <p className="text-[11px] text-muted-foreground">{f.meta}</p>
                </div>
                <span className="chip chip-primary hidden sm:inline-flex">{f.tag}</span>
                <Download className="h-3.5 w-3.5 text-muted-foreground" />
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Study Buddy panel */}
        <div className="hidden flex-col border-l border-border bg-muted/30 lg:flex">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Sparkles className="h-3 w-3" />
            </span>
            <span className="text-xs font-semibold">Study Buddy</span>
            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
          </div>
          <div className="flex-1 space-y-3 p-4 text-[12px] leading-relaxed">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.5, ease: EASE }}
              className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3 py-2 text-primary-foreground"
            >
              Binary search samjhao
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 0.5, ease: EASE }}
              className="max-w-[92%] rounded-2xl rounded-bl-md border border-border bg-card px-3 py-2 text-muted-foreground shadow-xs"
            >
              <Typewriter
                text="Socho dictionary mein word dhoondh rahe ho. Beech se kholo, aadha hissa chhodo, repeat. That's O(log n)."
                startDelay={2500}
                speed={24}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const studentCount = useStudentCount();
  const windowRef = useRef<HTMLDivElement>(null);
  const { x: px, y: py } = usePointerParallax();
  const { scrollY } = useScroll();
  const copyY = useTransform(scrollY, [0, 700], [0, -90]);
  const copyOpacity = useTransform(scrollY, [0, 600], [1, 0.15]);

  // Cursor-following light
  const lightX = useTransform(px, (v) => `${(v + 0.5) * 100}%`);
  const lightY = useTransform(py, (v) => `${(v + 0.5) * 100}%`);
  const light = useMotionTemplate`radial-gradient(560px circle at ${lightX} ${lightY}, hsl(var(--accent) / 0.13), transparent 65%)`;

  // Window tilts up from the floor as it scrolls into view
  const { scrollYProgress } = useScroll({ target: windowRef, offset: ["start 0.98", "start 0.25"] });
  const scrollRotX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const mouseRotY = useTransform(px, [-0.5, 0.5], [-5, 5]);
  const mouseRotX = useTransform(py, [-0.5, 0.5], [3, -3]);
  const rotateX = useTransform([scrollRotX, mouseRotX], ([a, b]: number[]) => a + b);

  const toastX = useTransform(px, [-0.5, 0.5], [18, -18]);
  const chipX = useTransform(px, [-0.5, 0.5], [-22, 22]);
  const orbY = useTransform(py, [-0.5, 0.5], [-14, 14]);

  const stats = [
    { to: studentCount, suffix: "", label: "Students" },
    { to: 1000, suffix: "+", label: "Free resources" },
    { to: 15, suffix: "+", label: "Mentors" },
  ];

  return (
    <section className="dark relative overflow-hidden rounded-b-[2rem] bg-background pt-28 text-foreground md:rounded-b-[3.5rem] md:pt-36">
      {/* Atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-grid bg-fade-mask opacity-60" />
        <div className="aurora-a absolute right-[4%] top-[-9rem] h-[30rem] w-[30rem] rounded-full bg-accent/20 blur-[110px]" />
        <div className="aurora-b absolute left-[-6%] top-[8rem] h-[26rem] w-[26rem] rounded-full bg-primary/10 blur-[110px]" />
        <motion.div className="absolute inset-0" style={{ background: light }} />
      </div>

      <div className="container relative">
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
        <motion.a
          href="/study"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="group mb-8 inline-flex items-center gap-2 rounded-full border border-foreground/20 py-1 pl-1 pr-3.5 text-[13px] font-medium text-foreground/80 transition-colors hover:border-accent/60"
        >
          <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">New</span>
          Live study rooms are here
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </motion.a>

        <h1 className="text-[3.1rem] font-semibold leading-[0.92] tracking-[-0.04em] sm:text-8xl lg:text-[7.4rem] xl:text-[9rem]">
          <span className="block">
            <WordReveal text="Notes nahi milte?" delay={0.1} />
          </span>
          <span className="block">
            <WordReveal text="Tension mat le." delay={0.35} wordClassName="font-serif font-normal italic text-accent" />
          </span>
        </h1>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
            className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Notes, PYQs, live study rooms and a Study Buddy that explains like a senior. Free for every B.Tech student.
          </motion.p>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
              className="flex flex-wrap items-center gap-3 lg:flex-nowrap"
            >
              <Magnetic>
                <Button size="xl" asChild>
                  <a href="/#branches">
                    Browse resources
                    <ArrowRight />
                  </a>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button size="xl" variant="outline" asChild>
                  <a href="/#ai-assistant">
                    <Sparkles />
                    Ask Study Buddy
                  </a>
                </Button>
              </Magnetic>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mt-5 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
            >
              {["No ads", "No paywall", "One login"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-accent" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>
        </div>

        </motion.div>

        {/* Product window */}
        <div ref={windowRef} className="perspective-1600 relative mx-auto mt-16 max-w-5xl md:mt-20">
          <motion.div
            style={{ rotateX, rotateY: mouseRotY, scale, transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
            className="relative will-change-transform"
          >
            <div
              className="pointer-events-none absolute -inset-x-10 -bottom-10 -top-4 -z-10 rounded-[3rem] bg-gradient-to-b from-accent/25 via-accent/5 to-transparent blur-3xl"
              aria-hidden
            />
            <div className="border-beam rounded-[1.25rem]">
              <AppWindow />
            </div>

            <motion.div
              style={{ x: toastX }}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 2.4, duration: 0.8, ease: EASE }}
              className="absolute -right-3 -top-7 z-10 hidden items-center gap-3 rounded-2xl border border-border bg-card/95 py-3 pl-3 pr-5 shadow-lg backdrop-blur md:flex lg:-right-10"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <CalendarCheck className="h-[18px] w-[18px]" />
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-foreground">Session confirmed</p>
                <p className="text-[11px] text-muted-foreground">1:1 mentor call · Sat 6 PM</p>
              </div>
            </motion.div>

            <motion.div
              style={{ x: chipX }}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 2.7, duration: 0.8, ease: EASE }}
              className="absolute -bottom-7 -left-3 z-10 hidden items-center gap-2.5 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur md:flex lg:-left-10"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Download className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-foreground">PDF ready</p>
                <p className="text-[11px] text-muted-foreground">Downloaded 2.4k times</p>
              </div>
            </motion.div>

            <motion.div style={{ y: orbY }} className="absolute -top-6 left-[18%] z-10 hidden md:block" aria-hidden>
              <div className="animate-float-y flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-lg shadow-accent/30">
                <Sparkles className="h-5 w-5" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Numbers */}
        <dl className="mx-auto mt-20 grid max-w-3xl grid-cols-3 divide-x divide-border border-y border-border py-8 text-center">
          {stats.map((s) => (
            <div key={s.label} className="px-2 sm:px-4">
              <dd className="font-display text-[1.65rem] font-semibold tracking-tight text-foreground min-[420px]:text-4xl sm:text-6xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px]">{s.label}</dt>
            </div>
          ))}
        </dl>

        {/* Logo strip */}
        <div className="pb-16 pt-16 md:pb-20 md:pt-20">
          <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Mentors from teams at</p>
          <div className="marquee-wrap relative overflow-hidden">
            <div className="marquee flex items-center gap-6">
              {[...companyLogos, ...companyLogos].map((company, i) => (
                <div key={i} className="flex h-12 w-36 shrink-0 items-center justify-center rounded-xl bg-white/90 px-4 transition-colors duration-300 hover:bg-white" title={company.name}>
                  <img
                    src={company.logo}
                    alt={company.name}
                    loading="lazy"
                    className="max-h-7 w-auto max-w-[104px] object-contain grayscale transition duration-300 hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
