import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { publicSubjects } from "@/lib/public-subjects";
import { CONTACT_EMAIL } from "@/lib/contact";
import { analyticsAvailable, setConsent } from "@/lib/analytics";

const links = {
  Resources: [
    { label: "Study notes", href: "/#branches" },
    { label: "Previous papers", href: "/#branches" },
    { label: "Presentations", href: "/#branches" },
    { label: "Interview prep", href: "/interview-prep" },
    ...(publicSubjects.length ? [{ label: "All subjects", href: "/notes" }] : []),
  ],
  Practice: [
    { label: "DSA Sheet", href: "/dsa-sheet" },
    { label: "Daily Challenge", href: "/daily" },
    { label: "Readiness score", href: "/readiness" },
    { label: "Resume analyzer", href: "/resume" },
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
  return (
    <footer id="footer" className="dark w-full overflow-hidden bg-background text-foreground">
      {/* Link columns */}
      <div>
        <div className="container pb-8 pt-20">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
            <div className="col-span-2 md:col-span-1">
              <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Btechverse home">
                <Logo className="h-8 w-8" />
                <span className="font-display text-lg font-semibold tracking-tight">
                  Btech<span className="text-primary">verse</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Notes, DSA sheets, interview preparation and mentors, all in one place for B.Tech students.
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

        <div className="container flex items-end justify-between gap-6">
          <p aria-hidden className="select-none font-display text-[17vw] font-semibold leading-[0.8] tracking-[-0.065em] text-primary 2xl:text-[15rem]">
            Btechverse
          </p>
          <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mb-2 hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground md:flex">
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
