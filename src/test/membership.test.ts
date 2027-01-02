import { describe, expect, it } from "vitest";
import { membershipOf } from "@/lib/membership";

const now = Date.parse("2027-01-02T00:00:00Z");

describe("membershipOf", () => {
  it("is null with no running plan", () => {
    expect(membershipOf([], now)).toBeNull();
    expect(membershipOf([{ plan: "pro", validTill: "2027-01-01T00:00:00Z" }], now)).toBeNull();
  });

  it("prefers Pro and counts its days", () => {
    const member = membershipOf(
      [
        { plan: "plus", validTill: "2027-03-01T00:00:00Z" },
        { plan: "pro", validTill: "2027-01-12T00:00:00Z", sessionAvailable: true },
      ],
      now,
    );
    expect(member).toEqual({ name: "Pro", validTill: "2027-01-12T00:00:00Z", daysLeft: 10, sessionAvailable: true });
  });
});
