import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function SolvedToggle({ done, label, onToggle }: { done: boolean; label: string; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={done}
      aria-label={`Mark "${label}" as solved`}
      onClick={onToggle}
      className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary/60",
      )}
    >
      {done && <Check className="h-4 w-4" />}
    </button>
  );
}
