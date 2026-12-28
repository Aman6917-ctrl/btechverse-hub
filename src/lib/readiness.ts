import { APTITUDE, TECHNICAL, type Mcq } from "@/data/practiceBank";
import { INTERVIEW_COMPANIES } from "@/data/companies";
import { getCompanyDsaQuestions } from "@/data/companyDsaQuestions";
import { PLACEHOLDER_QUESTIONS } from "@/data/hrQuestions";
import { getSqlQuestionsList } from "@/data/sqlQuestions";
import { questionKey } from "@/lib/progress";
import { SHEET_NAMES } from "@/data/dsaSheet";

const percent = (done: number, total: number) => (total ? Math.round((done / total) * 100) : 0);
const correct = (bank: Mcq[], answers: Record<string, boolean>) => bank.filter((m) => answers[m.id]).length;

/** Scores come only from what the student did: solved questions and Daily Challenge answers. */
export function readiness(solved: ReadonlySet<string>, answers: Record<string, boolean>) {
  const dsa = [...new Set([...SHEET_NAMES, ...INTERVIEW_COMPANIES.flatMap(({ id }) => {
    const set = getCompanyDsaQuestions(id);
    return [...set.easy, ...set.medium, ...set.hard];
  })])];
  const sql = getSqlQuestionsList();
  const hr = PLACEHOLDER_QUESTIONS.hr;
  const count = (type: string, list: readonly string[]) => list.filter((q) => solved.has(questionKey(type, q))).length;
  const areas = [
    { name: "DSA", score: percent(count("dsa", dsa), dsa.length), how: "Coding questions marked solved", href: "/interview-prep" },
    { name: "Aptitude", score: percent(correct(APTITUDE, answers), APTITUDE.length), how: "Correct aptitude answers", href: "/daily" },
    { name: "Core CS", score: percent(count("sql", sql) + correct(TECHNICAL, answers), sql.length + TECHNICAL.length), how: "SQL solved and correct technical answers", href: "/daily" },
    { name: "Interview", score: percent(count("hr", hr), hr.length), how: "HR questions marked solved", href: "/interview-prep/google/hr" },
  ];
  return {
    areas,
    overall: Math.round(areas.reduce((sum, a) => sum + a.score, 0) / areas.length),
    improve: [...areas].sort((a, b) => a.score - b.score).slice(0, 2),
  };
}
