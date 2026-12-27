import { describe, expect, it } from "vitest";
import { safeRedirect } from "@/lib/safe-redirect";

describe("safeRedirect", () => {
  it("returns to a branch whose code has a slash", () => {
    const login = new URL(`https://x.test/auth?redirect=${encodeURIComponent("/branch/AI%2FML")}`);
    expect(safeRedirect(login.searchParams.get("redirect"))).toBe("/branch/AI%2FML");
  });
  it("keeps section links and refuses other sites and the login page", () => {
    expect(safeRedirect("/#pricing")).toBe("/#pricing");
    for (const bad of [null, "", "https://evil.test", "//evil.test", "/auth", "/auth?redirect=/x"]) {
      expect(safeRedirect(bad)).toBe("/");
    }
  });
});
