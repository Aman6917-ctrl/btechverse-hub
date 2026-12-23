import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { LoginRequiredModal } from "@/components/LoginRequiredModal";
import counts from "@/data/branch-counts.json";
import { Reveal } from "@/components/motion/primitives";

const fileCounts: Record<string, number> = counts;
const countLabel = (code: string) => (fileCounts[code] ? `${fileCounts[code]} files` : "Coming soon");

const branches = [
  { name: "Computer Science", code: "CSE" },
  { name: "AI & Machine Learning", code: "AI/ML" },
  { name: "Data Science", code: "DS" },
  { name: "Cyber Security", code: "CS" },
  { name: "Electronics & Comm.", code: "ECE" },
  { name: "Electrical Engg.", code: "EE" },
  { name: "Mechanical Engg.", code: "ME" },
  { name: "Civil Engineering", code: "CE" },
];

export function BranchesSection() {
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [redirectTo, setRedirectTo] = useState("/");
  const [hovered, setHovered] = useState<(typeof branches)[number] | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 420, damping: 36, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 420, damping: 36, mass: 0.4 });
  const jumpTo = (x: number, y: number) => {
    mx.set(x);
    my.set(y);
    sx.jump(x);
    sy.jump(y);
  };

  const handleBranchClick = (e: React.MouseEvent, code: string) => {
    if (!user) {
      e.preventDefault();
      setRedirectTo(`/branch/${encodeURIComponent(code)}`);
      setShowLoginModal(true);
    }
  };

  return (
    <section id="branches" className="dark relative mx-2 rounded-[2rem] bg-background py-24 text-foreground md:mx-4 md:rounded-[3.5rem] md:py-32">
      <div className="container">
        <Reveal className="section-header">
          <span className="eyebrow">Branches</span>
          <h2 className="section-title mt-4">
            Choose your <span className="font-serif font-normal italic">branch.</span>
          </h2>
          <p className="section-lead">Notes, PYQs and slides sorted by branch, so you find them in two clicks.</p>
        </Reveal>

        <div className="grid border-t border-foreground/20 lg:grid-cols-2 lg:gap-x-14">
          {branches.map((branch, index) => (
            <Reveal key={branch.code} delay={(index % 2) * 0.05} y={16}>
              <Link
                to={`/branch/${encodeURIComponent(branch.code)}`}
                onClick={(e) => handleBranchClick(e, branch.code)}
                onPointerEnter={(e) => {
                  jumpTo(e.clientX, e.clientY);
                  setHovered(branch);
                }}
                onPointerLeave={() => setHovered(null)}
                onPointerMove={(e) => {
                  mx.set(e.clientX);
                  my.set(e.clientY);
                }}
                className="group relative block overflow-hidden border-b border-foreground/20"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-primary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                />
                <div className="relative flex items-center gap-4 px-2 py-5 transition-[padding,color] duration-500 group-hover:px-5 group-hover:text-primary-foreground md:gap-6 md:py-6">
                  <span className="w-7 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary-foreground/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 font-display text-xl font-medium tracking-tight md:text-2xl">{branch.name}</span>
                  <span className="hidden font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary-foreground/70 xl:inline">
                    {countLabel(branch.code)}
                  </span>
                  <span className="rounded-full border border-current/30 px-2.5 py-0.5 font-mono text-[11px] font-medium">{branch.code}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            key="branch-peek"
            style={{ x: sx, y: sy }}
            className="pointer-events-none fixed left-0 top-0 z-[60] hidden [@media(pointer:fine)]:block"
            aria-hidden
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18 }}
              className="ml-6 mt-6 flex items-center gap-2 rounded-full bg-foreground px-3.5 py-2 text-background shadow-xl"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">{hovered.code}</span>
              <span className="h-3 w-px bg-background/30" />
              <span className="text-xs font-medium">{countLabel(hovered.code)}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <LoginRequiredModal open={showLoginModal} onOpenChange={setShowLoginModal} redirect={redirectTo} />
    </section>
  );
}
