import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Check, Loader2, Lock } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { usePlanAccess } from "@/lib/use-plan-access";
import { cn } from "@/lib/utils";

const TOOLS = [
  { to: "/dsa-sheet", name: "DSA Sheet", plan: "Free" },
  { to: "/daily", name: "Daily", plan: "Free" },
  { to: "/readiness", name: "Readiness", plan: "Plus" },
  { to: "/company-prep", name: "Company", plan: "Plus" },
  { to: "/planner", name: "Planner", plan: "Pro" },
  { to: "/resume", name: "Resume", plan: "Pro" },
];

type Props = {
  eyebrow: string;
  title: string;
  /** Set in italic serif after the title. */
  accent: string;
  lead: string;
  plan?: "plus" | "pro";
  aside?: React.ReactNode;
  children: React.ReactNode;
};

/** Page frame for the preparation tools: a dark masthead, then the work, with the plan lock in one place. */
export function ToolPage({ eyebrow, title, accent, lead, plan, aside, children }: Props) {
  const { hasAccess, isPro, checking, member } = usePlanAccess();
  const locked = plan === "pro" ? !isPro : plan === "plus" ? !hasAccess : false;
  const tabs = useRef<HTMLUListElement>(null);
  const { pathname } = useLocation();

  // On a phone the tabs scroll sideways: bring the current one into view.
  useEffect(() => {
    const list = tabs.current;
    const current = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (list && current) list.scrollLeft = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar overDarkHeader />
      <header data-dark-hero className="dark relative overflow-hidden bg-background pb-24 pt-28 text-foreground md:pt-36">
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(hsl(var(--foreground))_1px,transparent_1px),linear-gradient(90deg,hsl(var(--foreground))_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <nav aria-label="Preparation tools" className="container relative mb-12 max-w-5xl">
          <ul ref={tabs} className="relative flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-full border border-border bg-card/70 p-1.5 md:w-fit">
            {TOOLS.map((tool) => (
              <li key={tool.to}>
                <NavLink to={tool.to} className={({ isActive }) => cn("flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", isActive && "bg-primary text-primary-foreground hover:text-primary-foreground")}>
                  {tool.name}
                  {member && (tool.plan === "Plus" || member.name === "Pro") && tool.plan !== "Free" ? (
                    <><Check aria-hidden className="h-3.5 w-3.5" /><span className="sr-only">Included in your plan</span></>
                  ) : (
                    <span className="text-xs font-semibold opacity-70">{tool.plan}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="container relative flex max-w-5xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold text-primary">{eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.05] md:text-6xl">
              {title} <span className="font-serif font-normal italic text-primary">{accent}</span>
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">{lead}</p>
          </div>
          {aside && !locked && <div className="shrink-0">{aside}</div>}
        </div>
      </header>

      <main className="relative pb-20">
        <div className="container -mt-12 max-w-5xl">
          {plan && checking ? (
            <p className="flex items-center gap-2 rounded-3xl border border-border bg-card p-8 text-sm text-muted-foreground shadow-md">
              <Loader2 className="h-4 w-4 animate-spin" /> Checking your plan…
            </p>
          ) : locked ? (
            <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-lg">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
                <Lock className="h-6 w-6 text-accent-foreground" />
              </span>
              <p className="mt-5 font-serif text-3xl italic text-foreground">Unlock it with {plan === "pro" ? "Pro" : "Plus or Pro"}</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">One-time payment. No subscription.</p>
              <Button size="lg" className="mt-6 rounded-full" asChild>
                <Link to="/#pricing">Compare plans</Link>
              </Button>
            </div>
          ) : (
            children
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
