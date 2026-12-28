/** Everything Btechverse offers. An item without `href` is not built yet and shows as "Coming soon". */
export type CatalogItem = { name: string; href?: string };

export const CATALOG: { title: string; blurb: string; items: CatalogItem[] }[] = [
  {
    title: "Prep Tools",
    blurb: "Know where you stand and what to do next.",
    items: [
      { name: "Daily Challenge", href: "/daily" },
      { name: "Placement Readiness Score", href: "/readiness" },
      { name: "Company Preparation Mode", href: "/company-prep" },
      { name: "Placement Planner", href: "/planner" },
      { name: "Resume Analyzer", href: "/resume" },
    ],
  },
  {
    title: "DSA & Coding",
    blurb: "Learn the patterns, then write and run the code.",
    items: [
      { name: "DSA notes", href: "/notes/data-structures-and-algorithms" },
      { name: "DSA sheets", href: "/dsa-sheet" },
      { name: "Coding questions", href: "/interview-prep" },
      { name: "Online coding compiler", href: "/interview-prep/google/dsa/practice/0" },
    ],
  },
  {
    title: "Core CS",
    blurb: "The subjects every technical round comes back to.",
    items: [
      { name: "DBMS", href: "/notes/database-management-systems" },
      { name: "SQL", href: "/interview-prep/google/sql" },
      { name: "Operating Systems", href: "/notes/operating-systems" },
      { name: "Computer Networks", href: "/notes/computer-networks" },
      { name: "OOPs", href: "/notes/object-oriented-programming" },
    ],
  },
  {
    title: "Aptitude",
    blurb: "For the first screening round.",
    items: [{ name: "Quantitative aptitude" }, { name: "Logical reasoning" }, { name: "Verbal ability" }, { name: "Aptitude mock tests" }],
  },
  {
    title: "Placement",
    blurb: "Prepare for the company you are applying to.",
    items: [
      { name: "Company-wise questions", href: "/interview-prep" },
      { name: "Interview experiences" },
      { name: "HR questions", href: "/interview-prep/google/hr" },
      { name: "Technical interview questions" },
      { name: "Resume resources" },
    ],
  },
  {
    title: "AI & Other",
    blurb: "Help while you study, and people to study with.",
    items: [
      { name: "AI Study Buddy", href: "/#ai-assistant" },
      { name: "AI/ML resources", href: "/notes/machine-learning" },
      { name: "System Design" },
      { name: "Mentorship", href: "/mentors" },
      { name: "Study Rooms", href: "/study" },
    ],
  },
];
