import { useState, useRef, useEffect, useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { cpp } from "@codemirror/lang-cpp";
import { java } from "@codemirror/lang-java";
import { StreamLanguage } from "@codemirror/language";
import { c } from "@codemirror/legacy-modes/mode/clike";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Code2, Play, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { runCodeInBrowser, runPythonInBrowser, type RunResult } from "@/lib/runCode";
import { runCompiled, type CompiledLanguage } from "@/lib/run-compiled";
import { MentorPanel } from "@/components/practice/MentorPanel";

const DEFAULT_STUBS: Record<string, string> = {
  javascript: `// "input" is your test input, already parsed from JSON.
function solve(input) {
  // your code
  return;
}
`,
  python: `# "input" is your test input, already parsed from JSON.
def solve(input):
    # your code
    pass
`,
  typescript: `// "input" is your test input, already parsed from JSON.
function solve(input: any): unknown {
  // your code
  return;
}
`,
  java: `// Read the input, solve, and print your answer.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();

        // your code

        System.out.println(Arrays.toString(nums));
    }
}
`,
  cpp: `// Read the input, solve, and print your answer.
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> nums(n);
    for (int &x : nums) cin >> x;

    // your code

    for (int x : nums) cout << x << " ";
    cout << endl;
}
`,
  c: `// Read the input, solve, and print your answer.
#include <stdio.h>

int main(void) {
    int n, nums[1000];
    if (scanf("%d", &n) != 1 || n > 1000) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);

    // your code

    for (int i = 0; i < n; i++) printf("%d ", nums[i]);
    printf("\\n");
    return 0;
}
`,
};

const LANGUAGE_OPTIONS = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "c", label: "C" },
] as const;

type LangId = (typeof LANGUAGE_OPTIONS)[number]["value"];

/** These are whole programs that read standard input; the others define solve(). */
const isCompiled = (language: LangId): language is CompiledLanguage => language === "c" || language === "cpp" || language === "java";
const LANGUAGE_KEY = "bv-code-language";
const draftKey = (question: string, language: LangId) => `bv-code:${language}:${question}`;

