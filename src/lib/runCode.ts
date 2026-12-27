/**
 * Run user code in the browser: JavaScript, TypeScript and Python.
 * Expects code to define a function `solve` that we call with parsed input.
 */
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

const PY_LOAD_TIMEOUT_MS = 90_000;
const PY_RUN_TIMEOUT_MS = 10_000;

// Kept between runs, so Python is only loaded the first time.
let python: Worker | undefined;

/** Run Python in the browser. An endless loop is stopped by throwing the worker away. */
export function runPythonInBrowser(code: string, inputJson: string): Promise<RunResult> {
  const input = inputJson.trim() || "null";
  try {
    JSON.parse(input);
  } catch {
    return Promise.resolve({ ok: false, error: "Invalid JSON in test input", logs: [] });
  }

  const worker = (python ??= new Worker(new URL("./pyRunner.worker.ts", import.meta.url), { type: "module" }));
  return new Promise((resolve) => {
    let timer: ReturnType<typeof setTimeout>;
    const finish = (result: RunResult, discard = false) => {
      clearTimeout(timer);
      if (discard) {
        worker.terminate();
        python = undefined;
      }
      resolve(result);
    };
    const limit = (ms: number, error: string) => {
      clearTimeout(timer);
      timer = setTimeout(() => finish({ ok: false, error, logs: [] }, true), ms);
    };
    limit(PY_LOAD_TIMEOUT_MS, "Python took too long to load. Check your connection and try again.");
    worker.onmessage = ({ data }) => {
      if (data.type === "ready") return limit(PY_RUN_TIMEOUT_MS, "Time limit exceeded (10s). Check for an infinite loop.");
      finish(data as RunResult);
    };
    worker.onerror = (event) => finish({ ok: false, error: event.message || "Could not run code", logs: [] }, true);
    worker.postMessage({ code, input });
  });
}
