import { motion } from "framer-motion";
import { Send, Bot, Sparkles, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { LoginRequiredModal } from "@/components/LoginRequiredModal";
import { apiFetch } from "@/lib/api-fetch";

const QUICK_QUESTIONS = [
  "Binary search samjhao",
  "Linked list kya hai?",
  "OSI model",
  "SQL joins",
  "Pointers in C",
];

type Message = { role: "user" | "assistant"; content: string };

const GREETING: Message = {
  role: "assistant",
  content:
    "Hi, I’m Btechverse Study Buddy. Drop any topic (DSA, DBMS, OS, anything) and I’ll explain it in simple language.",
};

const EXPLAIN_MORE_PROMPT =
  "I still didn't get it. Please explain the same thing again in simpler English with more real-world examples.";

export function AIAssistantSection() {
  const { user } = useAuth();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [loading, setLoading] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    setInput("");
    const userMsg: Message = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    const chatHistory = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const res = await apiFetch(`/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistory,
          system: "Always answer in English only. If the user says they didn't get it, explain again in simpler English with real-world examples—still in English only.",
          max_tokens: 800,
          temperature: 0.7,
        }),
      });

      const data = await res.json().catch(() => ({}));

      const errMsg = data.error || (!res.ok ? "Something went wrong." : null);
      const content = data.content ?? (errMsg ? null : "No response.");

      if (errMsg) {
        setMessages((prev) => [...prev, { role: "assistant", content: `Sorry — ${errMsg}` }]);
        return;
      }

      setMessages((prev) => [...prev, { role: "assistant", content: content || "No response." }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Network error. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const lastMsg = messages[messages.length - 1];
  const showExplainMore =
    !loading &&
    messages.length > 1 &&
    lastMsg.role === "assistant" &&
    lastMsg.content !== GREETING.content &&
    !lastMsg.content.startsWith("Sorry") &&
    !lastMsg.content.startsWith("Network error");

  return (
    <section id="ai-assistant" className="py-20 md:py-24">
      <div className="container">
       <div className="dark relative overflow-hidden rounded-[2rem] border border-border bg-background px-6 py-14 text-foreground md:px-14 md:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="aurora-a absolute -left-20 -top-24 h-[26rem] w-[26rem] rounded-full bg-primary/30 blur-[110px]" />
          <div className="aurora-b absolute -bottom-32 right-0 h-[24rem] w-[24rem] rounded-full bg-emerald-400/20 blur-[110px]" />
          <div className="absolute inset-0 bg-grid bg-fade-mask opacity-[0.15]" />
        </div>
        <div className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
          >
            <span className="eyebrow">Study Buddy</span>
            <h2 className="section-title mt-4">Kuch samajh nahi aa raha? <span className="font-serif font-normal italic text-primary">Pooch le.</span></h2>
            <p className="section-lead">
              Skip the long Google digs. Ask in simple language, Hinglish or English, and get answers that actually stick.
            </p>

            <p className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">Try asking</p>
            <div className="flex flex-wrap gap-2">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  disabled={loading}
                  className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-foreground shadow-xs transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
              <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Sparkles className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">Btechverse Study Buddy</p>
                  <p className="text-xs text-muted-foreground">Explains like a senior</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <span className={`h-1.5 w-1.5 rounded-full ${loading ? "animate-pulse bg-accent" : "bg-primary"}`} />
                  {loading ? "Thinking" : "Online"}
                </span>
              </div>

              <div
                ref={messagesContainerRef}
                className="max-h-[420px] min-h-[320px] space-y-4 overflow-y-auto bg-muted/30 p-5"
                aria-live="polite"
              >
                {messages.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                    {msg.role === "assistant" && (
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "rounded-2xl rounded-br-md bg-primary text-primary-foreground"
                          : "rounded-2xl rounded-bl-md border border-border bg-card text-foreground shadow-xs"
                      }`}
                    >
                      <p className="whitespace-pre-line">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {showExplainMore && (
                  <div className="flex gap-3">
                    <div className="h-7 w-7 shrink-0" />
                    <button
                      type="button"
                      onClick={() => send(EXPLAIN_MORE_PROMPT)}
                      className="max-w-[85%] rounded-2xl border border-primary/30 bg-primary/5 px-4 py-2.5 text-left text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                    >
                      Still unclear? Explain in simpler English with real examples
                    </button>
                  </div>
                )}
                {loading && (
                  <div className="flex gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="rounded-2xl rounded-bl-md border border-border bg-card px-4 py-3 shadow-xs">
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="border-t border-border bg-card p-4"
              >
                <div className="flex items-center gap-2 rounded-full border border-input bg-background py-1.5 pl-5 pr-1.5 transition-shadow focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask anything about your syllabus..."
                    aria-label="Ask Study Buddy"
                    disabled={loading}
                    className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    aria-label="Send"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
       </div>
      </div>

      <LoginRequiredModal open={showLoginModal} onOpenChange={setShowLoginModal} redirect="/#ai-assistant" />
    </section>
  );
}
