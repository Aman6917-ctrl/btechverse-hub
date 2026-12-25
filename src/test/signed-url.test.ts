import { describe, expect, it, vi } from "vitest";

const apiFetch = vi.fn();
vi.mock("@/lib/api-fetch", () => ({ apiFetch: (path: string) => apiFetch(path) }));
const { getSignedUrl, peekSignedUrl } = await import("@/lib/signed-url");

describe("signed file links", () => {
  it("asks the server once for hover and click together", async () => {
    apiFetch.mockResolvedValue(new Response(JSON.stringify({ url: "https://signed.example.test/a" })));
    const [a, b] = await Promise.all([getSignedUrl("a"), getSignedUrl("a")]);
    expect([a, b]).toEqual(["https://signed.example.test/a", "https://signed.example.test/a"]);
    expect(peekSignedUrl("a")).toBe(a);
    expect(apiFetch).toHaveBeenCalledTimes(1);
  });
  it("does not remember a failure", async () => {
    apiFetch.mockResolvedValueOnce(new Response(JSON.stringify({ error: "nope" }), { status: 500 }));
    await expect(getSignedUrl("b")).rejects.toThrow("nope");
    apiFetch.mockResolvedValueOnce(new Response(JSON.stringify({ url: "u" })));
    await expect(getSignedUrl("b")).resolves.toBe("u");
  });
});
