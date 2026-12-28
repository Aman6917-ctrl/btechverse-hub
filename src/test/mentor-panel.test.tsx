import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MentorPanel } from "@/components/practice/MentorPanel";
import { apiFetch } from "@/lib/api-fetch";

vi.mock("@/lib/api-fetch", () => ({ apiFetch: vi.fn() }));
vi.mock("@/lib/use-plan-access", () => ({ usePlanAccess: () => ({ hasAccess: true, checking: false }) }));

const modes = () => vi.mocked(apiFetch).mock.calls.map(([, init]) => JSON.parse(String(init?.body)).mode);
const panel = (code: string) => (
  <MemoryRouter>
    <MentorPanel question="Two Sum" language="python" code={code} starter="start" />
  </MemoryRouter>
);
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

describe("mentor panel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    Element.prototype.scrollIntoView = vi.fn();
    vi.mocked(apiFetch).mockReset().mockImplementation(async () => new Response(JSON.stringify({ say: "", speak: "" })));
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("speaks up once when the student is stuck", async () => {
    render(panel("start"));
    fireEvent.click(screen.getByRole("switch"));
    await wait(31_000);
    await wait(120_000);
    expect(modes()).toEqual(["stuck"]);
  });

  it("looks in the middle of typing that never pauses", async () => {
    const view = render(panel("start"));
    fireEvent.click(screen.getByRole("switch"));
    for (let i = 1; i <= 12; i++) {
      view.rerender(panel("x".repeat(i)));
      await wait(2_000);
    }
    expect(modes()).toEqual(["watch"]);
  });
});
