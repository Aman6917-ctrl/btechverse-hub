import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import logoImage from "@/assets/logo.png";
import { EASE } from "@/components/motion/primitives";

/** Full-screen ink curtain with a counter. Lifts to reveal the page. */
export function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [n, setN] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const c = animate(0, 100, {
      duration: 1.35,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => {
        setLeaving(true);
        onReveal();
      },
    });
    return () => {
      c.stop();
      document.body.style.overflow = prev;
    };
  }, [onReveal]);

  return (
    <motion.div
      className="dark fixed inset-0 z-[200] flex flex-col justify-between bg-background p-6 text-foreground md:p-10"
      initial={{ y: 0 }}
      animate={leaving ? { y: "-102%" } : { y: 0 }}
      transition={{ duration: 0.9, ease: EASE }}
      style={{ borderBottomLeftRadius: "50% 7vh", borderBottomRightRadius: "50% 7vh" }}
      onAnimationComplete={() => {
        if (leaving) onDone();
      }}
      aria-hidden
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        <span>Btechverse</span>
        <span>Notes · PYQs · Mentors</span>
      </div>

      <div className="flex flex-col items-start gap-6">
        <motion.img
          src={logoImage}
          alt=""
          className="h-14 w-auto rounded-xl"
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
        <p className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl md:text-8xl">
          <span className="block overflow-hidden">
            <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: EASE }}>
              Study smarter.
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block font-serif font-normal italic text-accent"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
            >
              Not harder.
            </motion.span>
          </span>
        </p>
      </div>

      <div>
        <div className="mb-4 h-px w-full bg-border">
          <div className="h-px bg-accent" style={{ width: `${n}%` }} />
        </div>
        <div className="flex items-end justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Loading</span>
          <span className="font-display text-6xl font-semibold tabular-nums leading-none tracking-tight md:text-8xl">
            {String(n).padStart(2, "0")}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
