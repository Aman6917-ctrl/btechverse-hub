/**
 * Runs user Python in the browser with Pyodide (CPython compiled to WebAssembly).
 * The engine is downloaded once from jsDelivr; the code itself never leaves the device.
 */
const BASE = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/";

type Pyodide = {
  globals: { get: (name: string) => () => PyGlobals };
  setStdout: (o: { batched: (line: string) => void }) => void;
  setStderr: (o: { batched: (line: string) => void }) => void;
  runPythonAsync: (code: string, options: { globals: PyGlobals }) => Promise<unknown>;
};
type PyGlobals = { set: (name: string, value: string) => void; destroy: () => void };

let engine: Promise<Pyodide> | undefined;
const load = () =>
  (engine ??= import(/* @vite-ignore */ `${BASE}pyodide.mjs`).then((m) => m.loadPyodide({ indexURL: BASE })));

self.onmessage = async (event: MessageEvent<{ code: string; input: string }>) => {
  let pyodide: Pyodide;
  try {
    pyodide = await load();
  } catch {
    engine = undefined;
    self.postMessage({ type: "result", ok: false, error: "Could not load Python. Check your connection and try again.", logs: [] });
    return;
  }
  self.postMessage({ type: "ready" });

  const logs: string[] = [];
  const capture = (line: string) => {
    if (logs.length < 200) logs.push(line);
  };
  pyodide.setStdout({ batched: capture });
  pyodide.setStderr({ batched: capture });

  // A fresh namespace per run, so an old solve() cannot answer for the new code.
  const globals = pyodide.globals.get("dict")();
  try {
    globals.set("__input_json", event.data.input);
    await pyodide.runPythonAsync(event.data.code, { globals });
    const output = String(
      await pyodide.runPythonAsync(
        [
          "import json as __json",
          'if not callable(globals().get("solve")):',
          '    raise Exception("No function named solve found. Define: def solve(input): ...")',
          "__json.dumps(solve(__json.loads(__input_json)), default=list)",
        ].join("\n"),
        { globals },
      ),
    );
    self.postMessage({ type: "result", ok: true, output, result: output, logs });
  } catch (err) {
    // The last lines of a traceback carry the actual error.
    const message = err instanceof Error ? err.message : String(err);
    self.postMessage({ type: "result", ok: false, error: message.trim().split("\n").slice(-4).join("\n"), logs });
  } finally {
    globals.destroy();
  }
};
