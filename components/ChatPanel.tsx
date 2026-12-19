"use client";

/**
 * ChatPanel — slides in from the RIGHT, fixed to the viewport.
 *
 * Desktop (md+): pure push layout — no backdrop, content shifts via ShiftLayout.
 * Mobile  (<md): full-screen overlay with a dimming backdrop.
 *
 * Total width: 420 px main + 40 px decorative sidebar = 460 px
 * (matches PANEL_WIDTH in ShiftLayout.tsx)
 */

import { useEffect, useRef, useState } from "react";
import { useChatContext } from "./ChatContext";
import { EMAIL } from "@/lib/site";
import { HugeiconsIcon } from "@hugeicons/react";
import { InformationCircleIcon, RefreshIcon, Cancel01Icon, ArrowUp01Icon, SparklesIcon } from "@hugeicons/core-free-icons";

type Message = { role: "user" | "assistant"; content: string };

/* Discovery prompts: what he designs, expertise, featured work, philosophy. */
const STARTER_QUESTIONS = [
  { k: "01", label: "What I design",  q: "What does Kartikey design?" },
  { k: "02", label: "Expertise",      q: "What are Kartikey's main areas of expertise?" },
  { k: "03", label: "Featured work",  q: "Walk me through Kartikey's featured projects." },
  { k: "04", label: "Philosophy",     q: "What is Kartikey's design philosophy?" },
];

/* ── Icon helpers ────────────────────────────────── */
const IconInfo = () => (
  <HugeiconsIcon icon={InformationCircleIcon} size={14} strokeWidth={2} aria-hidden="true" />
);
const IconRefresh = () => (
  <HugeiconsIcon icon={RefreshIcon} size={14} strokeWidth={2} aria-hidden="true" />
);
const IconClose = () => (
  <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2} aria-hidden="true" />
);
const IconSend = () => (
  <HugeiconsIcon icon={ArrowUp01Icon} size={14} strokeWidth={2.4} color="currentColor" aria-hidden="true" />
);
const StarIcon = () => (
  <HugeiconsIcon icon={SparklesIcon} size={13} strokeWidth={1.5} color="#42c8b7" aria-hidden="true" />
);

/* ── Reply formatting ──────────────────────────────
   The model answers in light markdown. Only bold and list items are
   handled, as React nodes — no HTML is ever injected. */
function RichText({ text }: { text: string }) {
  const inline = (line: string) =>
    line.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**")
        ? <strong key={i} style={{ fontWeight: 600 }}>{part.slice(2, -2)}</strong>
        : part,
    );
  return (
    <>
      {text.split("\n").map((line, i) => {
        const item = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)$/);
        if (item) {
          return (
            <span key={i} style={{ display: "flex", gap: 8, marginTop: 4 }}>
              <span aria-hidden="true">–</span>
              <span>{inline(item[1])}</span>
            </span>
          );
        }
        return line.trim()
          ? <span key={i} style={{ display: "block", marginTop: i ? 6 : 0 }}>{inline(line)}</span>
          : null;
      })}
    </>
  );
}

/* ── Typing animation ────────────────────────────── */
function TypingDots() {
  return (
    <span className="inline-flex gap-1 items-center py-1">
      {["-0.32s", "-0.16s", "0s"].map((d, i) => (
        <span key={i} className="w-1.5 h-1.5 bg-[var(--ink-4)] rounded-full animate-bounce" style={{ animationDelay: d }} />
      ))}
    </span>
  );
}

const EASE = "cubic-bezier(0.72, 0, 0.28, 1)";

