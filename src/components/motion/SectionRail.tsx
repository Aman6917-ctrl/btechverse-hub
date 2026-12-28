import { useEffect, useState } from "react";

const items = [
  { label: "Home", id: "" },
  { label: "Services", id: "services" },
  { label: "Resources", id: "resources" },
  { label: "Branches", id: "branches" },
  { label: "Mentors", id: "mentors" },
  { label: "Study Buddy", id: "ai-assistant" },
  { label: "About", id: "about" },
];

/** Fixed scroll-spy rail on the right edge (wide screens). */
export function SectionRail() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = items.filter((i) => i.id).map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      if (window.scrollY < 400) setActive("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (id: string) => {
    if (!id) window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 text-white mix-blend-difference 2xl:flex"
    >
      {items.map((it) => {
        const on = active === it.id;
        return (
          <button key={it.label} type="button" onClick={() => go(it.id)} className="group flex items-center gap-3" aria-label={it.label} aria-current={on ? "true" : undefined}>
            <span className="translate-x-2 text-xs font-semibold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              {it.label}
            </span>
            <span className={`h-px bg-white transition-all duration-500 ${on ? "w-9" : "w-3 opacity-60 group-hover:w-6"}`} />
          </button>
        );
      })}
    </nav>
  );
}
