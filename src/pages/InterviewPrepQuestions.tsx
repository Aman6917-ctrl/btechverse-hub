import { useParams, Link } from "react-router-dom";
import { useLayoutEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft, ArrowRight, Loader2, Search, Sparkles, MessageSquare } from "lucide-react";
import { INTERVIEW_COMPANIES } from "@/data/companies";
import { getCompanyDsaQuestions } from "@/data/companyDsaQuestions";
import { getSqlQuestionsList } from "@/data/sqlQuestions";
import { getHrQuestions, PLACEHOLDER_QUESTIONS } from "@/data/hrQuestions";
import { ProgressCard } from "@/components/practice/ProgressCard";
import { SolvedToggle } from "@/components/practice/SolvedToggle";
import { Input } from "@/components/ui/input";
import { questionKey, useProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";
import { apiFetch } from "@/lib/api-fetch";

const TYPE_LABELS: Record<string, string> = {
  hr: "HR Questions",
  dsa: "DSA Questions",
  sql: "SQL Questions",
};


function scrollToTop() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

// --- HR answer analysis (chat API) ---
type HRAnalysisResult = {
  overallScore: number;
  criteria: Record<string, number>;
  feedback: string[];
  improvedAnswer: string;
};

const HR_ANALYSIS_SYSTEM = `You are an expert HR interview coach. The user will send one specific HR interview question and the candidate's written answer. You must respond with a valid JSON object only (no markdown, no code block, no extra text) in this exact shape:
{"overallScore": <number 1-10>, "criteria": {"structure": <1-10>, "relevance": <1-10>, "star": <1-10>, "clarity": <1-10>}, "feedback": ["point1", "point2", ...], "improvedAnswer": "<full improved answer text>"}

Rules:
- overallScore: overall quality 1-10 for this specific question.
- criteria: structure (clear flow), relevance (did they actually answer THIS question—e.g. "Why Oracle?" needs reasons for Oracle, not just intro), star (STAR where applicable), clarity (language).
- relevance: Score LOW if the candidate did not address what was asked (e.g. only introduced themselves instead of answering "why this company").
- feedback: 3-5 short bullets. Must mention whether they answered the question or not. Be specific to this question and this answer.
- improvedAnswer: Must answer THE SAME question that was asked. Use the candidate's real details (college, experience, company names) and weave them into a proper answer to that question. Do not give a generic template—their specific facts must appear in the improved answer. 2-4 sentences, professional tone.`;

function buildHRAnalysisUserPrompt(question: string, answer: string): string {
  return `Interview question: "${question}"

Candidate's answer: "${answer}"

Analyze only for this question. Score relevance by whether they actually answered this question. In improvedAnswer, answer the same question using the candidate's real details (college, experience, etc.). Respond with the JSON object only.`;
}

function parseHRAnalysisResponse(content: string): HRAnalysisResult | null {
  const raw = content.trim();
  let jsonStr = raw;
  const codeMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeMatch) jsonStr = codeMatch[1].trim();
  try {
    const parsed = JSON.parse(jsonStr) as HRAnalysisResult;
    if (
      typeof parsed.overallScore === "number" &&
      parsed.criteria &&
      typeof parsed.criteria === "object" &&
      Array.isArray(parsed.feedback) &&
      typeof parsed.improvedAnswer === "string"
    ) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

const CRITERIA_CHART_CONFIG = {
  structure: { label: "Structure", color: "hsl(220 70% 50%)" },
  relevance: { label: "Relevance", color: "hsl(160 55% 45%)" },
  star: { label: "STAR", color: "hsl(280 60% 55%)" },
  clarity: { label: "Clarity", color: "hsl(35 90% 50%)" },
};

export default function InterviewPrepQuestions() {
  const { company, type } = useParams<{ company: string; type: string }>();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [loadingIndex, setLoadingIndex] = useState<number | null>(null);
  const [results, setResults] = useState<Record<number, HRAnalysisResult | { raw: string }>>({});

  const { solved, toggle } = useProgress();
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [status, setStatus] = useState<"all" | "todo" | "done">("all");

  useLayoutEffect(() => {
    scrollToTop();
  }, [company, type]);

  const companyName =
    INTERVIEW_COMPANIES.find((c) => c.id === company)?.name ?? company;
  const typeLabel = TYPE_LABELS[type ?? ""] ?? type;
  let questions: string[] = [];
  let dsaDifficulty: ("easy" | "medium" | "hard")[] = [];
  if (type === "hr") {
    questions = getHrQuestions(company);
  } else if (type === "dsa") {
    const dsaSet = getCompanyDsaQuestions(company);
    questions = [...dsaSet.easy, ...dsaSet.medium, ...dsaSet.hard];
    dsaDifficulty = [
      ...dsaSet.easy.map(() => "easy" as const),
      ...dsaSet.medium.map(() => "medium" as const),
      ...dsaSet.hard.map(() => "hard" as const),
    ];
  } else if (type === "sql") {
    questions = getSqlQuestionsList();
  } else if (type) {
    questions = PLACEHOLDER_QUESTIONS[type] ?? [];
  }

  const isHR = type === "hr";
  const isDSA = type === "dsa";
  const isSQL = type === "sql";

  const isDone = (i: number) => solved.has(questionKey(type ?? "", questions[i]));
  const all = questions.map((_, i) => i);
  const doneCount = all.filter(isDone).length;
  const groups = isDSA
    ? (["easy", "medium", "hard"] as const).map((name) => {
        const inLevel = all.filter((i) => dsaDifficulty[i] === name);
        return {
          label: name,
          done: inLevel.filter(isDone).length,
          total: inLevel.length,
          color: { easy: "text-green-700", medium: "text-amber-700", hard: "text-red-700" }[name],
        };
      })
    : [];
  // Indexes stay the originals: practice links and typed answers depend on them.
  const visible = all.filter(
    (i) =>
      questions[i].toLowerCase().includes(query.trim().toLowerCase()) &&
      (level === "all" || dsaDifficulty[i] === level) &&
      (status === "all" || (status === "done") === isDone(i)),
  );
  const nextUp = all.find((i) => !isDone(i));
  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-colors",
      active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground",
    );


  const analyzeAnswer = async (index: number, question: string, answer: string) => {
    const trimmed = answer.trim();
    if (!trimmed) return;
    setLoadingIndex(index);
    setResults((prev) => {
      const next = { ...prev };
      delete next[index];
      return next;
    });
    try {
      const res = await apiFetch(`/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "user", content: buildHRAnalysisUserPrompt(question, trimmed) },
          ],
          system: HR_ANALYSIS_SYSTEM,
          max_tokens: 1000,
          temperature: 0.4,
        }),
      });
      const data = await res.json().catch(() => ({}));
      const content = data.content ?? (data.error ? null : "");
      if (data.error || !content) {
        setResults((prev) => ({
          ...prev,
          [index]: { raw: data.error || "Could not get analysis. Try again." },
        }));
        return;
      }
      const parsed = parseHRAnalysisResponse(content);
      setResults((prev) => ({
        ...prev,
        [index]: parsed ?? { raw: content },
      }));
    } catch {
      setResults((prev) => ({
        ...prev,
        [index]: { raw: "Network error. Try again." },
      }));
    } finally {
      setLoadingIndex(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 pb-16 md:pt-24 md:pb-20 bg-secondary/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-40" />
        <div className="container relative">
          <Link
            to={`/interview-prep?company=${company}`}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Interview Prep
          </Link>

          <div className="mb-8">
            <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] mb-3 text-balance">
              {companyName} – {typeLabel}
            </h1>
            <p className="text-muted-foreground">
              {isHR
                ? "Practice your answers below. Type your answer, then get AI feedback with a score graph and an improved version."
                : isDSA
                  ? "Click a question to open the practice page with explanation and code editor."
                  : isSQL
                    ? "Click a question to practice SQL with schema, sample data, and run in the browser."
                    : `Practice these commonly asked questions for ${companyName} interviews.`}
            </p>
          </div>

          <div className="mb-6 space-y-4">
            <ProgressCard done={doneCount} total={questions.length} groups={groups} />

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions"
                  aria-label="Search questions"
                  className="bg-card pl-9"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {isDSA &&
                  (["all", "easy", "medium", "hard"] as const).map((value) => (
                    <button key={value} type="button" aria-pressed={level === value} className={chip(level === value)} onClick={() => setLevel(value)}>
                      {value === "all" ? "All levels" : value}
                    </button>
                  ))}
                {isDSA && <span className="mx-1 h-5 w-px bg-border" aria-hidden />}
                {(["all", "todo", "done"] as const).map((value) => (
                  <button key={value} type="button" aria-pressed={status === value} className={chip(status === value)} onClick={() => setStatus(value)}>
                    {value === "todo" ? "To do" : value === "done" ? "Solved" : "All"}
                  </button>
                ))}
              </div>
              {(isDSA || isSQL) && nextUp !== undefined && (
                <Button size="sm" asChild>
                  <Link to={`/interview-prep/${company}/${type}/practice/${nextUp}`}>
                    {doneCount ? "Continue" : "Start practising"} <ArrowRight />
                  </Link>
                </Button>
              )}
            </div>
          </div>

          <div
            className={cn(
              "grid grid-cols-1 gap-8 lg:gap-10",
              isHR && "lg:grid-cols-[1fr_300px]",
            )}
          >
          <ul className={cn("min-w-0", isHR ? "space-y-6" : "overflow-hidden rounded-2xl border border-border bg-card divide-y divide-border self-start")}>
            {visible.length === 0 && (
              <li className="p-8 text-center text-sm text-muted-foreground">No question matches these filters.</li>
            )}
            {visible.map((i) => {
              const q = questions[i];
              const done = isDone(i);
              return (
              <li
                key={i}
                className={cn(
                  isHR
                    ? "p-4 md:p-5 border border-border bg-card rounded-xl hover:border-primary/30 transition-colors"
                    : "transition-colors hover:bg-muted/50",
                )}
              >
                {isDSA || isSQL ? (
                  <div className="flex items-center gap-3 px-4 py-3.5 md:px-5">
                    <SolvedToggle done={done} label={q} onToggle={() => toggle(questionKey(type ?? "", q))} />
                    <Link
                      to={`/interview-prep/${company}/${type}/practice/${i}`}
                      className="group flex min-w-0 flex-1 items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span className="w-6 shrink-0 text-right font-mono text-xs text-muted-foreground">{i + 1}</span>
                      <span className={cn("min-w-0 flex-1 font-medium", done ? "text-muted-foreground line-through" : "text-foreground")}>{q}</span>
                      {dsaDifficulty[i] && (
                        <span
                          className={cn(
                            "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
                            dsaDifficulty[i] === "easy" && "bg-green-500/15 text-green-700 dark:text-green-400",
                            dsaDifficulty[i] === "medium" && "bg-amber-500/15 text-amber-700 dark:text-amber-400",
                            dsaDifficulty[i] === "hard" && "bg-red-500/15 text-red-700 dark:text-red-400",
                          )}
                        >
                          {dsaDifficulty[i]}
                        </span>
                      )}
                      <ArrowRight className="hidden h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary sm:block" />
                    </Link>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 mb-3">
                    <SolvedToggle done={done} label={q} onToggle={() => toggle(questionKey(type ?? "", q))} />
                    <span className="font-medium text-foreground">{q}</span>
                  </div>
                )}

                {isHR ? (
                  <>
                    <Textarea
                      placeholder="Type your answer here and click Analyze to get feedback..."
                      value={answers[i] ?? ""}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [i]: e.target.value }))
                      }
                      className="min-h-[120px] mb-3 resize-y"
                      disabled={loadingIndex === i}
                    />
                    <Button
                      variant="primary"
                      onClick={() => analyzeAnswer(i, q, answers[i] ?? "")}
                      disabled={loadingIndex === i || !(answers[i] ?? "").trim()}
                      className="gap-2"
                    >
                      {loadingIndex === i ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                      {loadingIndex === i ? "Analyzing…" : "Analyze with AI"}
                    </Button>

                    {results[i] && (
                      <div className="mt-6 pt-6 border-t border-border">
                        {"raw" in results[i] ? (
                          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                            {results[i].raw}
                          </p>
                        ) : (
                          <>
                            <p className="text-sm font-medium mb-2 flex items-center gap-2">
                              <MessageSquare className="h-4 w-4" />
                              Overall: {results[i].overallScore}/10
                            </p>
                            <div className="h-[200px] w-full mb-4">
                              <ChartContainer
                                config={CRITERIA_CHART_CONFIG}
                                className="h-full w-full"
                              >
                                <BarChart
                                  data={Object.entries(results[i].criteria).map(
                                    ([name, value]) => ({
                                      name,
                                      score: value,
                                      fill:
                                        CRITERIA_CHART_CONFIG[name as keyof typeof CRITERIA_CHART_CONFIG]?.color ??
                                        CRITERIA_CHART_CONFIG[name as keyof typeof CRITERIA_CHART_CONFIG]?.color ?? "hsl(220 70% 50%)",
                                    })
                                  )}
                                  margin={{ top: 8, right: 8, left: 8, bottom: 8 }}
                                >
                                  <CartesianGrid strokeDasharray="3 3" />
                                  <XAxis
                                    dataKey="name"
                                    tickFormatter={(v) =>
                                      CRITERIA_CHART_CONFIG[v as keyof typeof CRITERIA_CHART_CONFIG]?.label ?? v
                                    }
                                  />
                                  <YAxis domain={[0, 10]} />
                                  <ChartTooltip
                                    content={
                                      <ChartTooltipContent
                                        formatter={(v) => [v, "Score"]}
                                        labelFormatter={(_, payload) =>
                                          payload?.[0]?.payload?.name
                                            ? CRITERIA_CHART_CONFIG[payload[0].payload.name as keyof typeof CRITERIA_CHART_CONFIG]?.label ?? payload[0].payload.name
                                            : ""
                                        }
                                      />
                                    }
                                  />
                                  <Bar
                                    dataKey="score"
                                    fill="fill"
                                    radius={[4, 4, 0, 0]}
                                  />
                                </BarChart>
                              </ChartContainer>
                            </div>
                            <ul className="list-disc list-inside text-sm text-muted-foreground mb-4 space-y-1">
                              {results[i].feedback.map((f, j) => (
                                <li key={j}>{f}</li>
                              ))}
                            </ul>
                            <div className="rounded-lg bg-muted/50 p-3 text-sm">
                              <p className="font-medium text-foreground mb-1">
                                Improved answer
                              </p>
                              <p className="text-muted-foreground whitespace-pre-wrap">
                                {results[i].improvedAnswer}
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </>
                ) : null}
              </li>
              );
            })}
          </ul>

          {isHR && (
            <aside className="hidden lg:block lg:sticky lg:top-24 self-start space-y-4">
              <div className="p-5 rounded-2xl border border-border bg-card shadow-sm">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Tips for HR answers
                </h3>
                <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                  <li>Keep answers concise (1–2 min when spoken).</li>
                  <li>Use the <strong className="text-foreground">STAR</strong> method for situation-based questions.</li>
                  <li>Mention impact and what you learned, not just what you did.</li>
                  <li>Match your examples to the company and role.</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl border border-border bg-card shadow-sm">
                <h3 className="font-semibold text-foreground mb-3">What we score</h3>
                <ul className="text-sm text-muted-foreground space-y-1.5">
                  <li><span className="font-medium text-foreground">Structure</span> — clear flow, intro–body–conclusion</li>
                  <li><span className="font-medium text-foreground">Relevance</span> — answers the question asked</li>
                  <li><span className="font-medium text-foreground">STAR</span> — situation, task, action, result</li>
                  <li><span className="font-medium text-foreground">Clarity</span> — clear language, no filler</li>
                </ul>
              </div>
              <div className="p-5 rounded-xl border border-primary/20 bg-primary/5">
                <p className="text-xs font-medium text-foreground mb-1">STAR method</p>
                <p className="text-xs text-muted-foreground">
                  <strong>S</strong>ituation — context<br />
                  <strong>T</strong>ask — your responsibility<br />
                  <strong>A</strong>ction — what you did<br />
                  <strong>R</strong>esult — outcome & learnings
                </p>
              </div>
            </aside>
          )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