/** Drafts stay in this browser; a blocked storage just means they are not kept. */
function stored(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function store(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}
const startingCode = (question: string, language: LangId) => stored(draftKey(question, language)) ?? DEFAULT_STUBS[language];

export type DsaCodeEditorProps = {
  question: string;
  /** JSON to start the test input with, taken from the first example. */
  sample?: string;
  /** Full problem text, so the mentor knows what is being solved. */
  problem?: string;
  className?: string;
};

export function DsaCodeEditor({ question, problem, sample, className }: DsaCodeEditorProps) {
  const [language, setLanguage] = useState<LangId>(() => {
    const saved = stored(LANGUAGE_KEY) as LangId | null;
    return saved && saved in DEFAULT_STUBS ? saved : "javascript";
  });
  const [code, setCode] = useState(() => startingCode(question, language));
  const [jsonInput, setJsonInput] = useState(question === "Two Sum" ? "[[2, 7, 11, 15], 9]" : (sample ?? ""));
  const [textInput, setTextInput] = useState("4\n2 7 11 15");
  const compiled = isCompiled(language);
  const testInput = compiled ? textInput : jsonInput;
  const setTestInput = compiled ? setTextInput : setJsonInput;
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showOutput, setShowOutput] = useState(true);
  const outputSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (runResult && outputSectionRef.current) {
      outputSectionRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [runResult]);

  const extensions = useMemo(() => {
    if (language === "python") return [python()];
    if (language === "typescript") return [javascript({ typescript: true })];
    if (language === "javascript") return [javascript()];
    if (language === "java") return [java()];
    if (language === "cpp") return [cpp()];
    if (language === "c") return [StreamLanguage.define(c)];
    return [javascript()];
  }, [language]);

  const handleEditorChange = (value: string) => {
    setCode(value);
    store(draftKey(question, language), value);
  };

  const handleLanguageChange = (val: string) => {
    const next = val as LangId;
    setLanguage(next);
    setCode(startingCode(question, next));
    setRunResult(null);
    store(LANGUAGE_KEY, next);
  };

  const resetToStub = () => {
    setCode(DEFAULT_STUBS[language]);
    store(draftKey(question, language), null);
  };

  const handleRun = async () => {
    if (isRunning) return;
    setRunResult(null);
    setShowOutput(true);
    setIsRunning(true);
    try {
      setRunResult(
        isCompiled(language)
          ? await runCompiled(language, code, testInput)
          : language === "python"
          ? await runPythonInBrowser(code, testInput)
          : await runCodeInBrowser(code, testInput, language === "typescript"),
      );
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div
      className={cn("flex flex-col overflow-hidden rounded-xl border-2 border-border bg-card", className)}
      onKeyDownCapture={(e) => {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
          e.preventDefault();
          void handleRun();
        }
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-border bg-muted/40 shrink-0">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Code practice</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="default"
            size="sm"
            className="h-8 text-xs gap-1.5"
            onClick={handleRun}
            disabled={isRunning}
            title="Ctrl/Cmd + Enter"
          >
            <Play className="h-3.5 w-3.5" />
            {isRunning ? "Running…" : "Run"}
          </Button>
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="w-[130px] h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={resetToStub}>
            Reset template
          </Button>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="h-[360px] lg:h-auto lg:min-h-[180px] lg:flex-1">
          <CodeMirror
            value={code}
            height="100%"
            theme="dark"
            extensions={extensions}
            onChange={handleEditorChange}
            basicSetup={{
              lineNumbers: true,
              foldGutter: false,
              highlightActiveLine: true,
              highlightSelectionMatches: false,
              bracketMatching: true,
              closeBrackets: true,
              autocompletion: false,
            }}
            className="h-full text-sm [&_.cm-editor]:h-full"
          />
        </div>

        <MentorPanel
          question={question}
          problem={problem}
          language={language}
          code={code}
          starter={DEFAULT_STUBS[language]}
          input={testInput}
          result={
            runResult
              ? ("error" in runResult ? `Error: ${runResult.error}` : `Output: ${runResult.output}`) + (runResult.logs.length ? `\nPrinted: ${runResult.logs.join(" ")}` : "")
              : undefined
          }
        />

        {/* Test input + Output */}
        <div ref={outputSectionRef} className="shrink-0 border-t border-border bg-muted/20 lg:max-h-[45%] lg:overflow-y-auto">
          <button
            type="button"
            className="flex items-center gap-2 w-full px-3 py-2 text-left text-sm font-medium text-foreground hover:bg-muted/40 transition-colors"
            onClick={() => setShowOutput((v) => !v)}
          >
            {showOutput ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            Test input & Output
          </button>
          {showOutput && (
            <div className="px-3 pb-3 pt-0 space-y-2">
              <div>
                <label className="text-xs text-muted-foreground block mb-1">
                  {compiled ? (
                    "Input your program reads (stdin)"
                  ) : (
                    <>
                      Test input (JSON). Your <code className="bg-muted px-1 rounded">solve</code> function receives it.
                    </>
                  )}
                </label>
                <textarea
                  className="w-full h-16 rounded border border-border bg-background px-2.5 py-2 text-xs font-mono resize-y focus:outline-none focus:ring-2 focus:ring-ring"
                  value={testInput}
                  onChange={(e) => setTestInput(e.target.value)}
                  placeholder={compiled ? "Type the input here" : "e.g. [1, 2, 3] or {\"nums\":[2,7],\"target\":9}"}
                  spellCheck={false}
                />
              </div>
              {runResult && (
                <div className="space-y-1.5">
                  {(() => {
                    const isUndefinedOutput =
                      runResult.ok &&
                      (runResult.output === "undefined" ||
                        runResult.output === "null" ||
                        runResult.output.trim() === "");
                    return (
                      <>
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded",
                              !runResult.ok
                                ? "bg-destructive/15 text-destructive"
                                : isUndefinedOutput
                                  ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                                  : "bg-green-500/15 text-green-700 dark:text-green-400",
                            )}
                          >
                            {!runResult.ok
                              ? "✗ Error"
                              : isUndefinedOutput
                                ? compiled ? "No output" : "No return value"
                                : "✓ Success"}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {runResult.ok ? "Output:" : "Message:"}
                          </span>
                        </div>
                        <pre
                          className={cn(
                            "rounded border p-2.5 text-xs font-mono overflow-auto max-h-32",
                            runResult.ok
                              ? "border-border bg-background text-foreground"
                              : "border-destructive/50 bg-destructive/10 text-destructive",
                          )}
                        >
                          {runResult.ok
                            ? runResult.output || "undefined"
                            : "error" in runResult ? runResult.error : ""}
                          {isUndefinedOutput && (
                            <span className="block mt-2 text-muted-foreground border-t border-border pt-2">
                              {compiled ? "Print your answer to see it here." : "Implement solve() and return the result for your test input."}
                            </span>
                          )}
                          {runResult.logs.length > 0 && (
                            <span className="block mt-2 text-muted-foreground border-t border-border pt-2">
                              {compiled ? "stderr" : "console"}: {runResult.logs.join(" ")}
                            </span>
                          )}
                        </pre>
                      </>
                    );
                  })()}
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                {compiled
                  ? isRunning
                    ? "Compiling and running. This can take up to 20 seconds."
                    : "Runs on wandbox.org, a free online compiler: your code and input are sent there, so do not put anything private in them. Ctrl/Cmd + Enter to run."
                  : language === "python" && isRunning
                    ? "Running Python in your browser. The first run downloads it, which can take a while."
                    : "Runs in your browser. Ctrl/Cmd + Enter to run. Your code is saved on this device."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
