/** Runs user JavaScript off the main thread so an infinite loop can be terminated. */
self.onmessage = (event: MessageEvent<{ code: string; input: unknown }>) => {
  const logs: string[] = [];
  const capture = (...args: unknown[]) => {
    if (logs.length < 200) {
      logs.push(args.map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a))).join(" "));
    }
  };
  console.log = console.warn = console.error = capture;

  try {
    const fn = new Function(
      "input",
      `${event.data.code}
      if (typeof solve !== "function") throw new Error("No function named 'solve' found. Define: function solve(input) { ... }");
      return solve(input);`,
    );
    const value = fn(event.data.input);
    const result =
      value === undefined ? "undefined" : typeof value === "object" ? JSON.stringify(value) : String(value);
    self.postMessage({ ok: true, output: result, result, logs });
  } catch (err) {
    self.postMessage({ ok: false, error: err instanceof Error ? err.message : String(err), logs });
  }
};
