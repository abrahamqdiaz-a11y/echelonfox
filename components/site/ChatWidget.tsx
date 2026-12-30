"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHAT_GREETING, chatTopics } from "@/lib/chat";
import { SITE } from "@/lib/site";
import { FoxHead } from "./art";

/**
 * Foxy's question-and-answer chat. Visitors tap a question and get a fixed
 * answer from lib/chat.ts: no AI and no cost per message. "Ask something else"
 * posts to the existing Netlify "contact" form, so notes arrive with the rest.
 *
 * The greeting says Foxy is automated. Foxy never pretends to be a person.
 */
export default function ChatWidget() {
  const pathname = usePathname();
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const [writing, setWriting] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);
  useEffect(() => {
    const el = log.current;
    if (!el) return;
    // Bring the newest question to the top, so its answer is always in view.
    const last = el.querySelector<HTMLElement>("[data-latest]");
    if (last) el.scrollTop = last.offsetTop - 12;
  }, [asked, writing, status]);

  if (pathname.startsWith("/admin")) return null;

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };
  const ask = (id: string) => {
    setWriting(false);
    setAsked((a) => [...a, id]);
  };
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("bot-field")) return;
    data.set("message", `[Website chat, ${pathname}] ${data.get("message")}`);
    setStatus("sending");
    try {
      const res = await fetch("/netlify-forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as URLSearchParams).toString(),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  const left = chatTopics.filter((t) => !asked.includes(t.id));

  return (
    <div className="foxchat">
      {open && (
        <div
          ref={panel}
          id={`${uid}-panel`}
          className="foxchat__panel"
          role="dialog"
          aria-label="Questions and answers"
          tabIndex={-1}
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <div className="foxchat__head">
            <FoxHead className="foxchat__fox" />
            <p>
              <strong>Foxy</strong>
              <span>Automated helper</span>
            </p>
            <button type="button" className="foxchat__close" aria-label="Close chat" onClick={close}>
              ×
            </button>
          </div>

          <div className="foxchat__log" ref={log}>
            <div aria-live="polite">
              <p className="foxchat__msg">{CHAT_GREETING}</p>
              {asked.map((id, i) => {
                const t = chatTopics.find((x) => x.id === id)!;
                return (
                  <div key={id} data-latest={!writing && i === asked.length - 1 ? "" : undefined}>
                    <p className="foxchat__msg foxchat__msg--you">{t.q}</p>
                    <div className="foxchat__msg">
                      {t.a}
                      {t.link && (
                        <Link href={t.link.href} onClick={() => setOpen(false)}>
                          {t.link.label}
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
              {status === "done" && (
                <p className="foxchat__msg" data-latest="">
                  Got it, thank you. A real person will reply by email.
                </p>
              )}
            </div>

            {writing && status !== "done" ? (
              <form className="foxchat__form" data-latest="" onSubmit={submit} aria-label="Leave a question">
                <input type="hidden" name="form-name" value="contact" />
                <input name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
                <label>
                  Your name
                  <input name="name" required maxLength={100} autoComplete="name" />
                </label>
                <label>
                  Email
                  <input name="email" type="email" required maxLength={200} autoComplete="email" />
                </label>
                <label>
                  Your question
                  <textarea name="message" required maxLength={1000} rows={3} />
                </label>
                <label className="foxchat__consent">
                  <input type="checkbox" name="consent" required />
                  <span>
                    EchelonFox can use these details to reply to me. <Link href="/privacy">Privacy policy</Link>
                  </span>
                </label>
                {status === "error" && (
                  <p role="alert">
                    That didn’t send. Please try again, or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
                  </p>
                )}
                <button type="submit" className="btn btn--block" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send"}
                </button>
                <button type="button" className="foxchat__back" onClick={() => setWriting(false)}>
                  Back to questions
                </button>
              </form>
            ) : (
              <div className="foxchat__topics">
                {left.map((t) => (
                  <button key={t.id} type="button" onClick={() => ask(t.id)}>
                    {t.q}
                  </button>
                ))}
                {status !== "done" && (
                  <button type="button" className="is-other" onClick={() => setWriting(true)}>
                    Ask something else
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      <button
        ref={launcher}
        type="button"
        className="foxchat__launcher"
        aria-expanded={open}
        aria-controls={open ? `${uid}-panel` : undefined}
        aria-label={open ? "Close chat" : "Questions? Open chat"}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <FoxHead className="foxchat__fox" />
        <span className="foxchat__label">Questions?</span>
      </button>
    </div>
  );
}
