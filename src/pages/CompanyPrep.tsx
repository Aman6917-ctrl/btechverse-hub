import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ToolPage } from "@/components/ToolPage";
import { Input } from "@/components/ui/input";
import { INTERVIEW_COMPANIES } from "@/data/companies";
import { getCompanyDsaQuestions } from "@/data/companyDsaQuestions";
import { cn } from "@/lib/utils";

const ROADMAP = [
  ["Week 1", "Arrays, strings, hashing. Percentages, ratios, time and work."],
  ["Week 2", "Stacks, queues, linked lists, trees. DBMS and SQL. Logical reasoning."],
  ["Week 3", "Graphs and dynamic programming. Operating systems, networks, OOPs. Verbal ability."],
  ["Week 4", "Mock rounds, HR answers, your projects and resume."],
];
const PROCESS = [
  ["Online assessment", "Aptitude and one to three coding questions."],
  ["Technical interviews", "DSA, your projects and Core CS subjects."],
  ["HR round", "Motivation, teamwork and joining details."],
];
const APTITUDE_TOPICS = ["Percentages", "Profit and loss", "Time and work", "Speed and distance", "Averages", "Probability", "Series", "Blood relations", "Coding and decoding", "Grammar and vocabulary"];

const heading = "font-serif text-3xl italic text-foreground";

export default function CompanyPrep() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const company = INTERVIEW_COMPANIES.find((c) => c.id === params.get("company")) ?? INTERVIEW_COMPANIES[0];
  const set = getCompanyDsaQuestions(company.id);
  const coding = (["easy", "medium", "hard"] as const).flatMap((level) => set[level].map((question) => ({ question, level })));
  const shown = INTERVIEW_COMPANIES.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <ToolPage plan="plus" eyebrow="Company Preparation Mode" title="Preparing for" accent={company.name} lead="Roadmap, rounds, aptitude, coding and interview material on one page.">
      <div className="grid items-start gap-6 lg:grid-cols-[15rem_1fr]">
        <aside className="rounded-3xl border border-border bg-card p-3 shadow-lg lg:sticky lg:top-24">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search company" aria-label="Search company" className="rounded-2xl" />
          <ul className="mt-2 max-h-52 overflow-y-auto lg:max-h-[60vh]">
            {shown.map((c) => (
              <li key={c.id}>
                <button type="button" aria-pressed={c.id === company.id} onClick={() => setParams({ company: c.id })}
                  className={cn("w-full rounded-xl px-3 py-2 text-left text-sm text-foreground hover:bg-muted", c.id === company.id && "bg-foreground font-semibold text-background hover:bg-foreground")}>
                  {c.name}
                </button>
              </li>
            ))}
            {!shown.length && <li className="px-3 py-2 text-sm text-muted-foreground">No match</li>}
          </ul>
        </aside>

        <div className="min-w-0 space-y-10">
          <section className="rounded-3xl border border-border bg-card p-7 shadow-lg">
            <h2 className={heading}>Four-week roadmap</h2>
            <ol className="mt-6 space-y-6 border-l-2 border-dashed border-foreground/20 pl-6">
              {ROADMAP.map(([week, detail], i) => (
                <li key={week} className="relative">
                  <span className="absolute -left-[2.3rem] flex h-7 w-7 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-accent-foreground ring-4 ring-card">{i + 1}</span>
                  <p className="font-display font-semibold text-foreground">{week}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className={heading}>Selection rounds</h2>
            <ol className="mt-4 grid gap-3 sm:grid-cols-3">
              {PROCESS.map(([name, detail], i) => (
                <li key={name} className="rounded-3xl border border-border bg-card p-5">
                  <p className="text-xs font-semibold text-muted-foreground">Round {i + 1}</p>
                  <p className="mt-3 font-display font-semibold text-foreground">{name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs text-muted-foreground">This is the usual pattern, not {company.name}'s confirmed process. Check the job notice.</p>
          </section>

          <section>
            <h2 className={heading}>Aptitude to revise</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {APTITUDE_TOPICS.map((topic) => <li key={topic} className="rounded-full border border-foreground/20 bg-card px-4 py-2 text-sm text-foreground">{topic}</li>)}
            </ul>
          </section>

          <section>
            <h2 className={heading}>Coding questions</h2>
            <ul className="mt-4 overflow-hidden rounded-3xl border border-border bg-card">
              {coding.map(({ question, level }, i) => (
                <li key={question} className="border-b border-border last:border-b-0">
                  <Link className="group flex items-center gap-4 px-5 py-3.5 hover:bg-muted" to={`/interview-prep/${company.id}/dsa/practice/${i}`}>
                    <span className="w-6 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1 text-sm font-medium text-foreground">{question}</span>
                    <span className={cn("rounded-full px-2.5 py-0.5 text-xs capitalize", level === "easy" ? "bg-accent/50 text-foreground" : level === "medium" ? "bg-amber-500/15 text-amber-800" : "bg-red-500/15 text-red-700")}>{level}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="grid gap-3 sm:grid-cols-3">
            {[["HR questions", `/interview-prep/${company.id}/hr`], ["SQL questions", `/interview-prep/${company.id}/sql`], ["Talk to a mentor", "/mentors"]].map(([name, to]) => (
              <Link key={name} to={to} className="dark group flex items-end justify-between rounded-3xl bg-background p-5 pt-12 text-foreground transition-transform hover:-translate-y-1">
                <span className="font-display font-semibold">{name}</span>
                <ArrowUpRight className="h-5 w-5 text-primary" />
              </Link>
            ))}
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
