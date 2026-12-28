import { describe, expect, it } from "vitest";
import { getQuestionDescription } from "@/data/dsaQuestionDescriptions";
import { DSA_SHEET, SHEET_NAMES } from "@/data/dsaSheet";
import { sampleInput } from "@/lib/sample-input";

describe("DSA sheet", () => {
  it("can open every listed problem, each with a statement", () => {
    const problems = DSA_SHEET.flatMap((t) => t.problems);
    expect(problems.map((p) => p.href)).toEqual(problems.map((_, i) => `/dsa-sheet/practice/${i}`));
    expect(problems.length).toBeGreaterThanOrEqual(130);
    expect(new Set(SHEET_NAMES).size).toBe(SHEET_NAMES.length);
    expect(SHEET_NAMES.filter((name) => !getQuestionDescription(name))).toEqual([]);
  });
});

describe("sample input", () => {
  it("passes one value as it is and several by name", () => {
    expect(sampleInput("Input: nums = [3, 0, 1]\nOutput: 2")).toBe("[3,0,1]");
    expect(sampleInput('Input: s = "a, b = c", k = 1\nOutput: 4')).toBe("");
    expect(sampleInput("Input: nums = [2, 7], target = 9\nOutput: [0, 1]")).toBe('{"nums":[2,7],"target":9}');
    expect(sampleInput("No example")).toBe("");
  });
});
