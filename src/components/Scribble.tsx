import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const SHAPES = {
  underline: { box: "0 0 200 16", d: "M3 11C50 4 130 3 197 8M24 15C75 9 132 9 172 12" },
  circle: { box: "0 0 200 90", d: "M150 12C95 -2 12 12 8 45C5 78 82 90 140 80C188 72 202 42 180 24C166 12 132 6 96 10" },
  arrow: { box: "0 0 80 60", d: "M74 6C60 38 38 48 8 48M20 38L7 48L22 57" },
  tick: { box: "0 0 60 50", d: "M5 28L22 44L55 6" },
};

/** A pen stroke that draws itself when it scrolls into view. */
export function Scribble({ shape, className, delay = 0 }: { shape: keyof typeof SHAPES; className?: string; delay?: number }) {
  const still = useReducedMotion();
  const { box, d } = SHAPES[shape];
  return (
    <svg aria-hidden viewBox={box} preserveAspectRatio="none" fill="none" className={cn("pointer-events-none overflow-visible", className)}>
      <motion.path
        d={d}
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={still ? false : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay, ease: "easeInOut", opacity: { duration: 0.01, delay } }}
      />
    </svg>
  );
}
