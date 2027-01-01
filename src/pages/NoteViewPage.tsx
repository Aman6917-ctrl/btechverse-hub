import { useState, useEffect, useRef } from "react";
import { track } from "@/lib/analytics";
import { useSearchParams, Link } from "react-router-dom";
import { Bot, User, Send, Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api-fetch";
import { getSignedUrl } from "@/lib/signed-url";

type ChatMsg = { type: "user" | "bot"; message: string };

const NOTE_CONTEXT_SYSTEM =
  "You are an in-app study assistant. The user is viewing a PDF note, but you cannot see the file itself. Never claim to have read it. If they ask about a specific part, ask them to paste that text, then explain it. Keep answers concise and in clear, well-structured English.";

const PENDING_KEY_PREFIX = "noteView_";

export default function NoteViewPage() {
  const [searchParams] = useSearchParams();
  const pendingToken = searchParams.get("pending") || "";
  const rawUrl = searchParams.get("url") || "";
  const [viewTitle, setViewTitle] = useState(() => searchParams.get("title") || "Note");
  const [viewSubject, setViewSubject] = useState(() => searchParams.get("subject") || "");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [pdfIframeLoaded, setPdfIframeLoaded] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>(() => [
    {
      type: "bot",
      message: `I'm your AI study companion for "${searchParams.get("title") || "Note"}"${searchParams.get("subject") ? ` (${searchParams.get("subject")})` : ""}. Ask me anything about this topic.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void track("note_view");
  }, []);

  useEffect(() => {
    if (!pendingToken || typeof localStorage === "undefined") return;
    try {
      const key = `${PENDING_KEY_PREFIX}${pendingToken}`;
      let raw = localStorage.getItem(key);
      if (!raw) raw = sessionStorage.getItem(key);
      if (!raw) {
        setPdfError("Your session has expired. Please return and click View again.");
        return;
      }
      const data = JSON.parse(raw) as { url?: string; fileUrl?: string; title?: string; subject?: string };
      if (data.url || data.fileUrl) {
        if (data.url) setPdfUrl(data.url);
        else {
          getSignedUrl(data.fileUrl!)
            .then(setPdfUrl)
            .catch((err) => setPdfError(err instanceof Error ? err.message : "Unable to load the document."));
        }
        setViewTitle(data.title ?? "Note");
        setViewSubject(data.subject ?? "");
        setMessages([
          { type: "bot", message: `I'm your AI study companion for "${data.title ?? "Note"}"${data.subject ? ` (${data.subject})` : ""}. Ask me anything about this topic.` },
        ]);
      } else {
        setPdfError("Invalid session. Please return and click View again.");
      }
    } catch {
      setPdfError("Invalid session. Please return and click View again.");
    }
  }, [pendingToken]);

  useEffect(() => {
    if (!pendingToken || !pdfIframeLoaded || !pdfUrl) return;
    const key = `${PENDING_KEY_PREFIX}${pendingToken}`;
    try {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  }, [pendingToken, pdfIframeLoaded, pdfUrl]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (pdfUrl !== null) return;
    if (pendingToken) return;
    if (!rawUrl) {
      setPdfError("No document URL");
      return;
    }
    let cancelled = false;
    setPdfError(null);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);
    apiFetch(`/api/presign?url=${encodeURIComponent(rawUrl)}`, {
      signal: controller.signal,
    })
      .then((res) => res.json().catch(() => ({})))
      .then((data) => {
        if (cancelled) return;
        if (data.url) {
          setPdfIframeLoaded(false);
          setPdfUrl(data.url);
        } else setPdfError(data.error || "Could not load PDF");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err?.name === "AbortError") {
          setPdfError("This document is taking longer than expected to load. Please retry or download it to view offline.");
        } else {
          setPdfError(
            "Unable to load the document right now. Please try again shortly."
          );
        }
      })
      .finally(() => clearTimeout(timeoutId));
    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [rawUrl, pendingToken, pdfUrl]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setMessages((prev) => [...prev, { type: "user", message: text }]);
    setLoading(true);

    const chatHistory = messages
      .concat([{ type: "user", message: text }])
      .map((m) => ({
        role: (m.type === "user" ? "user" : "assistant") as "user" | "assistant",
        content: m.message,
      }));

    try {
      const res = await apiFetch(`/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: NOTE_CONTEXT_SYSTEM },
            ...chatHistory,
          ],
          max_tokens: 600,
          temperature: 0.7,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          { type: "bot", message: `Error: ${data.error || "Could not get response"}` },
        ]);
        return;
      }
      setMessages((prev) => [...prev, { type: "bot", message: data.content ?? "No response." }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { type: "bot", message: "Network error. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="flex items-center gap-3 px-4 py-2 border-b border-border bg-card shrink-0">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/#branches">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Link>
        </Button>
        <span className="text-sm font-medium truncate flex-1" title={viewTitle}>
          {viewTitle}
        </span>
      </header>

      <div className="flex-1 flex min-h-0">
        {/* Left: PDF – zyada jagah */}
        <div className="w-[72%] min-w-0 border-r border-border flex flex-col bg-muted/20">
          {pdfError && (
            <div className="p-4 text-center text-destructive text-sm">{pdfError}</div>
          )}
          {!pdfUrl && !pdfError && (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-sm">Loading document…</p>
              <p className="text-xs max-w-[260px] text-center">If this takes too long, please refresh the page or go back and try again.</p>
            </div>
          )}
          {pdfUrl && (
            <div className="relative w-full h-full min-h-0">
              {!pdfIframeLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-muted/20 z-10">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-sm text-muted-foreground">Loading PDF…</p>
                </div>
              )}
              <iframe
                src={pdfUrl}
                title={viewTitle}
                className="w-full h-full min-h-0 border-0"
                onLoad={() => setPdfIframeLoaded(true)}
              />
            </div>
          )}
        </div>

        {/* Right: Assistant */}
        <div className="w-[28%] flex flex-col min-w-[280px] bg-muted/20 border-l border-border shadow-sm">
          <div className="px-4 py-3 border-b border-border bg-card flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Assistant</p>
              <p className="text-xs text-muted-foreground">
                {loading ? "Replying…" : "Ask about this note"}
              </p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${msg.type === "user" ? "justify-end" : ""}`}
              >
                {msg.type === "bot" && (
                  <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm ${
                    msg.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border text-foreground"
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-snug">{msg.message}</p>
                </div>
                {msg.type === "user" && (
                  <div className="w-8 h-8 rounded-lg bg-muted border border-border flex items-center justify-center shrink-0 mt-0.5">
                    <User className="h-4 w-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="rounded-xl px-3.5 py-2.5 bg-card border border-border">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-4 border-t border-border bg-card"
          >
            <div className="flex gap-2 rounded-xl border border-input bg-background overflow-hidden focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/20 transition-colors">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a question…"
                disabled={loading}
                className="flex-1 px-3.5 py-2.5 text-sm focus:outline-none placeholder:text-muted-foreground min-w-0"
              />
              <Button
                type="submit"
                disabled={loading}
                className="shrink-0 h-9 w-9 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
