// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { buildPrompt, handleMentor, handleVoice, readReply, takeTurn, DAILY_MINUTES } from "../../server/ai-mentor.mjs";

describe("AI mentor", () => {
  it("sends the question and numbered code", () => {
    const prompt = buildPrompt({ mode: "run", question: "Two Sum", language: "python", code: "a\nb", result: "Error" });
    expect(prompt).toContain("mode: run");
    expect(prompt).toContain("2| b");
    expect(prompt).toContain("Error");
  });
  it("never passes code blocks or junk to the student", () => {
    expect(readReply('{"say":"Notice ```x=1``` loop","speak":""}').say).toBe("Notice  loop");
    expect(readReply("sorry").say).toBe("");
  });
  it("stops after the day's minutes and starts again next day", () => {
    const start = Date.parse("2026-01-01T05:00:00Z");
    for (let i = 0; i < DAILY_MINUTES; i++) expect(takeTurn("s", start + i * 60_000)).toBe(true);
    expect(takeTurn("s", start + DAILY_MINUTES * 60_000)).toBe(false);
    expect(takeTurn("s", start + 86_400_000)).toBe(true);
  });
  it("prefers Gemini when its key is set", async () => {
    const request = vi.fn(async () => new Response(JSON.stringify({ choices: [{ message: { content: '{"say":"Think carefully","speak":""}' } }] })));
    const out = await handleMentor(JSON.stringify({ code: "x" }), "g", { env: { GEMINI_API_KEY: "test", ANTHROPIC_API_KEY: "test" }, request });
    expect(out.body).toEqual({ say: "Think carefully", speak: "" });
    expect((request.mock.calls[0] as unknown as [string])[0]).toContain("generativelanguage.googleapis.com");
  });
  it("reads out only the last hint, once", async () => {
    const reply = async (url: string) =>
      new Response(JSON.stringify(url.includes("interactions")
        ? { steps: [{ type: "model_output", content: [{ type: "audio", data: "QUJD" }] }] }
        : { choices: [{ message: { content: '{"say":"Think carefully","speak":"Think carefully"}' } }] }));
    const options = { env: { GEMINI_API_KEY: "test" }, request: vi.fn(reply) };
    expect((await handleVoice("v", options)).statusCode).toBe(404);
    await handleMentor(JSON.stringify({ code: "x" }), "v", options);
    expect((await handleVoice("v", options)).body).toEqual({ audio: "QUJD" });
    expect((await handleVoice("v", options)).statusCode).toBe(404);
  });
  it("asks the small model and returns its hint", async () => {
    const request = vi.fn(async () => new Response(JSON.stringify({ content: [{ type: "thinking" }, { type: "text", text: '{"say":"Think carefully","speak":"Think carefully"}' }] })));
    const out = await handleMentor(JSON.stringify({ code: "x" }), "t", { env: { ANTHROPIC_API_KEY: "test" }, request });
    expect(out.body).toEqual({ say: "Think carefully", speak: "Think carefully" });
    const init = (request.mock.calls[0] as unknown as [string, RequestInit])[1];
    expect(JSON.parse(init.body as string).model).toBe("claude-haiku-5-5");
  });
});
