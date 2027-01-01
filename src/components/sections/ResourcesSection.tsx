import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, FileClock, Presentation, Briefcase, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { LoginRequiredModal } from "@/components/LoginRequiredModal";
import { CountUp, Reveal, SpotlightCard } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

const tones = ["dark border-transparent bg-background", "", "border-transparent bg-accent", ""];
const spans = ["md:col-span-4", "md:col-span-2", "md:col-span-2", "md:col-span-4"];

const resources = [
  {
    icon: FileText,
    title: "Study notes",
    description: "Handwritten and typed notes from toppers, organised by branch, semester and subject.",
    n: 2500, suffix: "+",
    tag: "Most popular",
    link: "/#branches",
  },
  {
    icon: FileClock,
    title: "Previous year papers",
    description: "PYQs with solutions so you know the exam pattern before you walk in.",
    n: 1200, suffix: "+",
    tag: "Exam ready",
    link: "/#branches",
  },
  {
    icon: Presentation,
    title: "Presentations",
    description: "Ready-made PPTs for seminars and mini-projects. Edit, add your name, submit.",
    n: 800, suffix: "+",
    tag: "Quick submit",
    link: "/#branches",
  },
  {
    icon: Briefcase,
    title: "Interview prep",
    description: "Company-wise HR, DSA and SQL questions with AI feedback on your answers.",
    n: 50, suffix: "+ companies",
    tag: "Placement ready",
    link: "/interview-prep",
  },
];

export function ResourcesSection() {
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginRedirect, setLoginRedirect] = useState("/#resources");

  return (
    <section id="resources" className="border-t border-border bg-muted/40 py-20 md:py-24">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
        >
          <span className="eyebrow">Free downloads</span>
          <h2 className="section-title mt-4">Everything you need, <span className="font-serif font-normal italic">all in one place.</span></h2>
          <p className="section-lead">Sign in once for notes, PYQs, presentations, and interview prep.</p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-6">
          {resources.map((resource, index) => (
            <Reveal key={resource.title} delay={(index % 2) * 0.08} className={cn("h-full", spans[index])}>
              <SpotlightCard
                as="a"
                href={resource.link}
                onClick={(e: React.MouseEvent) => {
                  if (!user) {
                    e.preventDefault();
                    setLoginRedirect(resource.link);
                    setShowLoginModal(true);
                  }
                }}
                className={cn("h-full min-h-[17rem] p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 md:p-8", tones[index])}
              >
                <resource.icon
                  aria-hidden
                  strokeWidth={1}
                  className="pointer-events-none absolute -bottom-14 -right-12 h-48 w-48 opacity-[0.06] transition-transform duration-700 ease-out group-hover/spot:-rotate-6 group-hover/spot:scale-110"
                />
                <div className="mb-8 flex items-start justify-between">
                  <span className="icon-tile h-11 w-11 transition-all duration-300 group-hover/spot:scale-110 group-hover/spot:bg-primary group-hover/spot:text-primary-foreground">
                    <resource.icon className="h-5 w-5" />
                  </span>
                  <span className="chip">{resource.tag}</span>
                </div>

                <h3 className="mb-2 text-xl font-semibold text-foreground md:text-2xl">{resource.title}</h3>
                <p className="mb-8 max-w-md text-[15px] leading-relaxed text-muted-foreground">{resource.description}</p>

                <div className="mt-auto flex items-end justify-between border-t border-border pt-5">
                  <span className="font-display text-3xl font-semibold tracking-tight text-foreground">
                    <CountUp to={resource.n} suffix={resource.suffix} />
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all duration-300 group-hover/spot:rotate-45 group-hover/spot:border-primary group-hover/spot:bg-primary group-hover/spot:text-primary-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center gap-3 text-center"
        >
          {user ? (
            <Button size="lg" asChild>
              <a href="/#branches">
                Explore all resources
                <ArrowRight />
              </a>
            </Button>
          ) : (
            <Button size="lg" onClick={() => setShowLoginModal(true)}>
              Explore all resources
              <ArrowRight />
            </Button>
          )}
          <p className="text-sm text-muted-foreground">Sign in to browse and download.</p>
        </motion.div>
      </div>

      <LoginRequiredModal open={showLoginModal} onOpenChange={setShowLoginModal} redirect={loginRedirect} />
    </section>
  );
}
