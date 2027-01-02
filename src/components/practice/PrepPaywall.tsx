import { Link } from "react-router-dom";
import { Check, Loader2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FREE_PER_ROUND, MENTOR_FREE } from "@/lib/prep-access";

/** Shown instead of a question the student has not paid for. */
export function PrepPaywall({ checking, backTo, premiumSheet }: { checking?: boolean; backTo: string; premiumSheet?: boolean }) {
  if (checking) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card p-12 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Checking your plan…
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-primary/30 bg-card p-8 text-center shadow-sm">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
        <Lock className="h-5 w-5 text-primary" />
      </span>
      <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">This question is in the paid plan</h2>
      <p className="mt-2 text-sm text-muted-foreground">{premiumSheet ? "The Premium Sheet opens with Plus or Pro. The Free Sheet stays free." : `The first ${FREE_PER_ROUND} questions of every round are free.`}</p>
      <ul className="mx-auto mt-5 w-fit space-y-2 text-left text-sm text-foreground">
        {["The Premium pattern-wise DSA Sheet", "Every DSA, SQL and HR question, for every company", ...(MENTOR_FREE ? [] : ["AI Mentor that guides you by voice while you code"]), "AI feedback on your HR answers", "A 1:1 mentor session with Pro"].map((item) => (
          <li key={item} className="flex gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {item}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link to="/#pricing">See plans from ₹299</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to={backTo}>{premiumSheet ? "Open the Free Sheet" : "Back to free questions"}</Link>
        </Button>
      </div>
    </div>
  );
}
