/**
 * Compiles and runs C, C++ and Java on Wandbox (https://wandbox.org), a free online compiler.
 * These languages cannot run in the browser, and running strangers' code on our own server
 * would put its keys at risk. The code and input are sent to Wandbox.
 */
import type { RunResult } from "@/lib/runCode";

export type CompiledLanguage = "c" | "cpp" | "java";

const ENDPOINT = "https://wandbox.org/api/compile.json";
const TIMEOUT_MS = 40_000;
const COMPILERS: Record<CompiledLanguage, { compiler: string; options?: string }> = {
  c: { compiler: "gcc-13.2.0-c", options: "-lm" },
  cpp: { compiler: "gcc-13.2.0", options: "-std=c++17" },
  java: { compiler: "openjdk-jdk-21+35" },
};

/** Wandbox saves Java as prog.java, where a public top-level class does not compile. */
export const prepareSource = (language: CompiledLanguage, code: string) =>
  language === "java" ? code.replace(/^([ \t]*)public[ \t]+((?:final[ \t]+|abstract[ \t]+)?(?:class|interface|enum|record)\b)/gm, "$1$2") : code;

type Reply = { status?: string; signal?: string; compiler_error?: string; program_output?: string; program_error?: string };

export function readReply(data: Reply): RunResult {
  const { status, signal, compiler_error = "", program_output = "", program_error = "" } = data;
  const logs = program_error ? [program_error.trim()] : [];
  if (signal) return { ok: false, error: `Program was stopped (${signal}). Check for an infinite loop or too much memory.`, logs };
  if (status !== "0") {
    const message = program_error || compiler_error || `Program exited with code ${status}`;
    return { ok: false, error: message.trim().slice(0, 4000), logs: [] };
  }
  const output = program_output.replace(/\n$/, "").slice(0, 20_000);
  return { ok: true, output, result: output, logs };
}

export async function runCompiled(language: CompiledLanguage, code: string, stdin: string): Promise<RunResult> {
  const { compiler, options } = COMPILERS[language];
  const fail = (error: string): RunResult => ({ ok: false, error, logs: [] });
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ compiler, code: prepareSource(language, code), stdin, "compiler-option-raw": options }),
      signal: abort.signal,
    });
    if (!res.ok) return fail("The compile service is busy. Wait a moment and run again.");
    return readReply(await res.json());
  } catch {
    return fail(
      abort.signal.aborted
        ? "No result after 40 seconds. Check for an infinite loop, or try again."
        : "Could not reach the compile service. Check your connection and try again.",
    );
  } finally {
    clearTimeout(timer);
  }
}
