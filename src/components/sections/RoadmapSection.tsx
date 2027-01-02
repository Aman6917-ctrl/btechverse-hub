import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Scribble } from "@/components/Scribble";

export const ROADMAP = [
  { title: "Basics", patterns: 5, problems: 45, first: "Count Digits", covers: "Maths, loops, recursion, sorting" },
  { title: "Arrays and hashing", patterns: 8, problems: 61, first: "Two Sum", covers: "Prefix sum, two pointers, sliding window" },
  { title: "Searching and linear structures", patterns: 8, problems: 61, first: "Binary Search", covers: "Strings, linked lists, stacks, queues" },
  { title: "Recursion and trees", patterns: 6, problems: 49, first: "Subsets", covers: "Backtracking, BST, heaps, tries" },
  { title: "Greedy and graphs", patterns: 5, problems: 35, first: "Assign Cookies", covers: "BFS, DFS, topological sort, union find" },
  { title: "Dynamic programming and design", patterns: 6, problems: 39, first: "Climbing Stairs", covers: "Grids, knapsack, strings, stocks" },
];

/** The index page at the front of the copy: one chapter for each level. */
export function RoadmapSection() {
  const still = useReducedMotion();

  return (
    <section id="roadmap" className="py-20 md:py-28">
      <div className="container max-w-5xl">
        <div className="section-header mx-auto text-center">
          <h2 className="section-title">Index</h2>
          <p className="section-lead mx-auto">From counting digits to dynamic programming. Six chapters, in order. This is the Premium Sheet, opened by Plus or Pro.</p>
        </div>

        <div className="lux overflow-hidden">
          <div aria-hidden className="grid grid-cols-[3rem_minmax(0,1fr)_5.75rem] border-b-[1.5px] border-foreground/75 text-sm text-xs font-semibold sm:text-sm sm:grid-cols-[5rem_minmax(0,1fr)_9rem_8rem]">
            <span className="p-3 text-center">No.</span>
            <span className="border-l border-border p-3">Chapter</span>
            <span className="border-l border-border p-3 text-center">Questions</span>
            <span className="hidden border-l border-border p-3 text-center sm:block">Sign</span>
          </div>
          <ol>
            {ROADMAP.map((level, i) => (
              <motion.li key={level.title} className="border-b border-border last:border-0"
                initial={still ? false : { opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45, delay: i * 0.06 }}>
                <Link to="/dsa-sheet/premium" className="group grid grid-cols-[3rem_minmax(0,1fr)_5.75rem] transition-colors hover:bg-accent/40 sm:grid-cols-[5rem_minmax(0,1fr)_9rem_8rem]">
                  <span className="flex items-center justify-center font-hand text-3xl text-primary">{i + 1}</span>
                  <span className="border-l border-border px-3 py-5 sm:px-5">
                    <span className="block font-display text-lg font-bold leading-snug sm:text-2xl">{level.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{level.covers}</span>
                    <span className="mt-1 block font-hand text-xl text-primary">begins with {level.first}</span>
                  </span>
                  <span className="flex flex-col items-center justify-center border-l border-border">
                    <span className="font-display text-2xl font-extrabold sm:text-4xl">{level.problems}</span>
                    <span className="text-xs text-muted-foreground">{level.patterns} patterns</span>
                  </span>
                  <span className="hidden items-center justify-center border-l border-border sm:flex">
                    {i === 0 ? (
                      <span className="-rotate-6 font-hand text-2xl leading-none text-[hsl(var(--pen-red))]">start here</span>
                    ) : (
                      <Scribble shape="tick" delay={0.2 + i * 0.1} className="h-7 w-9 text-[hsl(var(--pen-red))] opacity-0 transition-opacity group-hover:opacity-100" />
                    )}
                  </span>
                </Link>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
