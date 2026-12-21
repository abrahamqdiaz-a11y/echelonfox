"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHECK, FOUNDER_VIDEO_URL } from "@/lib/offer";
import WebsiteCheck from "./WebsiteCheck";
import { FoxHead } from "./art";

/**
 * Two small floating helpers: the founder bubble (bottom left) and the
 * 2-minute website check pill (bottom right). Both are fixed-position, so they
 * never shift the layout. They wait until the cookie notice is gone, never show
 * on page load, and a dismissal is remembered for the visit (sessionStorage).
 */

const COOKIE_KEY = "echelonfox-cookie-consent";
const COOKIE_EVENT = "ef:cookie-dismissed";

function readStore(storage: "local" | "session", key: string) {
  try {
    return (storage === "local" ? localStorage : sessionStorage).getItem(key) ?? "";
  } catch {
    return "dismissed";
  }
}
const subscribeCookie = (cb: () => void) => {
  window.addEventListener(COOKIE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(COOKIE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
};
/** True once the cookie notice has been dismissed (false on the server). */
const useCookieDone = () =>
  useSyncExternalStore(subscribeCookie, () => readStore("local", COOKIE_KEY) !== "", () => false);
/** Read a session flag (true on the server, so nothing renders before hydration). */
const useSessionFlag = (key: string) =>
  useSyncExternalStore(() => () => {}, () => readStore("session", key) !== "", () => true);

function remember(key: string) {
  try {
    sessionStorage.setItem(key, "1");
  } catch {
    // Storage blocked: it stays hidden until the page reloads.
  }
}

/**
 * Keeps a floating element off the page's content: while it sits over text,
 * a link, a button or a form field, it fades out of the way (and can't be
 * clicked); it comes back once it's over empty space again. It never hides
 * while it has keyboard focus.
 */
function useStayClear<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [tucked, setTucked] = useState(true); // hidden until a check finds clear space
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      if (el.contains(document.activeElement)) return setTucked(false);
      const box = el.getBoundingClientRect();
      const pad = 4;
      const hit = (r: DOMRect) =>
        r.width > 0 && r.right > box.left - pad && r.left < box.right + pad && r.bottom > box.top - pad && r.top < box.bottom + pad;
      const seen = new Set<Element>();
      // Handwritten notes ignore the pointer, so the hit test can't see them.
      let covered = Array.from(document.querySelectorAll(".pencil-note .hand, .foxy-note")).some((n) =>
        Array.from(n.getClientRects()).some(hit),
      );
      const cols = Math.max(2, Math.ceil(box.width / 14));
      const rows = Math.max(2, Math.ceil(box.height / 14));
      for (let ix = 0; ix <= cols && !covered; ix++) {
        for (let iy = 0; iy <= rows && !covered; iy++) {
          const x = box.left + ((box.width - 2) * ix) / cols + 1;
          const y = box.top + ((box.height - 2) * iy) / rows + 1;
          // Look through every layer: decorative overlays can sit above the copy.
          for (const under of document.elementsFromPoint(x, y)) {
            if (covered) break;
            if (seen.has(under) || el.contains(under) || under.closest(".bubble, .check-pill")) continue;
            seen.add(under);
            if (under.matches("a, button, input, select, textarea, label, summary")) {
              covered = Array.from(under.getClientRects()).some(hit);
              continue;
            }
            for (const node of Array.from(under.childNodes)) {
              if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) continue;
              const range = document.createRange();
              range.selectNodeContents(node);
              if (Array.from(range.getClientRects()).some(hit)) {
                covered = true;
                break;
              }
            }
          }
        }
      }
      setTucked(covered);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    queue();
    // Re-check once the slide-in animation and web fonts have settled.
    const settle = window.setTimeout(queue, 700);
    const el = ref.current;
    el?.addEventListener("animationend", queue);
    document.fonts?.ready.then(queue);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      el?.removeEventListener("animationend", queue);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  });
  return [ref, tucked] as const;
}

/* ---------- Founder bubble ---------- */
export function FounderBubble() {
  const cookieDone = useCookieDone();
  const stored = useSessionFlag("ef-bubble-dismissed");
  const [dismissed, setDismissed] = useState(false);
  const video = useRef<HTMLDialogElement>(null);
  const [spot, tucked] = useStayClear<HTMLDivElement>();
  if (!cookieDone || stored || dismissed) return null;

  const dismiss = () => {
    remember("ef-bubble-dismissed");
    setDismissed(true);
  };

  const face = (
    <>
      <span className="bubble__face" aria-hidden="true">
        AQ
      </span>
      <span className="bubble__text">What is EchelonFox?</span>
    </>
  );

  return (
    <div ref={spot} className={`bubble${tucked ? " is-tucked" : ""}`} role="complementary" aria-label="Meet the founder">
      {FOUNDER_VIDEO_URL ? (
        <>
          <button type="button" className="bubble__open" onClick={() => video.current?.showModal()}>
            {face}
            <span className="sr-only"> Play a 30-second video from Abe</span>
          </button>
          <dialog ref={video} className="ef-dialog" aria-label="A short video from Abe">
            <button type="button" className="ef-dialog__close" onClick={() => video.current?.close()}>
              Close <span aria-hidden="true">×</span>
            </button>
            <video src={FOUNDER_VIDEO_URL} controls playsInline style={{ width: "100%", borderRadius: 12 }} />
          </dialog>
        </>
      ) : (
        <Link className="bubble__open" href="/#note">
          {face}
          <span className="sr-only"> Read Abe’s note</span>
        </Link>
      )}
      <button type="button" className="bubble__close" onClick={dismiss} aria-label="Hide the founder bubble">
        ×
      </button>
    </div>
  );
}

/* ---------- 2-minute check pill ---------- */
export function CheckPill() {
  const pathname = usePathname();
  const cookieDone = useCookieDone();
  const stored = useSessionFlag("ef-check-dismissed");
  const [dismissed, setDismissed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [spot, tucked] = useStayClear<HTMLDivElement>();
  const hiddenHere = pathname === CHECK.href || pathname === "/audit";

  useEffect(() => {
    if (scrolled || hiddenHere) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.5) setScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrolled, hiddenHere]);

  if (hiddenHere || !cookieDone || stored || dismissed) return null;

  const close = () => dialog.current?.close();
  return (
    <>
      {scrolled && (
        <div ref={spot} className={`check-pill${tucked ? " is-tucked" : ""}`} role="complementary" aria-label="Free website check">
          <button type="button" className="check-pill__open" onClick={() => dialog.current?.showModal()}>
            <FoxHead className="check-pill__fox" />
            {CHECK.label}
          </button>
          <button
            type="button"
            className="check-pill__close"
            aria-label="Hide the website check"
            onClick={() => {
              remember("ef-check-dismissed");
              setDismissed(true);
            }}
          >
            ×
          </button>
        </div>
      )}
      <dialog ref={dialog} className="ef-dialog ef-dialog--check" aria-labelledby="check-dialog-title">
        <div className="ef-dialog__head">
          <p className="eyebrow" id="check-dialog-title" style={{ margin: 0 }}>
            {CHECK.label}
          </p>
          <button type="button" className="ef-dialog__close" onClick={close}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <WebsiteCheck onClose={close} />
      </dialog>
    </>
  );
}
