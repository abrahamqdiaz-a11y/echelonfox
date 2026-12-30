import { AUDIT, SETUP, passes } from "./offer";

/**
 * The website chat: fixed questions with fixed answers. There is no AI here and
 * nothing is sent anywhere until a visitor submits the "Ask something else" form.
 * Prices come from lib/offer.ts, so they can't drift from the pricing page.
 */
export type ChatTopic = { id: string; q: string; a: string; link?: { label: string; href: string } };

const [starter, plus, pro] = passes;

export const CHAT_GREETING =
  "Hi, I’m Foxy, EchelonFox’s automated helper. Pick a question and I’ll answer it. For anything else, leave a note and a real person will reply.";

export const chatTopics: ChatTopic[] = [
  {
    id: "what",
    q: "What do you do?",
    a: "We help your website turn more visitors into customers. We add quote tools, a chat that answers questions, and follow-up messages to the site you already have, then run it all for you.",
    link: { label: "See how it works", href: "/how-it-works" },
  },
  {
    id: "price",
    q: "How much does it cost?",
    a: `Plans are ${starter.priceLabel}, ${plus.priceLabel} or ${pro.priceLabel} a month, plus a ${SETUP.priceLabel} one-time setup. Your monthly fee starts when everything is live. Texting and calls are billed at cost.`,
    link: { label: "Compare the plans", href: "/pricing" },
  },
  {
    id: "website",
    q: "Do I need a new website?",
    a: "No. We add everything to the website you already have.",
  },
  {
    id: "time",
    q: "How long does setup take?",
    a: "About a week. You get your go-live date in writing on day one. Texting can take up to two weeks, because US phone carriers have to approve it first.",
  },
  {
    id: "contract",
    q: "Is there a contract?",
    a: "No long contract. You can cancel any month with one email, and we’ll export your contacts for you.",
  },
  {
    id: "spanish",
    q: "Does it work in Spanish?",
    a: "Yes. The chat we set up for your business answers in English or Spanish, whichever your customer writes in.",
    link: { label: "More about the chat", href: "/services/answer-day-and-night" },
  },
  {
    id: "audit",
    q: "What’s the free audit?",
    a: "We look over your website and show you where customers are slipping away. It’s free, and you’ll have it within 2 business days.",
    link: { label: AUDIT.label, href: AUDIT.href },
  },
];
