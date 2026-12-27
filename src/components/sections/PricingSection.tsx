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

/** Until the server has payments switched on, buttons only record interest. Ids match the server. */
const PLANS = [
  {
    id: null,
    name: "Free",
    price: "₹0",
    note: "For everyone",
    features: ["Notes, PPTs and previous year papers", "AI study assistant"],
  },
  {
    id: "starter",
    name: "Starter",
    price: "₹199",
    note: "Valid 30 days",
    features: ["Everything in Free", "One 30-minute 1:1 guidance session"],
  },
  {
    id: "interview",
    name: "Interview Ready",
    price: "₹599",
    note: "Valid 45 days",
    features: ["Everything in Free", "One resume review", "One 60-minute mock interview with feedback"],
    highlight: true,
  },
] as const;

export function PricingSection() {
  const { user } = useAuth();
  const { toast } = useToast();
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
        setOwned(Object.fromEntries(data.plans.map((p: { plan: string; validTill: string }) => [p.plan, p.validTill])));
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
        toast({ title: "Payment received", description: "We will email you to schedule your session." });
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
        <div className="section-header">
          <span className="eyebrow">{payments.enabled ? "Plans" : "Plans · Coming soon"}</span>
          <h2 className="section-title mt-4">
            Study for free. <span className="font-serif font-normal italic">Pay only for 1:1 help.</span>
          </h2>
          <p className="section-lead">
            {payments.enabled
              ? "One-time payment for 1:1 mentorship. No subscription."
              : "Paid mentorship plans are not on sale yet. Tell us which one you would use. Prices may change."}
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
          {PLANS.map((plan) => {
            const highlight = "highlight" in plan;
            const validTill = plan.id ? owned[plan.id] : undefined;
            const done = !!plan.id && (sent.includes(plan.id) || !!validTill);
            return (
              <div
                key={plan.name}
                className={`flex flex-col rounded-2xl border bg-card p-6 ${highlight ? "border-primary" : "border-border"}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{plan.name}</h3>
                  {highlight && (
                    <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-4 text-4xl font-semibold text-foreground">{plan.price}</p>
                <p className="mt-1 text-sm text-muted-foreground">{plan.note}</p>
                <ul className="mb-6 mt-6 flex-1 space-y-3 text-sm text-foreground">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {plan.id ? (
                  <Button
                    variant={highlight ? "default" : "outline"}
                    disabled={done || sending !== null}
                    onClick={() => (payments.enabled ? buy(plan.id, plan.name) : register(plan.id))}
                  >
                    {sending === plan.id && <Loader2 className="animate-spin" />}
                    {validTill
                      ? `Active till ${new Date(validTill).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`
                      : payments.enabled
                      ? done ? "Paid" : `Buy for ${plan.price}`
                      : done ? "Interest saved" : "I'm interested"}
                  </Button>
                ) : (
                  <Button variant="outline" asChild>
                    <a href="#branches">Browse materials</a>
                  </Button>
                )}
              </div>
            );
          })}
        </div>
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
