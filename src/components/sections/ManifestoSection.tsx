import { Reveal, ScrollWords } from "@/components/motion/primitives";

export function ManifestoSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-40">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-primary/15 blur-[110px]" aria-hidden />
      <div className="container">
        <Reveal>
          <span className="eyebrow">Our promise</span>
        </Reveal>
        <ScrollWords
          className="mt-8 max-w-5xl font-display text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[4rem]"
          text="Everything a B.Tech semester throws at you. Notes, papers, mentors and an AI that explains like a senior. In one calm place. Free, always."
        />
      </div>
    </section>
  );
}
