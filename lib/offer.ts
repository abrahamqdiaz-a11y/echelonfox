import type { Faq, Pastel } from "./content-types";

/**
 * The website-leads service: plans, prices, features and copy used across the
 * homepage, /how-it-works, /pricing and /audit. Change a price here and it
 * changes everywhere, including the structured data.
 */

/** TODO [TK]: the EchelonFox Facebook page URL. Until it is set, the "Message us AUDIT" links are not shown. */
export const FACEBOOK_URL = "";

export const AUDIT = { label: "Get your free audit", short: "Free audit", href: "/audit" } as const;

export type PlanId = "capture" | "convert" | "grow";

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  priceLabel: string;
  line: string;
  /** What this plan adds on top of the one before it. */
  adds: { title: string; body: string }[];
  /** "Everything in X, plus" */
  builds?: string;
  popular?: boolean;
  pastel: Pastel;
};

export const plans: Plan[] = [
  {
    id: "capture",
    name: "Capture",
    price: 300,
    priceLabel: "$300",
    line: "Catch every lead from your website and missed calls.",
    pastel: "sky",
    adds: [
      { title: "AI chat on your website", body: "Answers questions day and night, in English and Spanish." },
      { title: "Simple quote or booking form", body: "Short and easy to fill in on a phone." },
      { title: "Missed-call text-back", body: "Miss a call and the caller gets a text in seconds." },
      { title: "QR codes", body: "For your vans, flyers and shop counter. They lead into the same chat." },
    ],
  },
  {
    id: "convert",
    name: "Convert",
    price: 500,
    priceLabel: "$500",
    line: "Follow up, book, collect reviews and win back old customers.",
    builds: "Capture",
    popular: true,
    pastel: "peach",
    adds: [
      { title: "Follow-up texts and emails", body: "They keep going until the person books." },
      { title: "Review requests", body: "Sent after every job, so happy customers say so on Google." },
      { title: "AI that answers phone calls", body: "Picks up when you can’t, and takes the details." },
      { title: "Website tools", body: "A quote calculator, a “which package fits me?” quiz and an offer signup." },
      { title: "A yearly campaign calendar", body: "Offers and reminders sent to the customers you already have." },
    ],
  },
  {
    id: "grow",
    name: "Grow",
    price: 1000,
    priceLabel: "$1,000",
    line: "Everything in Convert, plus SEO and AI search so more people find you.",
    builds: "Convert",
    pastel: "mint",
    adds: [
      { title: "SEO and Google Business Profile", body: "So more people find you on Google and Maps. (SEO means showing up in search.)" },
      { title: "AI search", body: "Showing up when people ask ChatGPT and other AI tools." },
    ],
  },
];

export const addOn = {
  name: "Hiring capture",
  priceLabel: "$150",
  price: 150,
  body: "A “Join our team” tool on your site that collects job applicants the same way it collects customers.",
};

export const terms = [
  "One-time setup: $500",
  "Hiring capture add-on: $150/month",
  "3-month minimum, then month to month",
  "10% off when you pay a quarter up front",
  "Texting and calls billed at cost",
];

export const leaks = [
  {
    title: "Nobody answers at night",
    body: "People shop for services in the evening. Your site just sits there.",
    pastel: "lilac" as Pastel,
  },
  {
    title: "Missed calls go to voicemail",
    body: "Most people don’t leave one. They call the next business.",
    pastel: "rose" as Pastel,
  },
  {
    title: "Leads go cold",
    body: "Someone asks for a quote, doesn’t book right away, and nobody follows up.",
    pastel: "butter" as Pastel,
  },
];

export const howSteps = [
  {
    icon: "chat" as const,
    title: "Capture",
    body: "The chat, quote form and missed-call text-back turn visitors into contacts.",
  },
  {
    icon: "envelope" as const,
    title: "Follow up",
    body: "Texts and emails go out automatically until they book.",
  },
  {
    icon: "calendar" as const,
    title: "Book",
    body: "Appointments land in your calendar. Happy customers get asked for a review.",
  },
  {
    icon: "report" as const,
    title: "Report",
    body: "Every Monday you see visitors, conversations, leads and bookings.",
  },
];

/** Example numbers only. Always shown under an "Example report" label. */
export const sampleReport = [
  { label: "Visitors", value: "1,240" },
  { label: "Chats", value: "86" },
  { label: "Leads", value: "31" },
  { label: "Booked", value: "9" },
  { label: "Missed calls saved", value: "6" },
  { label: "New reviews", value: "4" },
];

export const fitItems = [
  "My website gets steady visitors every month.",
  "We miss calls when we’re busy on jobs.",
  "People ask for quotes and then go quiet.",
  "Customers ask us the same questions over and over.",
  "Some of our customers prefer Spanish.",
  "I don’t have time to follow up with every lead.",
];

export const timeline = [
  { when: "Day 0", what: "Free audit" },
  { when: "Day 1", what: "Kickoff call" },
  { when: "Week 1", what: "We set up the chat, train the AI on your business and start your texting registration" },
  { when: "Week 1", what: "Chat and quote form go live" },
  { when: "Weeks 1–2", what: "Texting goes live once US carriers approve your registration" },
  { when: "Every Monday", what: "Your report" },
];