export default function ChatPanel() {
  const { open, closeChat } = useChatContext();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  /* Per-answer feedback. Kept on this page only; a thumbs-down opens a
     prefilled email so the wrong answer reaches Kartikey. */
  const [rated, setRated]       = useState<Record<number, "up" | "down">>({});
  const [isDesktop, setIsDesktop] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef       = useRef<HTMLInputElement>(null);

  /* Detect desktop */
  useEffect(() => {
    /* Matches the lg: breakpoint the nav and FAB switch at, so the
       push layout only engages once there is room beside a 420px panel. */
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  /* Auto-focus input on open */
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 420);
  }, [open]);

  /* Scroll to latest message */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text.trim() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);
    setMessages([...next, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (!res.ok || !res.body) {
        const info = await res.json().catch(() => null);
        throw new Error(info?.error ? `server:${info.error}` : "");
      }

      const reader  = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        const snap = accumulated;
        setMessages((prev) => {
          const updated = [...prev];
          updated[updated.length - 1] = { role: "assistant", content: snap };
          return updated;
        });
      }
    } catch (err) {
      const reason = err instanceof Error && err.message.startsWith("server:")
        ? err.message.slice(7)
        : "Sorry, something went wrong. Please try again.";
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { role: "assistant", content: reason };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  }

  /* ── Transition values ─────────────────────────── */
  const panelTranslate = open ? "translateX(0)" : "translateX(100%)";
  const transition     = `transform 0.4s ${EASE}`;

  return (
    <>
      {/* ── Mobile backdrop only — desktop uses push layout ── */}
      {!isDesktop && (
        <div
          onClick={closeChat}
          aria-hidden="true"
          style={{
            position:   "fixed",
            inset:      0,
            zIndex:     90,
            background: open ? "rgba(0,0,0,0.18)" : "transparent",
            backdropFilter: open ? "blur(16px) saturate(160%)" : "none",
            WebkitBackdropFilter: open ? "blur(16px) saturate(160%)" : "none",
            pointerEvents: open ? "auto" : "none",
            transition: `background 0.4s ${EASE}, backdrop-filter 0.4s ${EASE}`,
          }}
        />
      )}

      {/* ── Panel — fixed to right viewport edge ─────────── */}
      <div
        role="dialog"
        aria-label="KKEY.AI"
        aria-modal="true"
        style={{
          position:   "fixed",
          top:        0,
          right:      0,
          height:     "100dvh",                 /* stays above the mobile browser toolbar */
          zIndex:     100,
          display:    "flex",
          transform:  panelTranslate,
          transition,
          willChange: "transform",
        }}
      >
        {/* ── Main panel body ───────────────────────────── */}
        <div className="w-[420px] max-w-[calc(100vw-40px)] flex flex-col h-full" style={{
          background: "rgba(var(--bg-rgb),0.88)",
          backdropFilter: "blur(40px) saturate(200%)",
          WebkitBackdropFilter: "blur(40px) saturate(200%)",
          borderLeft: "0.5px solid rgba(var(--ink-rgb),0.08)",
          boxShadow: "-8px 0 32px rgba(0,0,0,0.06)",
        } as React.CSSProperties}>

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "0.5px solid rgba(var(--ink-rgb),0.08)" }}>
            <div className="flex items-center gap-2">
              <span className="kkey-title">KKEY<b>.AI</b></span>
              <span className="kkey-badge"><IconInfo />AI-generated, can be wrong</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => { setMessages([]); setInput(""); setRated({}); }}
                title="Clear conversation"
                className="text-[#b0b0b8] hover:text-[color:var(--ink-3)] transition-colors cursor-pointer"
              >
                <IconRefresh />
              </button>
              <button
                onClick={closeChat}
                title="Close KKEY.AI"
                aria-label="Close KKEY.AI"
                className="text-[color:var(--ink-3)] hover:text-[color:var(--ink)] transition-colors cursor-pointer"
              >
                <IconClose />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
            {messages.length === 0 ? (
              <div className="flex flex-col justify-end h-full pb-2">
                <p className="kkey-hello">Hi, I&apos;m KKEY.AI.<span>Kartikey&apos;s pocket guide. Pick a thread, or ask anything.</span></p>
                <div className="kkey-prompts">
                  {STARTER_QUESTIONS.map((s) => (
                    <button key={s.k} type="button" onClick={() => sendMessage(s.q)} className="kkey-prompt">
                      <span className="tnum">{s.k}</span>{s.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg, i) => {
                  const unsure = msg.role === "assistant" && /^i['’]m not sure/i.test(msg.content.trim());
                  const done = msg.role === "assistant" && msg.content && !(loading && i === messages.length - 1);
                  const question = messages[i - 1]?.content ?? "";
                  return (
                  <div key={i} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                        msg.role === "user" ? "" : "text-[color:var(--ink-2)]"
                      }`}
                      style={msg.role === "user"
                        /* text follows the accent: --on-heat is the readable colour for whatever --heat is */
                        ? { background: "var(--heat)", color: "var(--on-heat)" }
                        : { background: "rgba(var(--surface-rgb),0.82)", backdropFilter: "blur(20px) saturate(160%)", WebkitBackdropFilter: "blur(20px) saturate(160%)", border: "0.5px solid rgba(var(--ink-rgb),0.07)", boxShadow: "0 2px 8px rgba(0,0,0,0.05), inset 0 1px 0 rgba(var(--surface-rgb),0.8)" }
                      }
                    >
                      {unsure && <span className="kkey-unsure">Not sure</span>}
                      {msg.content ? <RichText text={msg.content} /> : <><TypingDots /><span className="sr-only">KKEY.AI is writing</span></>}
                    </div>
                    {done && (
                      <div className="kkey-meta">
                        <span>AI-generated</span>
                        {unsure ? (
                          <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Question from your portfolio")}&body=${encodeURIComponent(question)}`}>Ask Kartikey instead</a>
                        ) : rated[i] ? (
                          <span role="status">
                            {rated[i] === "up" ? "Thanks for the feedback" : (
                              <>Thanks. <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("KKEY.AI got this wrong")}&body=${encodeURIComponent(`Question: ${question}\n\nAnswer: ${msg.content}\n\nWhat was wrong:`)}`}>Tell Kartikey what was wrong</a></>
                            )}
                          </span>
                        ) : (
                          <span className="kkey-rate" role="group" aria-label="Was this answer right?">
                            <button type="button" onClick={() => setRated((r) => ({ ...r, [i]: "up" }))} >Helpful</button>
                            <button type="button" onClick={() => setRated((r) => ({ ...r, [i]: "down" }))} >Wrong answer</button>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input */}
          <div className="px-4 pt-2" style={{ background: "transparent", paddingBottom: "max(20px, env(safe-area-inset-bottom))" }}>
            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
              className="flex items-center gap-2 rounded-xl px-4 py-3"
              style={{
                background: "rgba(var(--surface-rgb),0.82)",
                backdropFilter: "blur(20px) saturate(160%)",
                WebkitBackdropFilter: "blur(20px) saturate(160%)",
                border: "0.5px solid rgba(var(--ink-rgb),0.08)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.06), inset 0 1px 0 rgba(var(--surface-rgb),0.6)",
              } as React.CSSProperties}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Kartikey..."
                disabled={loading}
                className="chat-input flex-1 text-[13px] bg-transparent outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-25 transition-opacity shrink-0 cursor-pointer"
                style={{ background: "var(--heat)", color: "var(--on-heat)" }}
              >
                <IconSend />
              </button>
            </form>
          </div>
        </div>

      </div>
    </>
  );
}
