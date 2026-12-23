/**
 * Cleans an admin export into src/data/public-subjects.json.
 * Usage: node scripts/import-subjects.mjs <path-to-exported-public-subjects.json>
 * One entry per subject: branches share most files, so separate pages would be duplicates.
 */
import { readFileSync, writeFileSync } from "node:fs";

const NAMES = {
  ai: "Artificial Intelligence", "artificial intigellence": "Artificial Intelligence",
  bc: "Business Communication", bi: "Bioinformatics", bwa: "Business and Web Analytics",
  cc: "Cloud Computing", "cloud computing": "Cloud Computing",
  cle: "Cyber Laws and Ethics in IT", "cyber law ethics": "Cyber Laws and Ethics in IT",
  cn: "Computer Networks", "computer networks": "Computer Networks",
  "complier design": "Compiler Design", "computer architecture": "Computer Architecture",
  crm: "Customer Relationship Management", cv: "Computer Vision",
  daa: "Design and Analysis of Algorithms",
  ds: "Data Structures and Algorithms", "data structure": "Data Structures and Algorithms",
  "time complexity": "Data Structures and Algorithms",
  dav: "Data Analytics and Visualization", dbms: "Database Management Systems", de: "Data Engineering",
  "design patterns": "Design Patterns",
  dl: "Deep Learning", dla: "Deep Learning and its Applications",
  dmw: "Data Mining and Warehousing", "data mining and warehousing": "Data Mining and Warehousing",
  fdm: "Digital Image and Video Processing", iot: "Internet of Things", md: "Microcontroller Design",
  ml: "Machine Learning", "machine learning": "Machine Learning", nlp: "Natural Language Processing",
  oops: "Object Oriented Programming", os: "Operating Systems", "operating system": "Operating Systems",
  se: "Software Engineering", "software engineering": "Software Engineering",
  "linear algebra mathematics": "Linear Algebra", "matrices mathematics": "Matrices",
  "probability and statistics mathematics": "Probability and Statistics",
  "vector spaces mathematics": "Vector Spaces",
  toc: "Theory of Computation",
};
/** Catch-all subjects in the source data: the real subject is read from the file title. */
const BY_TITLE = [
  [/^operating system/i, "Operating Systems"],
  [/^linear algebra and statistics/i, "Linear Algebra and Statistics"],
  [/^mathematics for data science/i, "Mathematics for Data Science"],
  [/^crm/i, "Customer Relationship Management"],
];
const CATCH_ALL = new Set(["maths", "pyp"]);
const JUNK_TITLES = new Set(["eee", "xyzz"]);

const slugify = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const source = process.argv[2];
if (!source) throw new Error("Pass the path of the exported JSON file.");

const subjects = new Map();
const unknown = new Set();
const perBranch = {};
for (const entry of JSON.parse(readFileSync(source, "utf8"))) {
  for (const kind of ["notes", "ppts", "papers"]) {
    const perSubject = new Map();
    for (const raw of entry[kind]) {
      const title = raw.trim().replace(/\s+/g, " ");
      if (JUNK_TITLES.has(title.toLowerCase())) continue;
      const key = entry.subject.toLowerCase();
      const name = CATCH_ALL.has(key) ? BY_TITLE.find(([re]) => re.test(title))?.[1] : NAMES[key];
      if (!name) {
        unknown.add(`${entry.subject}: ${title}`);
        continue;
      }
      perSubject.set(name, [...(perSubject.get(name) ?? []), title]);
      perBranch[entry.branch] = (perBranch[entry.branch] ?? 0) + 1;
    }
    for (const [name, titles] of perSubject) {
      const item = subjects.get(name) ?? { subject: name, slug: slugify(name), branches: new Map(), files: {} };
      item.branches.set(entry.branch, entry.branchName);
      // The same file is listed once per branch: keep the highest count any branch has.
      const counts = (item.files[kind] ??= new Map());
      const here = new Map();
      for (const t of titles) here.set(t, (here.get(t) ?? 0) + 1);
      for (const [t, n] of here) counts.set(t, Math.max(n, counts.get(t) ?? 0));
      subjects.set(name, item);
    }
  }
}

const expand = (counts) =>
  [...(counts ?? [])].sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true })).flatMap(([t, n]) => Array(n).fill(t));

const out = [...subjects.values()]
  .sort((a, b) => a.subject.localeCompare(b.subject))
  .map((s) => ({
    subject: s.subject,
    slug: s.slug,
    branches: [...s.branches].map(([code, name]) => ({ code, name })),
    notes: expand(s.files.notes),
    ppts: expand(s.files.ppts),
    papers: expand(s.files.papers),
  }));

writeFileSync("src/data/public-subjects.json", JSON.stringify(out, null, 1) + "\n");
writeFileSync("src/data/branch-counts.json", JSON.stringify(perBranch, null, 1) + "\n");
const total = (k) => out.reduce((n, s) => n + s[k].length, 0);
console.log(`${out.length} subjects | notes ${total("notes")} | ppts ${total("ppts")} | papers ${total("papers")}`);
if (unknown.size) console.log("Skipped (unknown subject):", [...unknown]);
