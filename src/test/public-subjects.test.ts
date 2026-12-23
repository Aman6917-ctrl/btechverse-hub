import { describe, expect, it } from "vitest";
import { buildCatalogue } from "@/lib/public-subjects";

describe("public subject catalogue", () => {
  it("groups by branch and subject and keeps no file links", () => {
    const records = [
      { branch: "AIML", subject: "Data  Structures", category: "Handwritten-Notes", title: "Unit 1", fileURL: "secret" },
      { branch: "AIML", subject: "Data Structures", category: "Previous-Year-Papers", title: "2025" },
      { branch: "AIML", category: "PPTs", title: "no subject" },
      { branch: "Unknown", subject: "X", category: "PPTs", title: "y" },
    ];
    const out = buildCatalogue(records);
    expect(out).toHaveLength(1);
    expect(out[0]).toMatchObject({ branch: "AI/ML", branchSlug: "ai-ml", slug: "data-structures", notes: ["Unit 1"], papers: ["2025"] });
    expect(JSON.stringify(out)).not.toContain("secret");
  });
});