export const offerFaqs: Faq[] = [
  { q: "Do I need a new website?", a: "No. We add everything to the site you already have." },
  {
    q: "Does Foxy talk to my customers?",
    a: "No. The chat on your site uses your business name and style. Foxy is EchelonFox’s assistant.",
  },
  {
    q: "Does it work in Spanish?",
    a: "Yes. The AI answers in English or Spanish, whichever your customer writes in.",
  },
  {
    q: "What if the AI gets something wrong?",
    a: "It only answers from information you approve. When it isn’t sure, it takes the person’s details and hands them to you. We also review conversations every week.",
  },
  { q: "Who owns the leads?", a: "You do. If you ever leave, we export your contacts for you." },
  {
    q: "What’s the texting registration?",
    a: "US phone carriers require businesses to register before sending texts. We handle the paperwork. Approval usually takes from a few days to two weeks.",
  },
  { q: "What’s the contract?", a: "Three months to start, then month to month. Cancel with 30 days’ notice." },
  {
    q: "What if my site doesn’t get many visitors?",
    a: "Then the Grow plan makes sense, because it brings in more traffic with SEO. The free audit will tell you.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    q: "What does the $500 setup cover?",
    a: "We set up the chat, train the AI on your business, build your quote form, write your first follow-ups and handle the texting registration. You pay it once.",
  },
  {
    q: "What does “texting and calls billed at cost” mean?",
    a: "Phone companies charge a small fee for each text and call minute. We pass that on at exactly what we pay, with no markup. It shows on your monthly bill.",
  },
  {
    q: "Can I change plans later?",
    a: "Yes. Move up or down at the start of any month. Most people start with Capture or Convert and add Grow when they want more traffic.",
  },
  { q: "What’s the contract?", a: "Three months to start, then month to month. Cancel with 30 days’ notice." },
  {
    q: "How does the 10% discount work?",
    a: "Pay for three months up front and you get 10% off those three months.",
  },
  { q: "Who owns the leads?", a: "You do. If you ever leave, we export your contacts for you." },
];

/* ---------- The interactive demo on /how-it-works ---------- */

export type DemoBubble =
  | { kind: "bot" | "user"; text: string }
  | { kind: "sms"; from: string; text: string }
  | { kind: "note"; text: string }
  | { kind: "card"; title: string; rows: [string, string][] };

export type DemoStep = {
  time: string;
  title: string;
  caption: string;
  screen: string;
  bubbles: DemoBubble[];
};

export const demoSteps: DemoStep[] = [
  {
    time: "9:47 pm",
    title: "Sarah finds the site",
    caption: "Sarah searches for a house cleaner on Google and lands on Tidy Den Cleaning’s website. The office closed hours ago.",
    screen: "tidyden.example (example site)",
    bubbles: [
      { kind: "note", text: "Google search: “house cleaning near me”" },
      { kind: "note", text: "Sarah opens the Tidy Den website." },
    ],
  },
  {
    time: "9:48 pm",
    title: "The chat says hello",
    caption: "The chat offers a quote in 30 seconds and answers her price question from information the owner approved.",
    screen: "Chat on the website",
    bubbles: [
      { kind: "bot", text: "Hi! Want a cleaning quote in about 30 seconds?" },
      { kind: "user", text: "Yes. How much for a 3 bedroom house?" },
      { kind: "bot", text: "A standard clean for 3 bedrooms usually runs $140 to $170. I can send you an exact quote. What’s your name and best phone number?" },
    ],
  },
  {
    time: "9:49 pm",
    title: "Sarah becomes a lead",
    caption: "She leaves her name and phone. The owner gets an alert. Sarah gets her quote by text.",
    screen: "Owner’s phone",
    bubbles: [
      { kind: "card", title: "New lead", rows: [["Name", "Sarah"], ["Wants", "3 bedroom clean"], ["Came from", "Website chat, 9:49 pm"]] },
      { kind: "sms", from: "Tidy Den", text: "Hi Sarah, here’s your quote: $155 for a standard 3 bedroom clean. Reply BOOK to pick a day." },
    ],
  },
  {
    time: "Days 1 to 6",
    title: "Follow-up until she books",
    caption: "Sarah doesn’t book that night. A text on day 1, an email on day 3 and an offer on day 6. She books.",
    screen: "Sarah’s phone",
    bubbles: [
      { kind: "sms", from: "Day 1 text", text: "Hi Sarah, any questions about your quote? Happy to help." },
      { kind: "note", text: "Day 3 email: “What’s included in a standard clean” with photos." },
      { kind: "sms", from: "Day 6 text", text: "Book this week and get the fridge cleaned free." },
      { kind: "user", text: "BOOK. Thursday works." },
    ],
  },
  {
    time: "After the job",
    title: "Reviews and repeat visits",
    caption: "After the clean, Sarah gets a review request. On day 30, a rebooking reminder.",
    screen: "Sarah’s phone",
    bubbles: [
      { kind: "sms", from: "Tidy Den", text: "Thanks for having us, Sarah! Would you leave us a quick Google review?" },
      { kind: "sms", from: "Day 30", text: "Time for your next clean? Reply with a day that suits you." },
    ],
  },
  {
    time: "12:30 pm",
    title: "Mike calls. Nobody can answer.",
    caption: "The crew is out on a job. Mike’s call is missed, and he gets a text back in seconds. The AI takes it from there.",
    screen: "Mike’s phone",
    bubbles: [
      { kind: "note", text: "Missed call from Mike" },
      { kind: "sms", from: "Tidy Den", text: "Sorry we missed you! We’re out on a job. How can we help?" },
      { kind: "user", text: "Need a move-out clean next Friday." },
      { kind: "bot", text: "We can do that. What’s the address and how many bedrooms?" },
    ],
  },
  {
    time: "Monday",
    title: "The owner’s report",
    caption: "Every Monday the owner sees what happened: visitors, chats, leads, bookings and saved calls.",
    screen: "Monday report",
    bubbles: [
      { kind: "card", title: "Your week (example)", rows: [["Visitors", "1,240"], ["Chats", "86"], ["Leads", "31"], ["Booked", "9"], ["Missed calls saved", "6"]] },
      { kind: "bot", text: "6 missed calls caught this week. Nobody got away." },
    ],
  },
];
