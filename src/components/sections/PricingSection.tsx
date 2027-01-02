import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LoginRequiredModal } from "@/components/LoginRequiredModal";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api-fetch";
import { getApiBase } from "@/lib/api-base";
import { buyPlan } from "@/lib/checkout";
import { PLANS_CHANGED } from "@/lib/use-plan-access";
import { MENTOR_FREE, PREMIUM_SHEET_FREE } from "@/lib/prep-access";
import { cn } from "@/lib/utils";

/** A feature with `soon` is not built yet, and is shown as such so nobody pays expecting it today. */
type Feature = { text: string; soon?: boolean };
const have = (text: string): Feature => ({ text });
const soon = (text: string): Feature => ({ text, soon: true });
const MENTOR_FEATURE = have("Voice AI Mentor in the code editor, 1 hour a day");

/** Until the server has payments switched on, buttons only record interest. Ids match the server. */
const PLANS = [
  {
    id: null,
    step: "01 / Get started",
    name: "Free",
    price: "₹0",
    note: "For everyone",
    tagline: "Learn the fundamentals. Explore your potential.",
    features: [
      have("Free DSA Sheet"),
      have("Selected DSA and Core CS resources"),
      have("Basic coding practice"),
      soon("Selected aptitude questions"),
      have("Limited interview preparation: 3 questions per round"),
      have("Basic AI Study Buddy"),
      have("Community and Study Rooms"),
      have("Daily Challenge with streaks"),
      ...(MENTOR_FREE ? [MENTOR_FEATURE] : []),
    ],
    bestFor: "Beginners and students exploring placement preparation.",
  },
  {
    id: "plus",
    step: "02 / Prepare better",
    name: "Plus",
    price: "₹299",
    note: "Valid 30 days",
    tagline: "Everything you need for structured placement preparation.",
    features: [
      have("Everything in Free"),
      have("Company-wise interview preparation"),
      have("Complete interview question bank, with AI HR feedback"),
      have("Placement Readiness Score"),
      have("Company Preparation Mode"),
      have("Premium pattern-wise DSA Sheet"),
      ...(MENTOR_FREE ? [] : [MENTOR_FEATURE]),
      soon("Complete aptitude resources and mock tests"),
      soon("Resume preparation resources"),
      soon("Extended AI Study Buddy"),
    ],
    bestFor: "Students actively preparing for campus placements.",
    highlight: true,
  },
  {
    id: "pro",
    step: "03 / Get placement ready",
    name: "Pro",
    price: "₹699",
    note: "Valid 45 days",
    tagline: "Prepare smarter with advanced tools and personalized guidance.",
    features: [
      have("Everything in Plus"),
      have("Priority mentorship: one 1:1 session with a mentor"),
      soon("Advanced AI Study Buddy"),
      soon("Advanced coding practice"),
      have("Personalized Placement Planner"),
      have("AI Resume Analyzer"),
      soon("Full-length mock tests"),
      soon("Advanced preparation analytics"),
    ],
    bestFor: "Students targeting competitive companies and wanting guided preparation.",
  },
] as const;

const LOOKS = {
  Free: { card: "lux lg:mt-6", variant: "outline", button: "" },
  Plus: { card: "lux ring-2 ring-primary", variant: "default", button: "" },
  Pro: { card: "lux lg:mt-6", variant: "default", button: "" },
} as const;

/** What each plan opens today. `true` is included, a string is a limit, `false` is not included. */
const COMPARE: [string, boolean | string, boolean | string, boolean | string][] = [
  ["Notes, PPTs and previous year papers", true, true, true],
  ["Free DSA Sheet", true, true, true],
  ["Premium pattern-wise DSA Sheet and certificate", PREMIUM_SHEET_FREE, true, true],
  ["AI Study Buddy and Study Rooms", true, true, true],
  ["Daily Challenge with streaks", true, true, true],
  ["Voice AI Mentor in the code editor", MENTOR_FREE ? "1 hour a day" : false, "1 hour a day", "1 hour a day"],
  ["Interview questions", "3 per round", "All", "All"],
  ["AI feedback on HR answers", false, true, true],
  ["Placement Readiness Score", false, true, true],
  ["Company Preparation Mode", false, true, true],
  ["Placement Planner", false, false, true],
  ["AI Resume Analyzer", false, false, true],
  ["1:1 mentor session", false, false, "1 session"],
];

