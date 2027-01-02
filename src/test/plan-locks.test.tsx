import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

/** What the server would answer for the signed-in student. */
const server = vi.hoisted(() => ({ plans: [] as { plan: string; validTill: string; sessionAvailable?: boolean }[], down: false }));

vi.mock("@/contexts/AuthContext", () => {
  const user = { uid: "test-student", email: "student@example.test", getIdToken: async () => "test" };
  return { useAuth: () => ({ user, loading: false }) };
});
vi.mock("@/lib/api-fetch", () => ({
  apiFetch: async () => ({ ok: true, json: async () => ({ plans: server.plans }) }),
}));
// The SQL engine downloads itself from the internet, which a test must not do.
vi.mock("sql.js", () => ({ default: () => new Promise(() => {}) }));
vi.mock("@/components/layout/Navbar", () => ({ Navbar: () => null }));
vi.mock("@/components/layout/Footer", () => ({ Footer: () => null }));

vi.stubGlobal("fetch", async () => {
  if (server.down) throw new Error("offline");
  return { ok: true, json: async () => ({ enabled: true }) };
});
vi.stubGlobal("scrollTo", () => {});
vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });

import CompanyPrep from "@/pages/CompanyPrep";
import DsaPracticePage from "@/pages/DsaPracticePage";
import DsaSheet from "@/pages/DsaSheet";
import Planner from "@/pages/Planner";
import Readiness from "@/pages/Readiness";
import ResumeAnalyzer from "@/pages/ResumeAnalyzer";
import SqlPracticePage from "@/pages/SqlPracticePage";

const soon = new Date(Date.now() + 10 * 86_400_000).toISOString();
const who = { free: [], plus: [{ plan: "plus", validTill: soon }], pro: [{ plan: "pro", validTill: soon, sessionAvailable: true }] };

const LOCK = /This question is in the paid plan|Unlock with Plus or Pro|Unlock it with/i;

const PAGES: [string, string, string, React.ReactNode, { free: boolean; plus: boolean; pro: boolean }][] = [
  // name, url, route, page, locked for
  ["premium sheet", "/dsa-sheet/premium", "/dsa-sheet/premium", <DsaSheet premium />, { free: true, plus: false, pro: false }],
  ["premium sheet problem", "/dsa-sheet/premium/practice/0", "/dsa-sheet/premium/practice/:questionIndex", <DsaPracticePage />, { free: true, plus: false, pro: false }],
  ["free sheet", "/dsa-sheet", "/dsa-sheet", <DsaSheet />, { free: false, plus: false, pro: false }],
  ["free sheet problem", "/dsa-sheet/practice/10", "/dsa-sheet/practice/:questionIndex", <DsaPracticePage />, { free: false, plus: false, pro: false }],
  ["3rd company question", "/interview-prep/amazon/dsa/practice/2", "/interview-prep/:company/dsa/practice/:questionIndex", <DsaPracticePage />, { free: false, plus: false, pro: false }],
  ["4th company question", "/interview-prep/amazon/dsa/practice/3", "/interview-prep/:company/dsa/practice/:questionIndex", <DsaPracticePage />, { free: true, plus: false, pro: false }],
  ["4th SQL question", "/interview-prep/amazon/sql/practice/3", "/interview-prep/:company/sql/practice/:questionIndex", <SqlPracticePage />, { free: true, plus: false, pro: false }],
  ["readiness score", "/readiness", "/readiness", <Readiness />, { free: true, plus: false, pro: false }],
  ["company mode", "/company-prep", "/company-prep", <CompanyPrep />, { free: true, plus: false, pro: false }],
  ["planner", "/planner", "/planner", <Planner />, { free: true, plus: true, pro: false }],
  ["resume analyzer", "/resume", "/resume", <ResumeAnalyzer />, { free: true, plus: true, pro: false }],
];

const open = (url: string, route: string, page: React.ReactNode) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path={route} element={page} />
      </Routes>
    </MemoryRouter>,
  );

const settle = () => new Promise((r) => setTimeout(r, 30));

afterEach(() => {
  cleanup();
  server.down = false;
});

describe.each(["free", "plus", "pro"] as const)("%s student", (plan) => {
  it.each(PAGES)("%s", async (_name, url, route, page, locked) => {
    server.plans = who[plan];
    open(url, route, page);
    await settle();
    await waitFor(() => expect(screen.queryByText(/Checking your plan/)).toBeNull());
    expect(screen.queryAllByText(LOCK).length > 0).toBe(locked[plan]);
  });
});

it("keeps paid features locked when the plan check fails", async () => {
  server.plans = [];
  server.down = true;
  open("/readiness", "/readiness", <Readiness />);
  await settle();
  expect(screen.queryAllByText(LOCK).length).toBeGreaterThan(0);
});
