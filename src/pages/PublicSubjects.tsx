import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import NotFound from "@/pages/NotFound";
import { publicSubjects, type PublicSubject } from "@/lib/public-subjects";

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
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">
        {heading} ({titles.length})
      </h2>
      <ul className="mt-3 divide-y divide-border">
        {titles.map((title, i) => (
          <li key={`${title}-${i}`} className="py-3 text-muted-foreground">
            {title}
          </li>
        ))}
      </ul>
    </section>
  );
}

function SubjectPage({ subject }: { subject: PublicSubject }) {
  return (
    <Shell title={`${subject.subject} notes and PYQs (${subject.branch})`}>
      <Link to="/notes" className="text-sm text-muted-foreground hover:text-foreground">
        ← All subjects
      </Link>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">{subject.subject} notes and PYQs</h1>
      <p className="mt-3 text-muted-foreground">{subject.branchName}</p>
      <Button size="lg" className="mt-6" asChild>
        <Link to={`/branch/${encodeURIComponent(subject.branch)}`}>Log in free to open the files</Link>
      </Button>
      <Files heading="Notes" titles={subject.notes} />
      <Files heading="Previous year papers" titles={subject.papers} />
      <Files heading="Presentations" titles={subject.ppts} />
    </Shell>
  );
}

export default function PublicSubjects() {
  const { branch, subject } = useParams();
  if (branch) {
    const match = publicSubjects.find((s) => s.branchSlug === branch && s.slug === subject);
    return match ? <SubjectPage subject={match} /> : <NotFound />;
  }
  const branches = [...new Set(publicSubjects.map((s) => s.branch))];
  return (
    <Shell title="B.Tech notes and PYQs by subject">
      <h1 className="font-display text-4xl font-semibold tracking-tight">Notes and PYQs by subject</h1>
      {!branches.length && (
        <p className="mt-6 text-muted-foreground">
          The subject list is being prepared. Meanwhile,{" "}
          <Link to="/#branches" className="text-primary underline">
            browse by branch
          </Link>
          .
        </p>
      )}
      {branches.map((code) => {
        const list = publicSubjects.filter((s) => s.branch === code);
        return (
          <section key={code} className="mt-10">
            <h2 className="text-xl font-semibold">{list[0].branchName}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {list.map((s) => (
                <li key={s.slug}>
                  <Link to={`/notes/${s.branchSlug}/${s.slug}`} className="surface block px-4 py-2 hover:text-primary">
                    {s.subject}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </Shell>
  );
}