function PlanTable() {
  return (
    <div className="mx-auto mt-16 max-w-4xl">
      <h3 className="font-serif text-3xl italic text-foreground">Compare side by side</h3>
      <div className="mt-5 overflow-x-auto rounded-3xl border border-border bg-card">
        <table className="w-full min-w-[34rem] text-sm">
          <thead>
            <tr className="border-b border-border text-left">
              <th scope="col" className="p-4 text-xs font-semibold text-muted-foreground">Feature</th>
              {["Free", "Plus", "Pro"].map((name) => (
                <th key={name} scope="col" className={cn("w-28 p-4 text-center font-display text-base font-semibold text-foreground", name === "Plus" && "bg-primary/10")}>{name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE.map(([feature, ...values]) => (
              <tr key={feature} className="border-b border-border last:border-b-0">
                <th scope="row" className="p-4 text-left font-medium text-foreground">{feature}</th>
                {values.map((value, i) => (
                  <td key={i} className={cn("p-4 text-center text-foreground", i === 1 && "bg-primary/10")}>
                    {value === true ? (
                      <><Check className="mx-auto h-4 w-4 text-primary" /><span className="sr-only">Included</span></>
                    ) : value === false ? (
                      <><span aria-hidden className="text-muted-foreground">–</span><span className="sr-only">Not included</span></>
                    ) : (
                      <span className="text-xs">{value}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function PricingSection() {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [sending, setSending] = useState<string | null>(null);
  const [sent, setSent] = useState<string[]>([]);
  const [showLogin, setShowLogin] = useState(false);

  const [payments, setPayments] = useState({ enabled: false, testMode: false });

  useEffect(() => {
    fetch(`${getApiBase()}/api/payments/config`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setPayments({ enabled: !!data.enabled, testMode: !!data.testMode }))
      .catch(() => {
        /* stay in "interest" mode */
      });
  }, []);

  // Plans already paid for, so a student sees them and does not pay twice.
  const [owned, setOwned] = useState<Record<string, string>>({});
  const [plansVersion, setPlansVersion] = useState(0);

  useEffect(() => {
    // A booked session uses up its plan, so the button must offer it again.
    const reload = () => {
      setSent([]);
      setPlansVersion((v) => v + 1);
    };
    window.addEventListener(PLANS_CHANGED, reload);
    return () => window.removeEventListener(PLANS_CHANGED, reload);
  }, []);

  useEffect(() => {
    setOwned({});
    if (!user) return;
    let cancelled = false;
    apiFetch("/api/payments/mine")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.plans) return;
        // A plan whose session is booked can be bought again.
        const unused = data.plans.filter((p: { sessionAvailable?: boolean }) => p.sessionAvailable !== false);
        setOwned(Object.fromEntries(unused.map((p: { plan: string; validTill: string }) => [p.plan, p.validTill])));
      })
      .catch(() => {
        /* buttons stay as they are */
      });
    return () => {
      cancelled = true;
    };
  }, [user, plansVersion]);

  const buy = async (plan: string, name: string) => {
    if (!user) return setShowLogin(true);
    setSending(plan);
    try {
      const result = await buyPlan(plan, name, user.email ?? undefined);
      if (result === "paid") {
        window.dispatchEvent(new Event(PLANS_CHANGED));
        setSent((list) => [...list, plan]);
        toast({
          title: "Payment received",
          description: plan === "pro" ? "Interview prep is unlocked. We will email you to schedule your session." : "Interview prep is unlocked.",
        });
        navigate("/my-plan?welcome=1");
      } else if (result === "pending") {
        toast({
          title: "Payment is being confirmed",
          description: "If money was deducted, do not pay again. We will email you.",
        });
      }
    } catch (err) {
      toast({
        title: "Could not start the payment",
        description: err instanceof Error ? err.message : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setSending(null);
    }
  };

  const register = async (plan: string) => {
    if (!user) return setShowLogin(true);
    setSending(plan);
    try {
      const res = await apiFetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Please try again later.");
      setSent((list) => [...list, plan]);
      toast({ title: "Noted, thank you", description: "We will email you when this plan opens." });
    } catch (err) {
      toast({
        title: "Could not save your interest",
        description: err instanceof Error ? err.message : "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setSending(null);
    }
  };

  return (
    <section id="pricing" className="border-t border-border py-20 md:py-24">
      <div className="container">
        <div className="section-header mx-auto text-center [&_.section-lead]:mx-auto">
          <h2 className="section-title">
            Studying is free. Interview prep is paid.
          </h2>
          <p className="section-lead">
            {payments.enabled
              ? "One-time payment. No subscription. Features marked coming soon are not available yet."
              : "Paid mentorship plans are not on sale yet. Tell us which one you would use. Prices may change."}
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const validTill = plan.id ? owned[plan.id] : undefined;
            const done = !!plan.id && (sent.includes(plan.id) || !!validTill);
            const features: readonly Feature[] = plan.features;
            const later = features.filter((f) => f.soon);
            const look = LOOKS[plan.name];
            return (
              <article key={plan.name} className={cn("relative flex flex-col rounded-[1.75rem] p-7 md:p-8", look.card)}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-muted-foreground">{plan.step}</p>
                  {"highlight" in plan && (
                    <span className="-rotate-6 rounded-[3px] border-[3px] border-double border-[hsl(356_70%_56%)] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[hsl(356_70%_50%)]">Recommended</span>
                  )}
                </div>
                <h3 className="mt-6 font-serif text-5xl font-normal italic text-foreground">{plan.name}</h3>
                <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-muted-foreground">{plan.tagline}</p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-6xl font-semibold tracking-tight text-foreground">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">{plan.note.replace("Valid ", "/ ")}</span>
                </p>

                <div className="mt-6">
                  {plan.id ? (
                    <Button
                      size="lg"
                      className={cn("w-full rounded-full", look.button)}
                      variant={look.variant}
                      disabled={done || sending !== null}
                      onClick={() => (payments.enabled ? buy(plan.id, plan.name) : register(plan.id))}
                    >
                      {sending === plan.id && <Loader2 className="animate-spin" />}
                      {validTill
                        ? `Active till ${new Date(validTill).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`
                        : payments.enabled
                        ? done ? "Paid" : `Get ${plan.name}`
                        : done ? "Interest saved" : "I'm interested"}
                    </Button>
                  ) : (
                    <Button size="lg" variant="outline" className="w-full rounded-full" asChild>
                      <a href="#services">Start free</a>
                    </Button>
                  )}
                </div>

                <ul className="mt-7 divide-y divide-border border-t border-border text-sm text-foreground">
                  {features.filter((f) => !f.soon).map((feature) => (
                    <li key={feature.text} className="flex gap-3 py-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {feature.text}
                    </li>
                  ))}
                </ul>
                {later.length > 0 && (
                  <div className="mt-4 rounded-2xl border border-dashed border-foreground/25 p-4">
                    <p className="text-xs font-semibold text-muted-foreground">Coming soon, not included yet</p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{later.map((f) => f.text).join(" · ")}</p>
                  </div>
                )}
                <p className="mt-5 text-xs text-muted-foreground">Best for: {plan.bestFor}</p>
              </article>
            );
          })}
        </div>
        <PlanTable />

        <p className="mt-6 text-center text-xs text-muted-foreground">
          {!payments.enabled &&
            "Clicking \"I'm interested\" sends your account email to the Btechverse team. No payment is taken."}
          {payments.enabled && (payments.testMode ? "Test mode: no real money is taken. " : "Payments are handled by Razorpay. ")}
          {payments.enabled && <a href="/refund-policy" className="underline">Refund policy</a>}
        </p>

        <LoginRequiredModal open={showLogin} onOpenChange={setShowLogin} redirect="/#pricing" />
      </div>
    </section>
  );
}
