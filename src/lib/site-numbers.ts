import { INTERVIEW_COMPANIES } from "@/data/companies";
import { mentors } from "@/data/mentors";
import { publicSubjects } from "@/lib/public-subjects";

const count = (kind: "notes" | "ppts" | "papers") => publicSubjects.reduce((n, s) => n + s[kind].length, 0);

/** The numbers shown on the home page, counted from the data we actually have. */
export const SITE_NUMBERS = {
  notes: count("notes"),
  ppts: count("ppts"),
  papers: count("papers"),
  resources: count("notes") + count("ppts") + count("papers"),
  mentors: mentors.length,
  companies: INTERVIEW_COMPANIES.length,
  // Typed in so the home page does not download the whole sheet; a test keeps it correct.
  premiumProblems: 290,
};
