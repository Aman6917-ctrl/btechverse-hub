import { Link } from "react-router-dom";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/lib/progress";

/** Previous / next and "mark solved" on a practice page. */
export function QuestionNav({ base, index, total, progressKey, locked }: { base: string; index: number; total: number; progressKey: string; locked?: boolean }) {
  const { solved, toggle } = useProgress();
  const done = solved.has(progressKey);
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" asChild={index > 0} disabled={index <= 0}>
          {index > 0 ? (
            <Link to={`${base}/practice/${index - 1}`}>
              <ChevronLeft /> Previous
            </Link>
          ) : (
            "Previous"
          )}
        </Button>
        <span className="text-sm text-muted-foreground">
          {index + 1} / {total}
        </span>
        <Button variant="outline" size="sm" asChild={index < total - 1} disabled={index >= total - 1}>
          {index < total - 1 ? (
            <Link to={`${base}/practice/${index + 1}`}>
              Next <ChevronRight />
            </Link>
          ) : (
            "Next"
          )}
        </Button>
      </div>
      {!locked && (
        <Button size="sm" variant={done ? "secondary" : "default"} aria-pressed={done} onClick={() => toggle(progressKey)}>
          <Check /> {done ? "Solved" : "Mark as solved"}
        </Button>
      )}
    </div>
  );
}
