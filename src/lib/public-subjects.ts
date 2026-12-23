/**
 * Public subject catalogue (names and titles only, never file links).
 * The data file is exported by an admin from the Upload page.
 */
import data from "@/data/public-subjects.json";
import { BRANCH_CODE_TO_FIRESTORE } from "@/lib/resources-firestore";

export interface PublicSubject {
  branch: string;
  branchSlug: string;
  branchName: string;
  subject: string;
  slug: string;
  notes: string[];
  ppts: string[];
  papers: string[];
}

export const BRANCH_NAMES: Record<string, string> = {
  CSE: "Computer Science Engineering",
  "AI/ML": "AI & Machine Learning",
  DS: "Data Science",
  CS: "Cyber Security",
  ECE: "Electronics & Communication",
  EE: "Electrical Engineering",
  ME: "Mechanical Engineering",
  CE: "Civil Engineering",
};

export const slugify = (value: string) =>
  value.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const KIND: Record<string, "notes" | "ppts" | "papers"> = {
  "Handwritten-Notes": "notes",
  PPTs: "ppts",
  "Previous-Year-Papers": "papers",
};

/** Groups raw resource records by branch and subject. */
export function buildCatalogue(
  records: { branch?: string; subject?: string; category?: string; title?: string }[],
): PublicSubject[] {
  const codeFor = Object.fromEntries(Object.entries(BRANCH_CODE_TO_FIRESTORE).map(([code, name]) => [name, code]));
  const map = new Map<string, PublicSubject>();
  for (const record of records) {
    const branch = codeFor[record.branch ?? ""];
    const subject = record.subject?.trim().replace(/\s+/g, " ");
    const kind = KIND[record.category ?? ""];
    const title = record.title?.trim();
    const slug = subject ? slugify(subject) : "";
    if (!branch || !slug || !kind || !title) continue;
    const key = `${branch}/${slug}`;
    const entry = map.get(key) ?? {
      branch,
      branchSlug: slugify(branch),
      branchName: BRANCH_NAMES[branch],
      subject: subject!,
      slug,
      notes: [],
      ppts: [],
      papers: [],
    };
    entry[kind].push(title);
    map.set(key, entry);
  }
  return [...map.values()].sort((a, b) => a.branch.localeCompare(b.branch) || a.subject.localeCompare(b.subject));
}

/** One cleaned subject as written by scripts/import-subjects.mjs. */
export interface SubjectPageData {
  subject: string;
  slug: string;
  branches: { code: string; name: string }[];
  notes: string[];
  ppts: string[];
  papers: string[];
}

export const publicSubjects = data as SubjectPageData[];
