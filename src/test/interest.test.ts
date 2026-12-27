// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { handleInterest } from "../../server/interest.mjs";

afterEach(() => vi.unstubAllEnvs());
const user = { uid: "u", email: "student@example.test" };

describe("plan interest", () => {
  it("rejects plans that do not exist", async () => {
    for (const body of ['{"plan":"toString"}', "{}", "nope"]) {
      expect((await handleInterest(body, user)).statusCode).toBe(400);
    }
  });
  it("does not claim success when email is not configured", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await handleInterest('{"plan":"starter"}', user)).statusCode).toBe(503);
  });
});
