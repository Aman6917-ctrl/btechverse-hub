import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { EASE } from "@/components/motion/primitives";
import { Logo } from "@/components/Logo";
import { publicSubjects } from "@/lib/public-subjects";
import { CONTACT_EMAIL } from "@/lib/contact";
import { analyticsAvailable, setConsent } from "@/lib/analytics";

const links = {
  Resources: [
    { label: "Study notes", href: "/#resources" },
    { label: "Previous papers", href: "/#resources" },
    { label: "Presentations", href: "/#resources" },
    { label: "Interview prep", href: "/interview-prep" },
    ...(publicSubjects.length ? [{ label: "All subjects", href: "/notes" }] : []),
  ],
  Branches: [
    { label: "Computer Science", href: "/#branches" },
    { label: "AI & ML", href: "/#branches" },
    { label: "Electronics", href: "/#branches" },
    { label: "Mechanical", href: "/#branches" },
  ],
  Company: [
    { label: "About", href: "/#about" },
    { label: "Mentors", href: "/mentors" },
    { label: "Study rooms", href: "/study" },
    { label: "Contact", href: CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : "/#about" },
  ],
};

export function Footer() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const wordmarkIn = useInView(wordmarkRef, { once: true, margin: "0px 0px -8% 0px" });
  return (
    <footer id="footer" className="w-full">
      {/* Closing call to action */}
      <div className="container py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-14 text-center text-background md:px-16 md:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            aria-hidden
            style={{
              backgroundImage:
                "radial-gradient(ellipse 60% 80% at 50% 130%, hsl(var(--accent) / 0.35), transparent), radial-gradient(ellipse 40% 50% at 100% 0%, hsl(var(--primary) / 0.5), transparent)",
            }}
          />
          <div className="bg-grid bg-fade-mask pointer-events-none absolute inset-0 opacity-25" aria-hidden />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-[1.1] text-balance md:text-5xl">
              Let&apos;s get you <span className="font-serif font-normal italic text-accent">studying smarter.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base text-background/70">
              Free notes, real mentors and a study buddy that never sleeps. One login, and studying is free.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="xl" variant="lime" asChild>
                <Link to="/#resources">
                  Explore resources
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                size="xl"
                variant="ghost"
                className="text-background hover:bg-background/10 hover:text-background"
                asChild
              >
                <Link to="/mentors">Find a mentor</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Link columns */}
      <div className="border-t border-border bg-card">
        <div className="container py-14">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            <div className="col-span-2 md:col-span-1">
              <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Btechverse home">
                <Logo className="h-8 w-8" />
                <span className="font-display text-lg font-semibold tracking-tight">
                  Btech<span className="text-primary">verse</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Notes, PYQs, mentors and a study buddy, all in one place for B.Tech students.
              </p>
            </div>

            {Object.entries(links).map(([title, items]) => (
              <nav key={title} aria-label={title}>
                <p className="mb-4 text-sm font-semibold text-foreground">{title}</p>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row">
            <p>&copy; {new Date().getFullYear()} Btechverse. All rights reserved.</p>
            <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
              <Link to="/terms" className="hover:text-foreground">Terms</Link>
              <Link to="/refund-policy" className="hover:text-foreground">Refunds</Link>
              {analyticsAvailable && (
                <button type="button" onClick={() => setConsent(null)} className="hover:text-foreground">
                  Cookie settings
                </button>
              )}
            </nav>
            <p>Built by students, for students.</p>
          </div>
        </div>

        {/* Giant wordmark */}
        <div ref={wordmarkRef} className="overflow-hidden border-t border-border" aria-hidden>
          <div className="container select-none">
            <p className="flex justify-center whitespace-nowrap pt-8 pb-[1.5vw] font-display text-[17.5vw] font-semibold leading-[0.95] tracking-[-0.06em] text-foreground md:text-[16vw] lg:text-[15.4vw]">
              {"Btechverse".split("").map((ch, idx) => (
                <motion.span
                  key={idx}
                  initial={{ y: "70%", opacity: 0 }}
                  animate={wordmarkIn ? { y: 0, opacity: 1 } : undefined}
                  transition={{ duration: 1, delay: idx * 0.05, ease: EASE }}
                  className="inline-block transition-colors duration-300 hover:text-primary"
                >
                  {ch}
                </motion.span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
