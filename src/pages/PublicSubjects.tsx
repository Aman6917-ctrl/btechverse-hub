import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/NotFound";
import { publicSubjects, type SubjectPageData } from "@/lib/public-subjects";

const Shell = ({ title, children }: { title: string; children: React.ReactNode }) => {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | Btechverse`;
    window.scrollTo(0, 0);
    return () => {
      document.title = previous;
    };
  }, [title]);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-3xl pb-24 pt-32">{children}</main>
      <Footer />
    </div>
  );
};

function Files({ heading, titles }: { heading: string; titles: string[] }) {
  if (!titles.length) return null;
  const counts = new Map<string, number>();
  for (const title of titles) counts.set(title, (counts.get(title) ?? 0) + 1);
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">
        {heading} ({titles.length})
      </h2>
      <ul className="mt-3 divide-y divide-border">
        {[...counts].map(([title, n]) => (
          <li key={title} className="py-3 text-muted-foreground">
            {title}
            {n > 1 ? ` (${n} files)` : ""}
          </li>
        ))}
      </ul>
    </section>
  );
}

function SubjectPage({ subject }: { subject: SubjectPageData }) {
  return (
    <Shell title={`${subject.subject} notes and PYQs`}>
      <Link to="/notes" className="text-sm text-muted-foreground hover:text-foreground">
        ← All subjects
      </Link>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">{subject.subject} notes and PYQs</h1>
      <p className="mt-6 text-sm text-muted-foreground">Log in free and open your branch:</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {subject.branches.map((branch) => (
          <Button key={branch.code} asChild>
            <Link to={`/branch/${encodeURIComponent(branch.code)}`}>{branch.name}</Link>
          </Button>
        ))}
      </div>
      <Files heading="Notes" titles={subject.notes} />
      <Files heading="Previous year papers" titles={subject.papers} />
      <Files heading="Presentations" titles={subject.ppts} />
    </Shell>
  );
}

export default function PublicSubjects() {
  const { subject } = useParams();
  if (subject) {
    const match = publicSubjects.find((s) => s.slug === subject);
    return match ? <SubjectPage subject={match} /> : <NotFound />;
  }
  return (
    <Shell title="B.Tech notes and PYQs by subject">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Notes and PYQs by subject</h1>
      {!publicSubjects.length && (
        <p className="mt-6 text-muted-foreground">
          The subject list is being prepared. Meanwhile,{" "}
          <Link to="/#branches" className="text-primary underline">
            browse by branch
          </Link>
          .
        </p>
      )}
      <ul className="mt-8 flex flex-wrap gap-2">
        {publicSubjects.map((s) => (
          <li key={s.slug}>
            <Link to={`/notes/${s.slug}`} className="surface block px-4 py-2 hover:text-primary">
              {s.subject}
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
