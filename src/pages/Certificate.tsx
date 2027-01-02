import { useState } from "react";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { ToolPage } from "@/components/ToolPage";
import { Button } from "@/components/ui/button";
import { PREMIUM_PROBLEMS, PREMIUM_SHEET } from "@/data/premiumSheet";
import { drawCertificate } from "@/lib/certificate";
import { PREMIUM_SHEET_FREE } from "@/lib/prep-access";
import { questionKey, useProgress } from "@/lib/progress";
import { usePlanAccess } from "@/lib/use-plan-access";

export default function Certificate() {
  const { solved } = useProgress();
  const { hasAccess, checking } = usePlanAccess();
  const [name, setName] = useState("");
  const total = PREMIUM_PROBLEMS.length;
  const done = PREMIUM_PROBLEMS.filter((p) => solved.has(questionKey("dsa", p.name))).length;
  const locked = !PREMIUM_SHEET_FREE && !hasAccess;

  const download = async (e: React.FormEvent) => {
    e.preventDefault();
    // The canvas cannot use a web font until it has loaded.
    await document.fonts?.ready;
    const canvas = document.createElement("canvas");
    drawCertificate(canvas, { name: name.trim(), problems: total, patterns: PREMIUM_SHEET.length, date: new Date() });
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "btechverse-dsa-certificate.png";
    link.click();
  };

  return (
    <ToolPage eyebrow="Certificate" title="Finish the sheet." accent="Show it." lead="Mark every Premium Sheet problem as solved and download your certificate of completion.">
      <div className="rounded-3xl border border-border bg-card p-8 shadow-lg sm:p-10">
        <p className="font-display text-2xl font-semibold tabular-nums text-foreground">
          {done} of {total} solved
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full bg-primary" style={{ width: `${(done / total) * 100}%` }} />
        </div>

        {locked && checking ? (
          <p className="mt-8 text-sm text-muted-foreground">Checking your plan…</p>
        ) : locked ? (
          <Button size="lg" className="mt-8 rounded-full" asChild>
            <Link to="/#pricing">Unlock with Plus or Pro</Link>
          </Button>
        ) : done < total ? (
          <>
            <p className="mt-6 text-sm text-muted-foreground">{total - done} to go. Your certificate opens when every problem is ticked.</p>
            <Button size="lg" className="mt-6 rounded-full" asChild>
              <Link to="/dsa-sheet/premium">Continue the sheet</Link>
            </Button>
          </>
        ) : (
          <form onSubmit={download} className="mt-8">
            <label className="block text-sm font-semibold text-foreground" htmlFor="certificate-name">
              Your name, as it should appear
            </label>
            <input id="certificate-name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={40} autoComplete="name"
              className="mt-2 h-12 w-full max-w-sm rounded-full border border-border bg-background px-5 text-foreground" />
            <Button size="lg" type="submit" disabled={!name.trim()} className="mt-4 flex rounded-full">
              <Download /> Download certificate
            </Button>
          </form>
        )}
      </div>
    </ToolPage>
  );
}
