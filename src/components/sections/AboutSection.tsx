import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Youtube, Linkedin, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { publicSubjects } from "@/lib/public-subjects";
import { useStudentCount } from "@/lib/student-count";
import { EASE } from "@/components/motion/primitives";

const resourceCount = publicSubjects.reduce((n, s) => n + s.notes.length + s.ppts.length + s.papers.length, 0);

const team = [
  {
    name: "Aman Verma",
    role: "Founder & Developer",
    image: "/team/aman-verma.png",
    imageClass: "object-[18%_12%]",
    college: "RCOEM",
    note: "Built this so you get notes without the struggle and real mentors to guide your future.",
  },
  {
    name: "Yash Chaudhari",
    role: "Cofounder & Developer",
    image: "/team/yash-chaudhari.jpg",
    imageClass: "origin-[50%_28%] scale-[1.6]",
    college: "",
    note: "Building Btechverse with Aman so students get notes, mentors and a place to study together.",
  },
  {
    name: "Sujal Pandey",
    role: "Developer",
    image: "/team/sujal-pandey.jpg",
    imageClass: "origin-[50%_35%] scale-[1.5]",
    college: "",
    note: "Developing Btechverse so it stays fast, simple and useful for every student.",
  },
];

const testimonials = [
  {
    quote: "Had I discovered this earlier, I would have cleared my third semester effortlessly. I now recommend it to every junior I meet.",
    author: "Rahul Sharma",
    college: "YCCE",
  },
  {
    quote: "Notes that don\u2019t look like ancient scriptures. Finally something I could actually read before exams.",
    author: "Kalash Khobragade",
    college: "IIT BHU",
  },
  {
    quote: "I had been putting off DBMS for three months. Study Buddy helped me master it in a single night.",
    author: "Ram Singh",
    college: "VJTI",
  },
];

const socials = [
  { href: "https://github.com/Aman6917-ctrl", label: "GitHub", icon: Github },
  { href: "https://www.youtube.com/@aman_verma6917", label: "YouTube", icon: Youtube },
  { href: "https://www.linkedin.com/in/aman-verma-cse", label: "LinkedIn", icon: Linkedin },
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function TestimonialDeck() {
  const n = testimonials.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((v) => (v + 1) % n), 6000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative h-[17rem] sm:h-[16rem]">
        {testimonials.map((t, idx) => {
          const off = (idx - i + n) % n;
          return (
            <motion.figure
              key={t.author}
              animate={{
                y: off * 18,
                scale: 1 - off * 0.05,
                opacity: off > 2 ? 0 : 1 - off * 0.3,
                zIndex: n - off,
                filter: off === 0 ? "blur(0px)" : "blur(1px)",
              }}
              transition={{ duration: 0.7, ease: EASE }}
              className="absolute inset-x-0 top-0 origin-top rounded-2xl border border-border bg-card p-6 shadow-md sm:p-8"
              aria-hidden={off !== 0}
            >
              <Quote className="mb-4 h-5 w-5 text-primary" />
              <blockquote className="text-xl font-medium leading-snug text-foreground text-pretty sm:text-2xl">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground">
                  {t.author[0]}
                </span>
                <span>
                  <span className="block text-sm font-medium text-foreground">{t.author}</span>
                  <span className="block text-xs text-muted-foreground">{t.college}</span>
                </span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-between">
        <div className="flex gap-1.5" role="tablist" aria-label="Testimonials">
          {testimonials.map((t, idx) => (
            <button
              key={t.author}
              type="button"
              role="tab"
              aria-selected={idx === i}
              aria-label={`Show testimonial from ${t.author}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${idx === i ? "w-8 bg-primary" : "w-3 bg-border hover:bg-muted-foreground/40"}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous" onClick={() => setI((v) => (v - 1 + n) % n)} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-foreground hover:text-background">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Next" onClick={() => setI((v) => (v + 1) % n)} className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-foreground hover:text-background">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  const studentCount = useStudentCount();

  const stats = [
    { value: `${studentCount.toLocaleString()}`, label: "Students helped" },
    { value: `${resourceCount}`, label: "Free resources" },
    { value: "15+", label: "Industry mentors" },
  ];

  return (
    <section id="about" className="border-t border-border bg-muted/40 py-20 md:py-24">
      <div className="container">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow">About</span>
            <h2 className="section-title mt-4">Why Btechverse <span className="font-serif font-normal italic">exists</span></h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground md:text-base">
              <p>
                I did my diploma in Mechanical, then joined RCOEM and switched to AIML. New branch, no circle, notes nowhere to be found, and a lot of confusion and backlogs. I didn&apos;t want the next batch to hit the same wall.
              </p>
              <p>
                So this: one place for notes, PYQs and a study buddy that actually explains. Plus real mentors, people from Amazon, Oracle and more, for 1:1 sessions. What I didn&apos;t have then, I&apos;m building now.
              </p>
              <p className="font-medium text-foreground">No funding, no big team. Just built with care because it was needed.</p>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-border py-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dd className="font-display text-2xl font-semibold tracking-tight text-foreground tabular-nums md:text-3xl">{s.value}</dd>
                  <dt className="mt-1 text-xs text-muted-foreground">{s.label}</dt>
                </div>
              ))}
            </dl>

            <p className="mb-4 mt-10 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">The team</p>
            <div className="space-y-3">
              {team.map((member) => (
                <div key={member.name} className="surface flex items-start gap-4 p-4 sm:p-5">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-primary/10 ring-1 ring-border">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`absolute inset-0 h-full w-full object-cover ${member.imageClass}`}
                        loading="lazy"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-base font-semibold text-primary">
                        {initials(member.name)}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">{member.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {member.role}
                      {member.college ? ` · ${member.college}` : ""}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex gap-2">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-xs transition-colors hover:border-foreground/20 hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Testimonials */}
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">What students are saying</p>
            <TestimonialDeck />

            <p className="mt-10 rounded-xl border border-dashed border-border px-5 py-4 text-sm text-muted-foreground">
              If this helps you clear even one paper, pass it on to your batch. That&apos;s all we ask.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
