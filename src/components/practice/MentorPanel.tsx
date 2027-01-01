import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, Loader2, Lock, Mic, Send, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { apiFetch } from "@/lib/api-fetch";
import { usePlanAccess } from "@/lib/use-plan-access";
import { MENTOR_FREE } from "@/lib/prep-access";

/**
 * The mentor looks after a short pause, or in the middle of long typing, and speaks up by itself
 * when nothing has been typed for a while. GAP_MS is the least time between two looks.
 */
const PAUSE_MS = 4_000;
const TYPING_MS = 20_000;
const STUCK_MS = 30_000;
const GAP_MS = 10_000;

type Props = { question: string; problem?: string; language: string; code: string; starter: string; input?: string; result?: string };
type Line = { from: "mentor" | "you"; text: string };
type Recognition = { lang: string; onresult: (e: { results: { 0: { 0: { transcript: string } } } }) => void; onend: () => void; start: () => void };

const recognitionClass = () => {
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

// One player, so a new hint replaces the old one and the switch click can unlock sound for later.
const player = typeof Audio === "undefined" ? null : new Audio();
const SILENCE = "data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAwF0AAIC7AAACABAAZGF0YQIAAAAAAA==";
let spoken = 0; // goes up whenever speech is stopped, so a late voice is not played

function hush() {
  spoken += 1;
  player?.pause();
  window.speechSynthesis?.cancel();
}

/** Plays the hint in the natural voice; the browser's own voice is the backup. */
async function say(ttsText: string, displayText: string) {
  hush();
  const turn = spoken;
  try {
    const res = await apiFetch("/api/mentor-voice", { method: "POST" });
    const data = await res.json();
    if (turn !== spoken) return;
    if (!res.ok || !data.audio || !player) throw new Error("no voice");
    player.src = `data:audio/wav;base64,${data.audio}`;
    await player.play();
  } catch {
    if (turn === spoken) speak(ttsText, displayText);
  }
}

function speak(ttsText: string, displayText: string) {
  const synth = window.speechSynthesis;
  if (!synth) return;
  synth.cancel();
  const voices = synth.getVoices();
  const voice =
    voices.find((v) => v.lang.replace("_", "-") === "en-IN") ??
    voices.find((v) => v.lang.replace("_", "-").startsWith("en-"));
  const utterance = new SpeechSynthesisUtterance(displayText || ttsText);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? "en-IN";
  synth.speak(utterance);
}

export function MentorPanel(props: Props) {
  const { hasAccess, checking } = usePlanAccess();
  const [on, setOn] = useState(false);
  const [muted, setMuted] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState("");

  // Kept in refs so timers always read the latest code without restarting.
  const latest = useRef({ props, lines, muted });
  latest.current = { props, lines, muted };
  const inFlight = useRef(false);
  const lastLook = useRef(0);
  const seenCode = useRef("");

  const call = useCallback(async (mode: "watch" | "stuck" | "run" | "ask", message?: string) => {
    if (inFlight.current) return;
    inFlight.current = true;
    lastLook.current = Date.now();
    const { props: p, lines: said } = latest.current;
    seenCode.current = p.code;
    setBusy(true);
    setError("");
    try {
      const res = await apiFetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          message,
          question: p.question,
          problem: p.problem,
          language: p.language,
          code: p.code,
          input: p.input,
          result: p.result,
          history: said.filter((l) => l.from === "mentor").map((l) => l.text),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "The mentor is unavailable right now.");
        if (res.status === 429 || res.status === 402) setOn(false);
        return;
      }
      if (!data.say) return;
      setLines((list) => [...list, { from: "mentor", text: data.say }]);
      if (!latest.current.muted) void say(data.speak, data.say);
    } catch {
      setError("Network error. The mentor could not be reached.");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }, []);

  // When the unseen changes started, so typing without a break still gets a look.
  const typingSince = useRef(0);

  // Look after a pause in typing, only at code that changed.
  useEffect(() => {
    if (!on || props.code === seenCode.current || props.code === props.starter) {
      typingSince.current = 0;
      return;
    }
    const now = Date.now();
    typingSince.current ||= now;
    const wait = Math.max(Math.min(PAUSE_MS, typingSince.current + TYPING_MS - now), lastLook.current + GAP_MS - now);
    const timer = setTimeout(() => {
      typingSince.current = 0;
      if (!document.hidden) void call("watch");
    }, wait);
    return () => clearTimeout(timer);
  }, [on, props.code, props.starter, call]);

  // Stuck: nothing typed for a while. Once for each version of the code, so it does not nag.
  useEffect(() => {
    if (!on) return;
    const timer = setTimeout(() => {
      if (!document.hidden) void call("stuck");
    }, STUCK_MS);
    return () => clearTimeout(timer);
  }, [on, props.code, call]);

  // And right after every run.
  useEffect(() => {
    if (on && props.result) void call("run");
    // Switching the mentor on should not replay an old result.
  }, [props.result, call]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => hush, []);

  const ask = (text: string) => {
    const message = text.trim();
    if (!message || inFlight.current) return;
    setLines((list) => [...list, { from: "you", text: message }]);
    setDraft("");
    void call("ask", message);
  };

  const listen = () => {
    const Speech = recognitionClass();
    if (!Speech) return;
    hush();
    const recognition = new Speech();
    recognition.lang = "en-IN";
    recognition.onresult = (e) => setDraft(e.results[0][0].transcript);
    recognition.onend = () => {};
    recognition.start();
  };

  if (!MENTOR_FREE && checking) return null;
  if (!MENTOR_FREE && !hasAccess) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-primary/5 px-3 py-2">
        <p className="flex items-center gap-2 text-xs text-foreground">
          <Lock className="h-3.5 w-3.5 text-primary" /> AI Mentor watches your code and guides you by voice. Paid plan only.
        </p>
        <Button size="sm" variant="outline" asChild>
          <Link to="/#pricing">Unlock</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="shrink-0 border-t border-border bg-card">
      <div className="flex items-center gap-2 px-3 py-2">
        <Bot className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium text-foreground">AI Mentor</span>
        {busy && <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />}
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            aria-label={muted ? "Turn voice on" : "Mute voice"}
            onClick={() => {
              hush();
              setMuted((m) => !m);
            }}
            className="rounded p-1 text-muted-foreground hover:text-foreground"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <Switch
            checked={on}
            aria-label="AI Mentor on"
            onCheckedChange={(value) => {
              setOn(value);
              setError("");
              if (!value) return hush();
              // Playing from the click lets browsers allow the later hints.
              if (!player) return;
              player.src = SILENCE;
              player.play().catch(() => {});
            }}
          />
        </div>
      </div>
      {on && lines.length === 0 && <p className="px-3 pb-2 text-xs text-muted-foreground">Start writing your code—I'm following along right beside you.</p>}
      {!on && lines.length === 0 ? (
        <p className="px-3 pb-2 text-xs text-muted-foreground">
          Switch on and your code goes to our AI, which guides you without giving the answer. It can be wrong.
        </p>
      ) : (
        <div className="space-y-2 px-3 pb-3">
          <ul className="max-h-32 space-y-1.5 overflow-y-auto text-sm" aria-live="polite">
            {lines.map((line, i) => (
              <li key={i} ref={i === lines.length - 1 ? (el) => el?.scrollIntoView({ block: "nearest" }) : undefined}
                className={line.from === "you" ? "text-right text-muted-foreground" : "rounded-lg bg-primary/10 px-2.5 py-1.5 text-foreground"}>
                {line.text}
              </li>
            ))}
          </ul>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              ask(draft);
            }}
          >
            <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask your mentor" aria-label="Ask your mentor" maxLength={500} className="h-9" />
            {recognitionClass() && (
              <Button type="button" variant="outline" size="sm" aria-label="Speak your question" onClick={listen}>
                <Mic className="h-4 w-4" />
              </Button>
            )}
            <Button type="submit" size="sm" aria-label="Send" disabled={busy || !draft.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}
      {error && <p className="px-3 pb-2 text-xs text-destructive">{error}</p>}
    </div>
  );
}
