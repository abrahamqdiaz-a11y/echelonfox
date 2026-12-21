import Script from "next/script";

/**
 * Slot for the future live chat widget (a GoHighLevel script).
 *
 * It loads the script named in NEXT_PUBLIC_CHAT_WIDGET_SRC and renders nothing
 * when that variable isn't set. It is NOT set today, so nothing appears on the
 * site. The widget positions itself as a fixed overlay, so it causes no layout
 * shift, and it loads after the page is interactive.
 *
 * IMPORTANT: when the chat goes live, its greeting must say
 * "Foxy is an AI assistant." Foxy never pretends to be a person.
 * Do not add "Ask Foxy" or "Chat now" buttons until then.
 */
export default function ChatWidget() {
  const src = process.env.NEXT_PUBLIC_CHAT_WIDGET_SRC;
  if (!src) return null;
  return <Script id="chat-widget" src={src} strategy="lazyOnload" />;
}
