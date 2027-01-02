import { describe, expect, it } from "vitest";
import { ROADMAP } from "@/components/sections/RoadmapSection";
import { LEVEL_PLAN, PREMIUM_SHEET } from "@/data/premiumSheet";
import { binarySearch, pairSum, slidingWindow } from "@/lib/algo-frames";

describe("home page", () => {
  it("shows the sheet's real levels", () => {
    const real = LEVEL_PLAN.map((level) => {
      const problems = PREMIUM_SHEET.filter((t) => level.patterns.includes(t.topic)).flatMap((t) => t.problems);
      return { title: level.title, patterns: level.patterns.length, problems: problems.length, names: problems.map((p) => p.name) };
    });
    ROADMAP.forEach((level, i) => {
      expect([level.title, level.patterns, level.problems]).toEqual([real[i].title, real[i].patterns, real[i].problems]);
      expect(real[i].names).toContain(level.first);
    });
  });

  it("animates correct answers", () => {
    const a = [3, 7, 11, 15, 18, 24, 29, 33, 41, 47, 52];
    a.forEach((target, i) => expect(binarySearch(a, target).at(-1)!.found).toEqual([i]));
    const b = [12, 5, 23, 9, 31, 28, 7, 19, 36, 14, 8];
    expect(slidingWindow(b, 3).at(-1)!.found!.reduce((s, i) => s + b[i], 0)).toBe(Math.max(...b.slice(2).map((_, i) => b[i] + b[i + 1] + b[i + 2])));
    expect(pairSum(a, 44).at(-1)!.found!.reduce((s, i) => s + a[i], 0)).toBe(44);
  });
});
