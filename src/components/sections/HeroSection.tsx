import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Scribble } from "@/components/Scribble";
import { AlgoStage } from "@/components/AlgoStage";
import { Button } from "@/components/ui/button";
import { SITE_NUMBERS } from "@/lib/site-numbers";
import { cn } from "@/lib/utils";

import oracleLogo from "@/assets/logos/mono/oracle.png";
import adobeLogo from "@/assets/logos/mono/adobe.png";
import juspayLogo from "@/assets/logos/mono/juspay.png";
import zoomcarLogo from "@/assets/logos/mono/zoomcar.png";
import fampayLogo from "@/assets/logos/mono/fampay.png";
import fivetranLogo from "@/assets/logos/mono/fivetran.png";
import amadeusLogo from "@/assets/logos/mono/amadeus.png";
import indiamartLogo from "@/assets/logos/mono/indiamart.png";
import amazonLogo from "@/assets/logos/mono/amazon.png";
import infosysLogo from "@/assets/logos/mono/infosys.png";
import tcsLogo from "@/assets/logos/mono/tcs.png";
import hcltechLogo from "@/assets/logos/mono/hcltech.png";
import pharmeasyLogo from "@/assets/logos/mono/pharmeasy.png";
import kickdrumLogo from "@/assets/logos/mono/kickdrum.png";
import elitmusLogo from "@/assets/logos/mono/elitmus.png";
import innovapptiveLogo from "@/assets/logos/mono/innovapptive.png";

/** Every company a mentor has named. Those without a logo file are written out. */
const LOGOS: readonly (readonly [string, string | null, number?])[] = [
  ["Oracle", oracleLogo, 19],
  ["Amazon", amazonLogo, 29],
  ["Adobe", adobeLogo, 27],
  ["NVIDIA", null],
  ["Juspay", juspayLogo, 24],
  ["Zoomcar", zoomcarLogo, 24],
  ["Fampay", fampayLogo, 28],
  ["Fivetran", fivetranLogo, 27],
  ["Amadeus", amadeusLogo, 19],
  ["IndiaMART", indiamartLogo, 24],
  ["Infosys", infosysLogo, 33],
  ["TCS", tcsLogo, 34],
  ["HCLTech", hcltechLogo, 22],
  ["PharmEasy", pharmeasyLogo, 23],
  ["Kickdrum", kickdrumLogo, 22],
  ["eLitmus", elitmusLogo, 29],
  ["Innovapptive", innovapptiveLogo, 20],
  ["DeltaX", null],
  ["Bhanzu", null],
];

export function HeroSection({ name = "" }: { name?: string }) {
  const still = useReducedMotion();
  /** Things land on the page one after another, slightly crooked. */
  const stick = (delay: number, tilt: number) =>
    still
      ? { style: { rotate: tilt } }
      : { initial: { opacity: 0, y: -30, scale: 1.12, rotate: tilt * 3 }, animate: { opacity: 1, y: 0, scale: 1, rotate: tilt }, transition: { delay, type: "spring" as const, stiffness: 180, damping: 16 } };

  return (
    <section className="pb-16 pt-28 md:pt-36">
      <div className="container grid max-w-6xl items-center gap-14 lg:grid-cols-[1.45fr_1fr]">
        <div>
          <p className="-rotate-2 font-hand text-2xl text-primary sm:text-3xl">
            {name ? `this is ${name}'s notebook now` : "made by students who sat where you sit"}
          </p>
          <h1 className="mt-4 font-display text-[2.9rem] font-extrabold leading-[1.04] tracking-[-0.045em] sm:text-7xl lg:text-[5.25rem]">
            <span className="block">Notes, code,</span>
            <span className="block">placements.</span>
            <span className="marker whitespace-nowrap">One notebook.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
            Your semester notes, a DSA sheet that starts from zero, and seniors from product companies. Everything from first year to your first offer.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <span className="relative inline-block self-start">
              <Button size="xl" asChild>
                <Link to="/dsa-sheet">
                  Start the DSA Sheet
                  <ArrowRight />
                </Link>
              </Button>
              <Scribble shape="circle" delay={1.4} className="absolute -inset-x-4 -inset-y-3 h-[calc(100%+1.5rem)] w-[calc(100%+2rem)] text-[hsl(var(--pen-red))]" />
            </span>
            <a href="#branches" className="text-lg font-semibold text-primary underline decoration-2 underline-offset-8">Find my notes</a>
          </div>
        </div>

        <ul className="mx-auto grid w-full max-w-sm grid-cols-2 gap-5">
          {[
            [SITE_NUMBERS.premiumProblems, "pattern-wise questions in Plus", "bg-[#ffe873]", -3],
            [SITE_NUMBERS.resources, "notes and old papers", "bg-[#cfe6ff]", 2.5],
            [SITE_NUMBERS.companies, "companies to prepare for", "bg-[#ffd5d2]", 2],
            [SITE_NUMBERS.mentors, "mentors who got in", "bg-[#d5f0c8]", -2],
          ].map(([count, label, paper, tilt], i) => (
            <motion.li key={label} {...stick(0.5 + i * 0.18, tilt as number)} whileHover={{ rotate: 0, scale: 1.05 }}
              className={cn("tape flex aspect-square flex-col justify-center p-5 text-[#16234a] shadow-[3px_6px_14px_rgb(22_35_74/0.18)]", paper as string)}>
              <span className="font-display text-5xl font-extrabold tracking-tight">{count}</span>
              <span className="mt-1 font-hand text-2xl leading-tight">{label}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="container mt-20 max-w-6xl">
        <p className="mb-5 flex items-end gap-3 font-hand text-3xl text-primary">
          Don&apos;t mug it up. Watch it run.
          <Scribble shape="arrow" className="h-9 w-14 -scale-x-100 translate-y-3" />
        </p>
        <AlgoStage />
      </div>

      <div className="container mt-16 text-center">
        <p className="text-sm text-muted-foreground">Our mentors have worked at places like</p>
        {/* The list twice over, so the loop has no gap. Pauses under the pointer. */}
        <div className="marquee-wrap mt-6 overflow-hidden">
          <div className="marquee flex motion-reduce:w-full motion-reduce:[animation:none]">
            {[false, true].map((copy) => (
              <ul key={String(copy)} aria-hidden={copy || undefined} className={cn("flex shrink-0 items-center", copy ? "motion-reduce:hidden" : "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6")}>
                {LOGOS.map(([name, logo, height]) => (
                  <li key={name} className="flex h-9 shrink-0 items-center px-7 md:px-10">
                    {logo ? (
                      <img src={logo} alt={name} style={{ height }} className="w-auto max-w-none opacity-70 brightness-0" />
                    ) : (
                      <span className="whitespace-nowrap font-display text-xl font-semibold tracking-tight text-black/60">{name}</span>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
