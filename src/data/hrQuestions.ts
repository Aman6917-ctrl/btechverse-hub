// Generic HR questions most companies ask
const GENERIC_HR_QUESTIONS: string[] = [
  "Tell me about yourself.",
  "Walk me through your resume.",
  "Why do you want to join our company?",
  "What do you know about our products / services?",
  "Describe a challenging project and how you handled it.",
  "Tell me about a time you had a conflict in a team. How did you resolve it?",
  "Tell me about a time you failed. What did you learn?",
  "What is your greatest strength and your biggest area of improvement?",
  "Describe a situation where you took ownership beyond your responsibilities.",
  "Tell me about a time you worked under a tight deadline.",
  "Where do you see yourself in 3–5 years?",
  "Why should we hire you over other candidates?",
];

// Company-specific HR flavors (fallbacks to GENERIC_HR_QUESTIONS)
const COMPANY_HR_QUESTIONS: Record<string, string[]> = {
  // Google – product + googleyness
  google: [
    "Why do you want to work at Google?",
    "What is your favorite Google product and how would you improve it?",
    "Tell me about a time you had to learn something completely new very quickly.",
    "Tell me about a time you influenced others without having formal authority.",
    "Describe a situation where you solved a problem in a creative way.",
    ...GENERIC_HR_QUESTIONS,
  ],

  // Amazon – leadership principles style
  amazon: [
    "Give me an example of a time you showed ownership.",
    "Tell me about a time you disagreed with your manager and what you did.",
    "Describe a time you delivered results under a very tight deadline.",
    "Tell me about a time you went above and beyond for a customer / stakeholder.",
    "Give an example where you dived deep into a problem to find the root cause.",
    ...GENERIC_HR_QUESTIONS,
  ],

  // Microsoft – collaboration & growth mindset
  microsoft: [
    "Why do you want to join Microsoft?",
    "Tell me about a time you had to collaborate across teams.",
    "Describe a situation where you received critical feedback. How did you respond?",
    "Tell me about a time you mentored or helped a teammate grow.",
    ...GENERIC_HR_QUESTIONS,
  ],

  // Oracle – enterprise / client focus
  oracle: [
    "Why do you want to work at Oracle?",
    "Tell me about a time you dealt with an unhappy customer or stakeholder.",
    "Describe a time you had to quickly understand a complex system or domain.",
    ...GENERIC_HR_QUESTIONS,
  ],

  // Infosys / TCS / Accenture / Capgemini – typical Indian service MNC patterns
  infosys: [
    "Why do you want to start your career at Infosys?",
    "Are you open to relocation and working in different technologies?",
    "Tell me about a time you had to quickly pick up a new technology or subject.",
    ...GENERIC_HR_QUESTIONS,
  ],
  tcs: [
    "Why do you want to join TCS?",
    "Are you comfortable with relocation and working in any project / domain?",
    "Tell me about a time you adapted to a completely new environment.",
    ...GENERIC_HR_QUESTIONS,
  ],
  accenture: [
    "Why Accenture and not other service companies?",
    "Tell me about a time you worked on a client-facing project.",
    "Describe a situation where you had to manage multiple tasks at once.",
    ...GENERIC_HR_QUESTIONS,
  ],
  capgemini: [
    "Why do you want to join Capgemini?",
    "Tell me about a time you worked in a diverse team.",
    ...GENERIC_HR_QUESTIONS,
  ],

  // JP Morgan / Goldman Sachs – finance focus
  "jpmorgan": [
    "Why are you interested in working at JPMorgan?",
    "Tell me about a time you handled a high-pressure or high-stakes situation.",
    "Describe a situation where attention to detail was critical.",
    ...GENERIC_HR_QUESTIONS,
  ],
  "goldman-sachs": [
    "Why do you want to work at Goldman Sachs?",
    "Tell me about a time you worked very long hours on a project.",
    "Describe a time you handled confidential or sensitive information.",
    ...GENERIC_HR_QUESTIONS,
  ],
};

// Placeholder questions for SQL (DSA uses company-wise data from companyDsaQuestions.ts)
const PLACEHOLDER_QUESTIONS: Record<string, string[]> = {
  hr: GENERIC_HR_QUESTIONS,
  sql: [
    "Second highest salary",
    "Nth highest salary",
    "Duplicate emails",
    "Employees earning more than their manager",
    "Department-wise max salary",
    "Rank/dense_rank window functions",
    "Self join practice",
    "Subquery vs JOIN performance",
  ],
};

export function getHrQuestions(companyId: string | undefined): string[] {
  return COMPANY_HR_QUESTIONS[companyId ?? ""] ?? PLACEHOLDER_QUESTIONS.hr;
}

export { PLACEHOLDER_QUESTIONS };
