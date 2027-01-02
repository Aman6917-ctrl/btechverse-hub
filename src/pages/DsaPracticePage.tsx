import { useParams, Link, useLocation } from "react-router-dom";
import { useLayoutEffect, Suspense, lazy } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { QuestionNav } from "@/components/practice/QuestionNav";
import { questionKey } from "@/lib/progress";
import { Footer } from "@/components/layout/Footer";
import { ArrowLeft } from "lucide-react";
import { INTERVIEW_COMPANIES } from "@/data/companies";
import { getCompanyDsaQuestions } from "@/data/companyDsaQuestions";
import { getQuestionDescription } from "@/data/dsaQuestionDescriptions";
import { PrepPaywall } from "@/components/practice/PrepPaywall";
import { usePlanAccess } from "@/lib/use-plan-access";
import { isFreeQuestion, PREMIUM_SHEET_FREE } from "@/lib/prep-access";
import { SHEET_PROBLEMS } from "@/data/dsaSheet";
import { PREMIUM_PROBLEMS } from "@/data/premiumSheet";
import { sampleInput } from "@/lib/sample-input";
import { cn } from "@/lib/utils";

const DsaCodeEditor = lazy(() =>
  import("@/components/DsaCodeEditor").then((m) => ({ default: m.DsaCodeEditor })),
);

function scrollToTop() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export default function DsaPracticePage() {
  const { company, questionIndex } = useParams<{ company: string; questionIndex: string }>();

  const { hasAccess, checking } = usePlanAccess();
  const premium = useLocation().pathname.startsWith("/dsa-sheet/premium");
  const sheet = premium ? PREMIUM_PROBLEMS : SHEET_PROBLEMS;

  useLayoutEffect(() => {
    scrollToTop();
  }, [company, questionIndex]);

  // Without a company in the address, this is the DSA sheet.
  const companyName = INTERVIEW_COMPANIES.find((c) => c.id === company)?.name ?? company;
  const base = company ? `/interview-prep/${company}/dsa` : premium ? "/dsa-sheet/premium" : "/dsa-sheet";
  const listName = company ? `${companyName} DSA Questions` : premium ? "Premium Sheet" : "DSA Sheet";
  const dsaSet = company ? getCompanyDsaQuestions(company) : null;
  const questions = dsaSet ? [...dsaSet.easy, ...dsaSet.medium, ...dsaSet.hard] : sheet.map((p) => p.name);
  const difficulties: ("easy" | "medium" | "hard")[] = dsaSet
    ? [...dsaSet.easy.map(() => "easy" as const), ...dsaSet.medium.map(() => "medium" as const), ...dsaSet.hard.map(() => "hard" as const)]
    : sheet.map((p) => p.level);

  const index = Math.max(0, parseInt(questionIndex ?? "0", 10) || 0);
  const safeIndex = Math.max(0, Math.min(index, questions.length - 1));
  const question = questions[safeIndex] ?? "";
  const difficulty = difficulties[safeIndex];
  const description = getQuestionDescription(question);
  const free = company ? isFreeQuestion(safeIndex) : !premium || PREMIUM_SHEET_FREE;
  const locked = !free && !hasAccess;

  const difficultyLabel =
    difficulty === "easy" ? "Easy" : difficulty === "medium" ? "Medium" : "Hard";
  const difficultyClass =
    difficulty === "easy"
      ? "bg-green-500/15 text-green-800 dark:text-green-400"
      : difficulty === "medium"
        ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
        : "bg-red-500/15 text-red-700 dark:text-red-400";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-20 pb-16 md:pt-24 md:pb-20 bg-secondary/30 relative overflow-clip min-h-[calc(100vh-8rem)]">
        <div className="absolute inset-0 bg-dots opacity-40" />
        <div className="container relative h-full">
          <Link
            to={base}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {listName}
          </Link>

          <QuestionNav base={base} index={safeIndex} total={questions.length} progressKey={questionKey("dsa", question)} locked={locked} />

          {locked ? (
            <PrepPaywall checking={checking} backTo={premium ? "/dsa-sheet" : base} premiumSheet={premium} />
          ) : (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
            {/* Left: Question + static description */}
            <section className="flex flex-col min-h-0">
              <div className="rounded-2xl border border-border bg-card p-5 md:p-6 shadow-sm flex flex-col gap-4">
                <div>
                  <span
                    className={cn(
                      "inline-block text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide mb-3",
                      difficultyClass,
                    )}
                  >
                    {difficultyLabel}
                  </span>
                  <h1 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-foreground leading-snug">
                    {question}
                  </h1>
                </div>

                <div className="border-t border-border pt-4 space-y-4">
                  {description ? (
                    <>
                      <div>
                        <h2 className="text-sm font-semibold text-foreground mb-1">Problem</h2>
                        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                          {description.problem}
                        </p>
                      </div>
                      <div>
                        <h2 className="text-sm font-semibold text-foreground mb-1">Constraints</h2>
                        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                          {description.constraints}
                        </p>
                      </div>
                      <div>
                        <h2 className="text-sm font-semibold text-foreground mb-1">Examples</h2>
                        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                          {description.examples}
                        </p>
                      </div>
                      <div>
                        <h2 className="text-sm font-semibold text-foreground mb-1">Approach</h2>
                        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                          {description.approach}
                        </p>
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Code your solution in the editor on the right. Use the problem title as reference.
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Right: Code editor — fill available height */}
            <section className="flex min-h-0 flex-col lg:sticky lg:top-20 lg:h-[max(42rem,calc(100vh-7rem))]">
              <Suspense
                fallback={
                  <div className="flex items-center justify-center flex-1 min-h-[400px] rounded-2xl border border-border bg-card text-muted-foreground text-sm">
                    Loading code editor…
                  </div>
                }
              >
                {/* Keyed so each question gets its own code and output. */}
                <DsaCodeEditor
                  key={question}
                  question={question}
                  sample={description && sampleInput(description.examples)}
                  problem={description && `${description.problem}\nConstraints: ${description.constraints}\nExamples: ${description.examples}`}
                  className="min-h-0 flex-1 border border-border shadow-sm" />
              </Suspense>
            </section>
          </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
