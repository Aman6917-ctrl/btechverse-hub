// @vitest-environment node
import { describe, expect, it } from "vitest";
import { contactFor } from "../../server/mentor-contacts.mjs";
import { mentors } from "@/data/mentors";

describe("mentor contacts", () => {
  it("are not shipped to the browser", () => {
    expect(JSON.stringify(mentors)).not.toMatch(/[\w.+-]+@[\w-]+\.\w{2,}|\+?\d{10,}/);
  });

  it("come from the server's environment, for known names only", () => {
    const env = { MENTOR_CONTACTS: JSON.stringify({ "Test Mentor": { email: "m@example.test" } }) };
    expect(contactFor("Test Mentor", env)).toEqual({ email: "m@example.test" });
    expect(contactFor("constructor", env)).toEqual({});
    expect(contactFor("Test Mentor", { MENTOR_CONTACTS: "broken" })).toEqual({});
  });
});
