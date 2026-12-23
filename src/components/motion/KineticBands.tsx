import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

const WORDS = ["Notes", "PYQs", "Mentors", "Study rooms", "Study Buddy", "Interview prep"];

function Row({ reverse = false, tone }: { reverse?: boolean; tone: "lime" | "ink" }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [-1500, 0, 1500], [-5, 0, 5], { clamp: false });
  const base = reverse ? 1 : -1;

  useAnimationFrame((_, delta) => {
    const b = boost.get();
    // Faster while scrolling; direction flips when scrolling back up.
    const flip = b < 0 ? -1 : 1;
    const speed = 3.2 + Math.abs(b) * 2.5;
    baseX.set(wrap(-25, 0, baseX.get() + base * flip * speed * (delta / 1000)));
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const unit = (
    <span className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12">
      {WORDS.map((w, i) => (
        <span key={w} className="flex items-center gap-8 md:gap-12">
          <span className={i % 2 ? "font-serif font-normal italic" : "font-display font-semibold tracking-[-0.04em]"}>{w}</span>
          <span className="text-[0.5em]">✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <div
      className={
        tone === "lime"
          ? "-rotate-[1.4deg] bg-accent text-accent-foreground"
          : "relative mt-3 rotate-[1.4deg] bg-foreground text-background md:mt-4"
      }
    >
      <motion.div style={{ x }} className="flex w-max whitespace-nowrap py-3 text-4xl md:py-5 md:text-7xl">
        {unit}
        {unit}
        {unit}
        {unit}
      </motion.div>
    </div>
  );
}

export function KineticBands() {
  return (
    <div className="relative -mx-4 overflow-hidden py-16 md:py-28" aria-hidden>
      <Row tone="lime" />
      <Row tone="ink" reverse />
    </div>
  );
}
