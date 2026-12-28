/** Splits the weeks before placements across subjects. Weights add up to 1. */
export const TRACKS = [
  { name: "DSA", share: 0.45, topics: ["Arrays and strings", "Hashing and two pointers", "Stacks, queues and linked lists", "Binary search", "Trees", "Heaps", "Graphs", "Dynamic programming"] },
  { name: "Core CS", share: 0.25, topics: ["DBMS", "SQL", "Operating systems", "Computer networks", "OOPs"] },
  { name: "Aptitude", share: 0.18, topics: ["Quantitative aptitude", "Logical reasoning", "Verbal ability"] },
  { name: "Interview", share: 0.12, topics: ["HR answers", "Project explanation", "Resume", "Mock interview"] },
];

export const MAX_WEEKS = 24;

export function weeksUntil(date: string, now = new Date()) {
  const days = (Date.parse(`${date}T23:59:59`) - now.getTime()) / 86_400_000;
  return days > 0 ? Math.min(MAX_WEEKS, Math.ceil(days / 7)) : 0;
}

/** One entry for each week: the topic of every track and the hours to give it (6 study days). */
export function buildPlan(weeks: number, hoursPerDay: number) {
  return Array.from({ length: weeks }, (_, week) =>
    TRACKS.map((track) => {
      // With fewer weeks than topics, a week takes several; with more, a topic repeats.
      const from = Math.floor((week * track.topics.length) / weeks);
      const to = Math.max(from + 1, Math.floor(((week + 1) * track.topics.length) / weeks));
      return { name: track.name, topic: track.topics.slice(from, to).join(", "), hours: Math.round(hoursPerDay * 6 * track.share * 2) / 2 };
    }),
  );
}
