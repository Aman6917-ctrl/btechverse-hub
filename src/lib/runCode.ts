/**
 * Run user code in the browser (JS/TS) or via API (Python).
 * Expects code to define a function `solve` that we call with parsed input.
 */
import { apiFetch } from "@/lib/api-fetch";

const RUN_TIMEOUT_MS = 5000;

export type RunResult =
  | { ok: true; output: string; result: string; logs: string[] }
  | { ok: false; error: string; logs: string[] };

/** Run JavaScript or TypeScript in a background worker; killed after the time limit. */
export async function runCodeInBrowser(code: string, inputJson: string, isTypeScript = false): Promise<RunResult> {
  let input: unknown;
  const trimmed = inputJson.trim();
  if (trimmed !== "") {
    try {
      input = JSON.parse(trimmed);
    } catch {
      return { ok: false, error: "Invalid JSON in test input", logs: [] };
    }
  }

  let source = code;
  if (isTypeScript) {
    try {
      const { transform } = await import("sucrase");
      source = transform(code, { transforms: ["typescript"] }).code;
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : String(err), logs: [] };
    }
  }

  return new Promise((resolve) => {
    const worker = new Worker(new URL("./jsRunner.worker.ts", import.meta.url), { type: "module" });
    const finish = (result: RunResult) => {
      clearTimeout(timer);
      worker.terminate();
      resolve(result);
    };
    const timer = setTimeout(
      () => finish({ ok: false, error: "Time limit exceeded (5s). Check for an infinite loop.", logs: [] }),
      RUN_TIMEOUT_MS,
    );
    worker.onmessage = (event: MessageEvent<RunResult>) => finish(event.data);
    worker.onerror = (event) => finish({ ok: false, error: event.message || "Could not run code", logs: [] });
    worker.postMessage({ code: source, input });
  });
}

/** Run Python/Java/C++/C via API (server must implement POST /api/run-code) */
export async function runCodeOnServer(
  code: string,
  inputJson: string,
  language: "python" | "java" | "cpp" | "c",
): Promise<RunResult> {
  const trimmed = inputJson.trim();
  let input: unknown = undefined;
  if (trimmed !== "") {
    try {
      input = JSON.parse(trimmed);
    } catch {
      return { ok: false, error: "Invalid JSON in test input", logs: [] };
    }
  }
  try {
    const res = await apiFetch(`/api/run-code`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language, code, input }),
    });
    const data = await res.json();
    if (!res.ok) {
      return { ok: false, error: data.error || "Server error", logs: data.logs || [] };
    }
    if (data.error) {
      return { ok: false, error: data.error, logs: data.logs || [] };
    }
    return {
      ok: true,
      output: data.output ?? String(data.result ?? ""),
      result: data.result != null ? String(data.result) : "",
      logs: data.logs || [],
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { ok: false, error: msg, logs: [] };
  }
}
