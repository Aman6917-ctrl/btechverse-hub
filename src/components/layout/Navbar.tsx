import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, LogOut, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";
import { usePlanAccess } from "@/lib/use-plan-access";

const navLinks = [
  { name: "DSA Sheet", href: "/dsa-sheet" },
  { name: "By year", href: "/#services" },
  { name: "Resources", href: "/#branches" },
  { name: "Interview Prep", href: "/interview-prep" },
  { name: "Mentors", href: "/mentors" },
  { name: "Study Room", href: "/study" },
  { name: "Pricing", href: "/#pricing" },
  { name: "AI Assistant", href: "/#ai-assistant" },
  { name: "About", href: "/#about" },
];

const PAGE_LINKS = new Set(["/mentors", "/interview-prep", "/upload", "/study", "/daily", "/dsa-sheet"]);

/** `overDarkHeader`: the page starts with a dark header block marked `data-dark-hero`. */
export function Navbar({ overDarkHeader = false }: { overDarkHeader?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [onHero, setOnHero] = useState(false);
  const { user, signOut, loading, isAdmin } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { member } = usePlanAccess();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // Dark page headers: keep the bar on dark tokens until the header scrolls out from under it.
      const hero = overDarkHeader ? document.querySelector("[data-dark-hero]") : null;
      setOnHero(!!hero && hero.getBoundingClientRect().bottom > 72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, overDarkHeader]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const allLinks = [...navLinks, ...(isAdmin ? [{ name: "Upload", href: "/upload" }] : [])];

  const handleSignOut = async () => {
    await signOut();
    setIsOpen(false);
  };

  /** Page links reset scroll before navigating so the next page never opens mid-scroll. */
  const onPageLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    setIsOpen(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => navigate(href));
    });
  };

  const renderLink = (link: { name: string; href: string }, className: string, withPill = false) => {
    const isPage = PAGE_LINKS.has(link.href);
    const active = isPage && pathname.startsWith(link.href);
    const cls = cn(className, active && "text-foreground");
    const pill = withPill && hovered === link.name && (
      <motion.span
        layoutId="nav-pill"
        className="absolute inset-0 -z-10 rounded-full bg-muted"
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
      />
    );
    const hover = withPill ? { onMouseEnter: () => setHovered(link.name) } : {};
    if (isPage) {
      return (
        <Link key={link.name} to={link.href} className={cls} aria-current={active ? "page" : undefined} onClick={(e) => onPageLinkClick(e, link.href)} {...hover}>
          {pill}
          {link.name}
        </Link>
      );
    }
    return (
      <Link key={link.name} to={link.href} className={cls} onClick={() => setIsOpen(false)} {...hover}>
        {pill}
        {link.name}
      </Link>
    );
  };

  const desktopLink =
    "relative isolate rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground whitespace-nowrap";
  const mobileLink =
    "rounded-lg px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground";

  // On the home page the hero is dark ink, so the bar adopts the dark tokens until you scroll.
  const overHero = onHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200",
        overHero && "dark text-foreground",
        scrolled || isOpen
          ? "border-b border-border bg-background/90 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container flex h-16 items-center justify-between gap-4" aria-label="Primary">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Btechverse home">
          <Logo className="h-8 w-8" />
          <span className="font-display text-[1.125rem] font-semibold tracking-tight text-foreground">
            Btech<span className="text-primary">verse</span>
          </span>
        </Link>

        <div className="hidden items-center gap-0.5 xl:flex" onMouseLeave={() => setHovered(null)}>
          {allLinks.map((l) => renderLink(l, desktopLink, true))}
        </div>

        {member && (
          <Link to="/my-plan" aria-label={`My Plan: ${member.name}`} className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground xl:ml-0">
            <Crown aria-hidden className="h-3.5 w-3.5" />
            {member.name}
          </Link>
        )}

        <div className="hidden items-center gap-2 xl:flex">
          {!loading && user ? (
            <>
              <span
                className="flex h-9 items-center gap-2 rounded-full border border-border bg-card pl-1 pr-3 text-sm text-foreground shadow-xs"
                title={user.email ?? undefined}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold uppercase text-primary">
                  {(user.email ?? "?")[0]}
                </span>
                <span className="max-w-[110px] truncate">{user.email?.split("@")[0]}</span>
              </span>
              <Button size="sm" variant="ghost" onClick={handleSignOut}>
                <LogOut />
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button size="sm" variant="ghost" onClick={() => navigate("/auth")}>
                Sign in
              </Button>
              <Button size="sm" onClick={() => navigate("/auth")}>
                Get started
                <ArrowRight />
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted xl:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden xl:hidden"
          >
            <div className="container pb-5 pt-1">
              <div className="flex flex-col">{allLinks.map((l) => renderLink(l, mobileLink))}</div>
              <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                {!loading && user ? (
                  <>
                    <p className="truncate px-3 text-sm text-muted-foreground">{user.email}</p>
                    <Button variant="outline" className="w-full" onClick={handleSignOut}>
                      <LogOut />
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      className="w-full"
                      onClick={() => {
                        setIsOpen(false);
                        navigate("/auth");
                      }}
                    >
                      Get started
                      <ArrowRight />
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
