"use client";

import { cssMs } from "@/lib/css-ms";
import { useRef, useState } from "react";
import { EMAIL } from "@/lib/site";
import { Check } from "@/components/Progress";
import SwapText from "@/components/SwapText";

const MONO = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

/* Parkinson's law: the shortest path to a useful first message. One tap
   picks the reason for writing, fills the subject and turns the message
   prompt into a specific question. Everything stays editable. */
const INTENTS = [
  { id: "role",    label: "A full-time role",    subject: "Senior Product Designer role", hint: "The team, the product, and what this role would own." },
  { id: "project", label: "A project",           subject: "Design project enquiry",       hint: "What you are building, where it is stuck, and the timeline." },
  { id: "talk",    label: "Mentoring or a talk", subject: "Mentoring / speaking",         hint: "The audience, the topic, and a date if you have one." },
  { id: "hello",   label: "Just saying hello",   subject: "Hello",                        hint: "Anything — a question about a case study is a good start." },
] as const;

/* There is no mail service behind this site, so the form does the honest
   thing: it validates, then hands a finished draft to the visitor's own
   mail app. It never claims a message was delivered — only that the draft
   was opened. Swap `send` for a real endpoint when one exists. */
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);
  const [busy, setBusy] = useState(false);
  const [intent, setIntent] = useState<string | null>(null);
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");

  /* For people who write from a webmail tab, not a mail app */
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    window.setTimeout(() => setCopied(""), 4000);
  }
  const subject = useRef<HTMLInputElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const hint = INTENTS.find((i) => i.id === intent)?.hint ?? "What you have in mind, in a sentence or two.";

  function pick(i: (typeof INTENTS)[number]) {
    const on = intent !== i.id;
    setIntent(on ? i.id : null);
    if (subject.current && on) {
      subject.current.value = i.subject;
      setErrors((e) => ({ ...e, subject: undefined }));
    }
    if (on) message.current?.focus();
  }

  /* transitions.dev · Error state shake (12): replay the shake on every
     field that failed. The error text itself stays until it is fixed. */
  function shake(form: HTMLFormElement, names: string[]) {
    const ms = cssMs("--shake-dur-a", 80) * 2 + cssMs("--shake-dur-b", 60) * 2;
    names.forEach((n) => {
      const el = form.querySelector<HTMLElement>(`.t-input[data-field="${n}"]`);
      if (!el) return;
      el.classList.remove("is-shaking");
      void el.offsetWidth; // force reflow so the shake replays
      el.classList.add("is-shaking");
      window.setTimeout(() => el.classList.remove("is-shaking"), ms + 20);
    });
  }

  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("company")) return;                       // honeypot: bots fill it, people never see it

    const v = (k: string) => String(f.get(k) ?? "").trim();
    const next: Errors = {};
    if (!v("name"))    next.name = "Add your name so I know who is writing.";
    if (!v("email"))   next.email = "Add an email address I can reply to.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) next.email = "That email address looks incomplete.";
    if (!v("subject")) next.subject = "Add a subject line.";
    if (v("message").length < 10) next.message = "Write a sentence or two about what you have in mind.";
    setErrors(next);
    shake(e.currentTarget, Object.keys(next));
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    const body = `${v("message")}\n\n— ${v("name")}\n${v("email")}`;
    /* Busy while the hand-off to the mail app happens, so a second press
       does not open a second draft. */
    setBusy(true);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(v("subject"))}&body=${encodeURIComponent(body)}`;
    window.setTimeout(() => { setBusy(false); setOpened(true); }, 900);
  }

  const label = { display: "block", marginBottom: 8, fontFamily: MONO, fontSize: 11, letterSpacing: "-0.01em", textTransform: "uppercase", color: "var(--ink-2)" } as const;
  const field = (name: keyof Errors, text: string, type = "text", auto?: string, ref?: React.Ref<HTMLInputElement>) => (
    <div>
      <label htmlFor={`c-${name}`} style={label}>{text}</label>
      <div className="t-input" data-field={name}>
        <input
          id={`c-${name}`} name={name} type={type} autoComplete={auto} className="field" ref={ref}
          aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `c-${name}-err` : undefined}
        />
      </div>
      {errors[name] && <p id={`c-${name}-err`} role="alert" className="field-error">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={send} noValidate className="flex flex-col gap-5">
      <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
        <legend style={label}>I&apos;m writing about</legend>
        <div className="intent-row">
          {INTENTS.map((i) => (
            <button key={i.id} type="button" className="intent" aria-pressed={intent === i.id} onClick={() => pick(i)}>
              <span className="intent__tick"><Check size={13} /></span>{i.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {field("name", "Name", "text", "name")}
        {field("email", "Email", "email", "email")}
      </div>
      {field("subject", "Subject", "text", undefined, subject)}
      <div>
        <label htmlFor="c-message" style={label}>Message</label>
        <div className="t-input" data-field="message">
          <textarea
            id="c-message" name="message" rows={6} className="field" style={{ resize: "vertical" }}
            ref={message} placeholder={hint}
            aria-invalid={!!errors.message} aria-describedby={errors.message ? "c-message-err" : undefined}
          />
        </div>
        {errors.message && <p id="c-message-err" role="alert" className="field-error">{errors.message}</p>}
      </div>

      {/* Hidden from people and assistive tech; only automated fillers reach it. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
        <label htmlFor="c-company">Company</label>
        <input id="c-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn--heat" aria-busy={busy} aria-disabled={busy}>
          Open in my email app
        </button>
        <button type="button" className="btn btn--secondary" onClick={copyEmail}>
          <SwapText text={copied === "ok" ? "Email copied" : "Copy email"} />
        </button>
        <p role="status" className={opened && !busy ? "pg-success" : undefined} style={{ margin: 0, fontSize: 14, color: "var(--ink-2)", display: "flex", gap: 10, alignItems: "flex-start", flex: "1 1 260px" }}>
          {opened && !busy && <span className="pg-success__badge"><Check size={14} draw /></span>}
          {copied === "ok"
            ? `${EMAIL} is on your clipboard.`
            : copied === "fail"
            ? `Copy didn't work here. The address is ${EMAIL}.`
            : busy
            ? "Opening your email app…"
            : opened
            ? `Your email app should now have the draft ready — press send there. Nothing opened? Write to ${EMAIL}.`
            : "This prepares the email in your own mail app; nothing is sent from this page."}
        </p>
      </div>
    </form>
  );
}
