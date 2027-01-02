import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Award, Building2, CalendarCheck, FileText, Gauge, ListChecks, Lock, MessagesSquare, Users } from "lucide-react";
import { ToolPage } from "@/components/ToolPage";
import { Button } from "@/components/ui/button";
import { PREMIUM_PROBLEMS } from "@/data/premiumSheet";
import { questionKey, useProgress } from "@/lib/progress";
import { usePlanAccess } from "@/lib/use-plan-access";

const PERKS = [
  { to: "/dsa-sheet/premium", icon: ListChecks, title: "Premium DSA Sheet", text: "Patterns level by level, from basic maths to advanced.", pro: false },
  { to: "/certificate", icon: Award, title: "Completion certificate", text: "Finish the Premium Sheet and download it.", pro: false },
  { to: "/interview-prep", icon: MessagesSquare, title: "All interview questions", text: "Every round for every company, with AI feedback on HR answers.", pro: false },
  { to: "/readiness", icon: Gauge, title: "Placement Readiness Score", text: "See where you stand and what to work on next.", pro: false },
  { to: "/company-prep", icon: Building2, title: "Company Preparation", text: "Prepare for the company you are targeting.", pro: false },
  { to: "/planner", icon: CalendarCheck, title: "Placement Planner", text: "A day by day plan up to your interview date.", pro: true },
  { to: "/resume", icon: FileText, title: "AI Resume Analyzer", text: "Find what is weak in your resume before a recruiter does.", pro: true },
];

export default function MyPlan() {
  const { member, checking } = usePlanAccess();
  const { solved } = useProgress();
  const [params] = useSearchParams();
  const done = PREMIUM_PROBLEMS.filter((p) => solved.has(questionKey("dsa", p.name))).length;
  const next = PREMIUM_PROBLEMS.find((p) => !solved.has(questionKey("dsa", p.name)));

  return (
    <ToolPage
      eyebrow="My Plan"
      title={member ? `You are on ${member.name}.` : "Your plan."}
      accent={member ? (params.has("welcome") ? "Welcome." : "Make it count.") : "Nothing active."}
      lead={member ? "Everything your plan opens is here. Start with one problem today." : "Study material stays free. A plan adds interview preparation."}
      aside={
        member && (
          <div className="rounded-3xl border border-border bg-card p-6">
            <p className="font-display text-4xl font-semibold tabular-nums">{member.daysLeft}</p>
            <p className="text-sm text-muted-foreground">
              {member.daysLeft === 1 ? "day" : "days"} left, till {new Date(member.validTill).toLocaleDateString("en-IN", { day: "numeric", month: "long" })}
            </p>
          </div>
        )
      }
    >
      {checking ? (
        <p className="rounded-3xl border border-border bg-card p-8 text-sm text-muted-foreground shadow-md">Checking your plan…</p>
      ) : !member ? (
        <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-lg">
          <p className="font-serif text-3xl italic text-foreground">No active plan</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">If you just paid, wait a minute and refresh. Do not pay twice.</p>
          <Button size="lg" className="mt-6 rounded-full" asChild>
            <Link to="/#pricing">Compare plans</Link>
          </Button>
        </div>
      ) : (
        <>
          {next && (
            <Link to={next.href} className="group flex items-center justify-between gap-4 rounded-3xl bg-accent p-6 text-accent-foreground shadow-lg">
              <span>
                <span className="block text-sm font-semibold">
                  Premium Sheet: {done} of {PREMIUM_PROBLEMS.length} solved
                </span>
                <span className="mt-1 block font-display text-2xl font-semibold">{done ? "Continue with" : "Start with"} {next.name}</span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          )}

          {member.sessionAvailable && (
            <Link to="/mentors" className="mt-3 flex items-center gap-4 rounded-3xl border border-primary bg-card p-6 shadow-sm">
              <Users aria-hidden className="h-6 w-6 shrink-0 text-primary" />
              <span className="flex-1">
                <span className="block font-semibold text-foreground">Your 1:1 mentor session is not booked yet</span>
                <span className="text-sm text-muted-foreground">Pick a mentor and send your request before your plan ends.</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
            </Link>
          )}

          <h2 className="mt-10 font-display text-2xl font-semibold text-foreground">What your plan opens</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {PERKS.map(({ to, icon: Icon, title, text, pro }) => {
              const locked = pro && member.name !== "Pro";
              return (
                <li key={to}>
                  <Link to={locked ? "/#pricing" : to} className="flex h-full gap-4 rounded-3xl border border-border bg-card p-5 shadow-sm transition-transform hover:-translate-y-0.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent">
                      {locked ? <Lock aria-hidden className="h-5 w-5 text-accent-foreground" /> : <Icon aria-hidden className="h-5 w-5 text-accent-foreground" />}
                    </span>
                    <span>
                      <span className="block font-semibold text-foreground">{title}</span>
                      <span className="text-sm text-muted-foreground">{locked ? "Included in Pro." : text}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </ToolPage>
  );
}
