import { useState, useLayoutEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MessageCircle, Code, Database, ArrowRight, ArrowLeft, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { COMPANY_DSA_QUESTIONS, getCompanyDsaQuestions } from "@/data/companyDsaQuestions";
import { usePlanAccess } from "@/lib/use-plan-access";
import { FREE_PER_ROUND } from "@/lib/prep-access";
import { getSqlQuestionsList } from "@/data/sqlQuestions";
import { getHrQuestions } from "@/data/hrQuestions";
import { questionKey, useProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";
import { INTERVIEW_COMPANIES, type CompanyId } from "@/data/companies";

const QUESTION_TYPES = [
  {
    id: "hr" as const,
    title: "Company-wise HR Questions",
    description: "Behavioral and HR round questions for this company.",
    icon: MessageCircle,
    slug: "hr",
  },
  {
    id: "dsa" as const,
    title: "Company-wise DSA Questions",
    description: "Data Structures & Algorithms problems, easy to hard, with a code editor.",
    icon: Code,
    slug: "dsa",
  },
  {
    id: "sql" as const,
    title: "Company-wise SQL Questions",
    description: "SQL and database questions for this company.",
    icon: Database,
    slug: "sql",
  },
] as const;

function scrollToTop() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

function questionsFor(company: string, type: "hr" | "dsa" | "sql"): string[] {
  if (type === "hr") return getHrQuestions(company);
  if (type === "sql") return getSqlQuestionsList();
  const set = getCompanyDsaQuestions(company);
  return [...set.easy, ...set.medium, ...set.hard];
}

const POPULAR: string[] = ["google", "amazon", "microsoft", "tcs", "infosys", "wipro", "accenture", "flipkart"];

const VALID_IDS = new Set(INTERVIEW_COMPANIES.map((c) => c.id));

export default function InterviewPrep() {
  const navigate = useNavigate();
  // The URL holds the chosen company, so Back and shared links work.
  const [searchParams, setSearchParams] = useSearchParams();
  const fromUrl = searchParams.get("company") || "";
  const company = VALID_IDS.has(fromUrl as CompanyId) ? (fromUrl as CompanyId) : "";
  const [search, setSearch] = useState("");
  const { solved } = useProgress();
  const { paidOnly, hasAccess } = usePlanAccess();
  const solvedOf = (prefix: string) => [...solved].filter((key) => key.startsWith(prefix)).length;
  const popular = POPULAR.flatMap((id) => INTERVIEW_COMPANIES.filter((c) => c.id === id));
  const matches = INTERVIEW_COMPANIES.filter((c) => c.name.toLowerCase().includes(search.trim().toLowerCase()));

  const choose = (id: string) => {
    setSearchParams(id ? { company: id } : {});
    scrollToTop();
  };

  useLayoutEffect(() => {
    scrollToTop();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 pb-16 md:pt-24 md:pb-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-40" />
        <div className="container relative">
          <Button
            variant="ghost"
            size="sm"
            className="mb-6 -ml-2 text-muted-foreground hover:text-foreground"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div className="mb-10 text-center">
            <span className="eyebrow">Interview Prep</span>
            <h1 className="mt-4 mb-3 font-display text-3xl font-semibold tracking-[-0.04em] text-balance md:text-5xl">
              Company-wise <span className="font-serif font-normal italic">questions.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-muted-foreground md:text-lg">
              Pick a company, practise its HR, DSA and SQL rounds, and track what you have solved.
            </p>
          </div>

          <dl className="mx-auto mb-6 grid max-w-3xl grid-cols-3 gap-3">
            {[
              ["DSA solved", solvedOf("dsa:")],
              ["SQL solved", solvedOf("sql:")],
              ["HR practised", solvedOf("hr:")],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-4 text-center">
                <dd className="font-display text-2xl font-semibold text-foreground md:text-3xl">{value}</dd>
                <dt className="text-xs text-muted-foreground">{label}</dt>
              </div>
            ))}
          </dl>

          {paidOnly && !hasAccess && (
            <div className="mx-auto mb-8 flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4">
              <p className="text-sm text-foreground">
                The first {FREE_PER_ROUND} questions of every round are free. A plan opens everything.
              </p>
              <Button size="sm" asChild>
                <Link to="/#pricing">See plans from ₹299</Link>
              </Button>
            </div>
          )}

          {company ? (
            <>
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold text-foreground">{INTERVIEW_COMPANIES.find((c) => c.id === company)?.name}</h2>
                <Button variant="outline" size="sm" onClick={() => choose("")}>
                  Change company
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {QUESTION_TYPES.map((type) => {
                  const list = questionsFor(company, type.id);
                  const done = list.filter((q) => solved.has(questionKey(type.id, q))).length;
                  return (
                    <div key={type.id}>
                      <Link to={`/interview-prep/${company}/${type.slug}`} className="group block h-full">
                        <div className="paper-card flex h-full flex-col p-6">
                          <div className="mb-4 w-fit rounded-lg border border-primary/20 bg-primary/10 p-3">
                            <type.icon className="h-6 w-6 text-primary" />
                          </div>
                          <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-primary">{type.title}</h3>
                          <p className="mb-5 flex-grow text-sm text-muted-foreground">
                            {type.id === "dsa" && !(company in COMPANY_DSA_QUESTIONS)
                              ? "Common interview problems (no list specific to this company yet), with a code editor."
                              : type.description}
                          </p>
                          {paidOnly && !hasAccess && (
                            <p className="mb-3 text-xs font-medium text-primary">{FREE_PER_ROUND} free · rest in the paid plan</p>
                          )}
                          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                            <div className="h-full rounded-full bg-primary" style={{ width: `${list.length ? (done / list.length) * 100 : 0}%` }} />
                          </div>
                          <div className="mt-3 flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">
                              {done}/{list.length} solved
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-primary">
                              {done ? "Continue" : "Start"}
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="relative mx-auto mb-6 max-w-xl">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={`Search ${INTERVIEW_COMPANIES.length} companies`}
                  aria-label="Search companies"
                  className="h-12 rounded-xl bg-card pl-11"
                />
              </div>
              {!search && (
                <div className="mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">Popular:</span>
                  {popular.map((c) => (
                    <button key={c.id} type="button" onClick={() => choose(c.id)} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary">
                      {c.name}
                    </button>
                  ))}
                </div>
              )}
              {matches.length === 0 ? (
                <p className="py-10 text-center text-muted-foreground">No company found.</p>
              ) : (
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {matches.map((c) => (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => choose(c.id)}
                        className="group flex w-full items-center gap-3 rounded-xl border border-border bg-card p-3 text-left transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span className="hidden h-9 w-9 shrink-0 sm:flex items-center justify-center rounded-lg bg-primary/10 font-display text-sm font-semibold text-primary">
                          {c.name.charAt(0)}
                        </span>
                        <span className="min-w-0 flex-1 break-words text-sm font-medium leading-tight text-foreground">{c.name}</span>
                        <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground opacity-0 sm:block transition-opacity group-hover:opacity-100" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
