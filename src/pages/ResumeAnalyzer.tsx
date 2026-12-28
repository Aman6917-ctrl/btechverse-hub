import { useState } from "react";
import { ArrowRight, FileText, Loader2 } from "lucide-react";
import { ToolPage } from "@/components/ToolPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { apiFetch } from "@/lib/api-fetch";

type Review = { summary: string; missingSkills: string[]; projects: string[]; formatting: string[]; ats: string[] };
const SECTIONS = [
  ["missingSkills", "Missing skills"],
  ["projects", "Project descriptions"],
  ["formatting", "Formatting"],
  ["ats", "ATS compatibility"],
] as const;

const CHECKS = [
  ["Missing skills", "What the role you chose usually asks for."],
  ["Project descriptions", "Clearer lines about what you built and how."],
  ["Formatting", "Order, headings and readability."],
  ["ATS compatibility", "Whether screening software can read it."],
];

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] ?? "");
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [role, setRole] = useState("Software engineer");
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [review, setReview] = useState<Review | null>(null);

  const analyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setError("");
    setReview(null);
    if (file.size > 2 * 1024 * 1024) return setError("The PDF must be under 2 MB.");
    setBusy(true);
    try {
      const res = await apiFetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pdf: await toBase64(file), role }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Please try again later.");
      setReview(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again later.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <ToolPage plan="pro" eyebrow="Resume Analyzer" title="Fix it before" accent="they read it." lead="Suggestions on missing skills, project descriptions, formatting and ATS compatibility.">
      <form onSubmit={analyze} className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-lg md:grid-cols-2 md:p-8">
        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            setFile(e.dataTransfer.files[0] ?? null);
          }}
          className="flex min-h-[15rem] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-foreground/25 p-6 text-center transition-colors focus-within:border-primary hover:border-primary hover:bg-primary/5"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent"><FileText className="h-6 w-6 text-accent-foreground" /></span>
          <span className="mt-4 break-all font-display font-semibold text-foreground">{file ? file.name : "Drop your resume here"}</span>
          <span className="mt-1 text-sm text-muted-foreground">{file ? "Click to choose another" : "or click to choose a PDF, up to 2 MB"}</span>
          <input type="file" accept="application/pdf" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </label>
        <div className="flex flex-col gap-5">
          <label className="block text-sm font-semibold text-foreground">
            Role you are applying for
            <Input value={role} maxLength={100} onChange={(e) => setRole(e.target.value)} className="mt-2 h-12 rounded-2xl" />
          </label>
          <label className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[hsl(var(--primary))]" />
            My resume is sent to Google Gemini to be reviewed. On its free plan Google may use it to improve its products. Remove your phone number and address first if you prefer.
          </label>
          <Button type="submit" size="lg" className="mt-auto rounded-full" disabled={!file || !agreed || busy}>
            {busy ? <Loader2 className="animate-spin" /> : <ArrowRight />} {busy ? "Reading your resume…" : "Analyze resume"}
          </Button>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </div>
      </form>

      {!review && (
        <div className="mt-10">
          <h2 className="font-serif text-3xl italic text-foreground">What you get back</h2>
          <ol className="mt-5 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {CHECKS.map(([name, detail], i) => (
              <li key={name} className="bg-card p-6">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <p className="mt-6 font-display font-semibold text-foreground">{name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {review && (
        <div className="mt-10" aria-live="polite">
          <p className="rounded-3xl bg-accent p-7 font-serif text-2xl italic leading-snug text-accent-foreground">{review.summary}</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {SECTIONS.map(([key, title]) =>
              review[key].length ? (
                <section key={key} className="rounded-3xl border border-border bg-card p-6">
                  <h2 className="font-display text-lg font-semibold text-foreground">{title}</h2>
                  <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
                    {review[key].map((item, i) => (
                      <li key={item} className="flex gap-3">
                        <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null,
            )}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">These are AI suggestions and can be wrong. They do not guarantee a shortlist.</p>
        </div>
      )}
    </ToolPage>
  );
}
