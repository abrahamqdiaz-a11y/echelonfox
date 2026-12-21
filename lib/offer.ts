import type { Faq, Pastel } from "./content-types";

/**
 * The Trail Pass: services, passes, prices and copy used across the site.
 * Change a price here and it changes everywhere, structured data included.
 */

/** TODO [TK]: the EchelonFox Facebook page URL. Until it is set, a TK marker shows on previews. */
export const FACEBOOK_URL = "";


export const AUDIT = { label: "Get your free website audit", short: "Get a free audit", href: "/audit" } as const;
export const CHECK = { label: "Free 2-minute website check", href: "/website-check" } as const;

/* ---------- The seven services ---------- */

export type PassId = "starter" | "plus" | "pro";
export type ScreenKind = "search" | "quote" | "chat" | "followup" | "qr" | "store" | "jobs";

export type OfferService = {
  slug: string;
  title: string;
  description: string;
  note: string;
  screen: ScreenKind;
  /** Plain words for which passes include it. */
  includedIn: string;
  passes: PassId[];
  addOn?: boolean;
  pastel: Pastel;
  metaTitle: string;
  metaDescription: string;
  whatItDoes: string[];
  included: string[];
  faqs: Faq[];
};

export const offerServices: OfferService[] = [
  {
    slug: "get-found",
    title: "Get found",
    description:
      "Show up when people search Google or ask ChatGPT and other AI tools. We write helpful articles for your site and keep your Google Business Profile fresh.",
    note: "Leave a trail.",
    screen: "search",
    includedIn: "Pro",
    passes: ["pro"],
    pastel: "mint",
    metaTitle: "Get found on Google and AI tools",
    metaDescription:
      "Show up when people search Google or ask ChatGPT about businesses like yours. Helpful articles for your site and a Google Business Profile kept fresh.",
    whatItDoes: [
      "Helpful articles on your site that answer what your customers search for.",
      "Your Google Business Profile kept fresh with posts, photos and correct hours.",
      "Clear facts about your business, so AI tools like ChatGPT can describe you correctly.",
      "A monthly check on where you show up and where you don’t.",
    ],
    included: [
      "SEO, meaning work that helps you show up higher on Google",
      "AI search, meaning showing up when people ask ChatGPT and other AI tools",
      "New articles written for your site, checked by Abe",
      "Google Business Profile updates",
    ],
    faqs: [
      {
        q: "How soon will I show up higher on Google?",
        a: "It usually takes a few months to see a steady change. We show you what moved in your Monday Field Report, and we never promise a ranking.",
      },
      { q: "Do I have to write anything?", a: "No. We write the articles. You check the facts, and nothing goes live until you’re happy." },
      {
        q: "What does showing up in AI tools mean?",
        a: "When someone asks ChatGPT or a similar tool to recommend a business like yours, we want it to know you exist and describe you correctly.",
      },
    ],
  },
  {
    slug: "catch-every-lead",
    title: "Catch every lead",
    description:
      "Let visitors explore what they need and ask for a quote in a few taps. Quote forms, price calculators, “which option fits me?” quizzes and offer signups.",
    note: "No one slips past.",
    screen: "quote",
    includedIn: "All passes",
    passes: ["starter", "plus", "pro"],
    pastel: "peach",
    metaTitle: "Catch every lead with quote tools and quizzes",
    metaDescription:
      "Quote forms, price calculators, “which option fits me?” quizzes and offer signups that turn website visitors into contacts in a few taps.",
    whatItDoes: [
      "A quote request that takes a few taps on a phone.",
      "A price calculator, so people see a rough number without calling.",
      "A “which option fits me?” quiz that points people to the right service.",
      "An offer signup for people who aren’t ready yet.",
    ],
    included: [
      "Quote form built for phones",
      "Price calculator using your prices",
      "“Which option fits me?” quiz",
      "Offer signup",
      "An alert to you for every new lead",
    ],
    faqs: [
      { q: "Will it match my website?", a: "Yes. We use your colors, your logo and your words, and add it to the site you already have." },
      {
        q: "What if my prices change a lot?",
        a: "The calculator shows a range, and you tell us when prices change. We update it the same week.",
      },
      { q: "Where do the leads go?", a: "To you, straight away, by text or email. They’re also saved in one tidy list you own." },
    ],
  },
  {
    slug: "answer-day-and-night",
    title: "Answer day and night",
    description:
      "AI answers common questions, gives prices and books appointments while you’re busy or asleep, in English or Spanish. Anything tricky goes straight to you.",
    note: "Foxes work nights.",
    screen: "chat",
    includedIn: "All passes (phone answering from Plus)",
    passes: ["starter", "plus", "pro"],
    pastel: "sky",
    metaTitle: "Answer customers day and night, in English and Spanish",
    metaDescription:
      "AI chat on your website answers questions, gives prices and books appointments at any hour, in English or Spanish. Phone answering on the Plus and Pro passes.",
    whatItDoes: [
      "Answers common questions on your website at any hour.",
      "Gives prices from information you approve.",
      "Books appointments into your calendar.",
      "Passes anything tricky straight to you, with the person’s details.",
    ],
    included: [
      "AI chat on your website, in English and Spanish",
      "Booking into your calendar",
      "Phone answering (Plus and Pro passes)",
      "A weekly review of conversations by Abe",
    ],
    faqs: [
      {
        q: "Will customers know they’re talking to AI?",
        a: "Yes. The chat says it’s an AI assistant. It uses your business name and style, and it never pretends to be a person.",
      },
      {
        q: "What if it doesn’t know the answer?",
        a: "It takes the person’s details and passes them to you. It only answers from information you approve.",
      },
      { q: "Does it really work in Spanish?", a: "Yes. It answers in English or Spanish, whichever your customer writes in." },
    ],
  },
  {
    slug: "follow-up",
    title: "Follow up automatically",
    description:
      "Every new contact gets personal follow-up texts and emails until they book or say no. Past customers hear from you at the right time with offers, review requests and seasonal campaigns.",
    note: "The fox never forgets.",
    screen: "followup",
    includedIn: "Plus and Pro",
    passes: ["plus", "pro"],
    pastel: "butter",
    metaTitle: "Follow up automatically until they book",
    metaDescription:
      "Personal follow-up texts and emails for every new contact until they book or say no, plus review requests and seasonal offers for past customers.",
    whatItDoes: [
      "Texts and emails every new contact until they book or say no.",
      "Asks happy customers for a Google review after the job.",
      "Reminds past customers when it’s time to book again.",
      "Sends seasonal offers to the customers you already have.",
    ],
    included: [
      "Follow-up texts and emails, written by Abe in your voice",
      "Review requests after every job",
      "Rebooking reminders",
      "A yearly calendar of seasonal campaigns",
    ],
    faqs: [
      {
        q: "Won’t people get annoyed?",
        a: "Messages stop as soon as someone books or says no, and anyone can opt out with one reply. We keep it friendly and short.",
      },
      { q: "Who writes the messages?", a: "Abe writes them in your voice. You approve them before anything goes out." },
      {
        q: "Why does texting take a week or two?",
        a: "US phone carriers require businesses to register before sending texts. We handle the paperwork. Approval usually takes from a few days to two weeks.",
      },
    ],
  },
  {
    slug: "signs-that-talk-back",
    title: "Signs that talk back",
    description:
      "QR codes on your vans, flyers, packaging and shop counter open the same chat and quote tools. Every sign becomes a way to start a conversation and collect a contact.",
    note: "Every sign is a door.",
    screen: "qr",
    includedIn: "Plus and Pro",
    passes: ["plus", "pro"],
    pastel: "lilac",
    metaTitle: "Signs that talk back: QR codes that start conversations",
    metaDescription:
      "QR codes for your vans, flyers, packaging and shop counter that open your chat and quote tools, so every sign can collect a contact.",
    whatItDoes: [
      "QR codes that open your chat or quote tool in one scan.",
      "A different code for each van, flyer or counter, so you see which ones work.",
      "Every scan can become a contact in your list.",
    ],
    included: [
      "QR codes designed for your vans, flyers, packaging and counter",
      "Print-ready files",
      "Scans counted in your Monday Field Report",
    ],
    faqs: [
      { q: "Do you print the signs?", a: "We give you print-ready files. You can use your usual printer." },
      { q: "Do people really scan QR codes?", a: "Some do, especially when the sign says what they get. Your Field Report shows how many scans each code gets." },
      { q: "Can I change where a code goes later?", a: "Yes. We can change what a code opens without reprinting it." },
    ],
  },
  {
    slug: "sell-more-online",
    title: "Sell more online",
    description:
      "For online stores: AI helps shoppers find the right product and answers their questions. Shoppers are grouped by interest so your emails and offers arrive at the right moment.",
    note: "Sniffs out what sells.",
    screen: "store",
    includedIn: "Add-on",
    passes: [],
    addOn: true,
    pastel: "rose",
    metaTitle: "Sell more online with an AI shopping helper",
    metaDescription:
      "For online stores: AI helps shoppers find the right product and answers questions, and shoppers are grouped by interest so offers arrive at the right moment.",
    whatItDoes: [
      "Helps shoppers find the right product by asking a few questions.",
      "Answers questions about sizes, stock, delivery and returns.",
      "Groups shoppers by what they looked at.",
      "Sends emails and offers that match what each group likes.",
    ],
    included: ["AI shopping helper on your store", "Shopper groups by interest", "Matching emails and offers"],
    faqs: [
      { q: "Which store platforms does it work with?", a: "Most popular store platforms. The free audit will confirm it for yours." },
      { q: "Can I add it to any pass?", a: "Yes. It’s an add-on for $200 a month on top of any pass." },
      { q: "Does it answer from my product info?", a: "Yes. It only answers from your product details and policies." },
    ],
  },
  {
    slug: "hire-faster",
    title: "Hire faster",
    description:
      "A “Join our team” tool on your site answers candidates’ questions any time and collects applications. You see the strongest candidates first.",
    note: "Find your pack.",
    screen: "jobs",
    includedIn: "Add-on",
    passes: [],
    addOn: true,
    pastel: "sage",
    metaTitle: "Hire faster with a “Join our team” tool",
    metaDescription:
      "A “Join our team” tool on your site answers candidates’ questions at any hour, collects applications and shows you the strongest candidates first.",
    whatItDoes: [
      "Answers candidates’ questions about pay, hours and the job at any hour.",
      "Collects applications in a few taps on a phone.",
      "Puts the strongest candidates at the top of your list, using the questions you choose.",
    ],
    included: ["“Join our team” tool on your site", "Application form built for phones", "A sorted list of candidates"],
    faqs: [
      { q: "Who decides who gets hired?", a: "You do. The tool sorts applications using your questions. It never rejects anyone on its own." },
      { q: "Can I add it to any pass?", a: "Yes. It’s an add-on for $150 a month on top of any pass." },
      { q: "Does it work in Spanish?", a: "Yes. Candidates can ask questions and apply in English or Spanish." },
    ],
  },
];

export const serviceBySlug = (slug: string) => offerServices.find((s) => s.slug === slug);

/* ---------- The five product areas (menu and homepage showcase) ---------- */

export type ProductAreaId = "customer-service" | "lead-generation" | "sales-automation" | "search-visibility" | "analytics";

export type ProductArea = {
  id: ProductAreaId;
  /** Menu and tab label. */
  label: string;
  /** One line for the menu. */
  blurb: string;
  pastel: Pastel;
  /** Where the menu and the tab's text link go: an existing page. */
  href: string;
  linkLabel: string;
  title: string;
  description: string;
  benefits: [string, string, string];
};

export const productAreas: ProductArea[] = [
  {
    id: "customer-service",
    label: "AI Customer Service",
    blurb: "Answers questions day and night, in English and Spanish.",
    pastel: "sky",
    href: "/services/answer-day-and-night",
    linkLabel: "How AI customer service works",
    title: "Answer customers around the clock.",
    description: "Give visitors immediate answers to common questions, even when your team is busy or closed.",
    benefits: ["English and Spanish conversations.", "Answers based on your business information.", "Capture inquiries outside business hours."],
  },
  {
    id: "lead-generation",
    label: "Lead Generation",
    blurb: "Quote tools, quizzes and QR codes that collect contacts.",
    pastel: "peach",
    href: "/services/catch-every-lead",
    linkLabel: "See the quote tools and quizzes",
    title: "Turn visitors into opportunities.",
    description: "Make it easier for potential customers to request quotes, ask questions and share their contact information.",
    benefits: ["Interactive quote requests.", "Customer qualification.", "Organized contact information."],
  },
  {
    id: "sales-automation",
    label: "Sales Automation",
    blurb: "Text and email follow-ups until people book.",
    pastel: "butter",
    href: "/services/follow-up",
    linkLabel: "How automatic follow-up works",
    title: "Keep the conversation going.",
    description: "Follow up with potential customers automatically after their first inquiry.",
    benefits: ["Email and SMS follow-ups.", "Appointment reminders where supported.", "Consistent communication."],
  },
  {
    id: "search-visibility",
    label: "Search & AI Visibility",
    blurb: "Show up on Google and in AI answers.",
    pastel: "mint",
    href: "/services/get-found",
    linkLabel: "How we help you get found",
    title: "Help more customers find you.",
    description: "Improve how your business appears when people search for your services online.",
    benefits: ["Search engine optimization.", "Google Business Profile support.", "Content for search engines and AI discovery."],
  },
  {
    id: "analytics",
    label: "Analytics & Reporting",
    blurb: "A plain-English report every Monday.",
    pastel: "lilac",
    href: "/how-it-works#report",
    linkLabel: "See what’s in the Monday report",
    title: "Know what’s working.",
    description: "See how visitors interact with your website and how many become sales opportunities.",
    benefits: ["Website activity.", "Conversations and leads.", "Weekly performance summaries."],
  },
];

/* ---------- Solutions (menu) ---------- */

export const solutions: { label: string; blurb: string; href: string; pastel: Pastel }[] = [
  { label: "Service Businesses", blurb: "Follow one example lead from search to booked job.", href: "/how-it-works", pastel: "peach" },
  { label: "Ecommerce", blurb: "Help shoppers find the right product and buy.", href: "/services/sell-more-online", pastel: "rose" },
  { label: "Recruitment", blurb: "Answer candidates and collect applications.", href: "/services/hire-faster", pastel: "sage" },
];

/* ---------- Trail Passes ---------- */

export type Pass = {
  id: PassId;
  name: string;
  price: number;
  priceLabel: string;
  /** The short outcome shown on the homepage plan cards. */
  outcome: string;
  line: string;
  includes: string[];
  builds?: string;
  popular?: boolean;
  pastel: Pastel;
  serial: string;
};

export const passes: Pass[] = [
  {
    id: "starter",
    name: "Starter",
    price: 300,
    priceLabel: "$300",
    outcome: "Capture more leads.",
    line: "Catch every lead and answer it, day and night.",
    includes: ["Catch every lead", "Answer day and night (website chat)", "Monday Field Report"],
    pastel: "sky",
    serial: "EF-0300-STR",
  },
  {
    id: "plus",
    name: "Plus",
    price: 500,
    priceLabel: "$500",
    outcome: "Automate your follow-up.",
    line: "Follow up until they book, and answer the phone too.",
    builds: "Starter",
    includes: ["Follow up automatically", "Phone answering", "Signs that talk back"],
    popular: true,
    pastel: "peach",
    serial: "EF-0500-PLS",
  },
  {
    id: "pro",
    name: "Pro",
    price: 1000,
    priceLabel: "$1,000",
    outcome: "Grow your visibility.",
    line: "Everything in Plus, and more people find you.",
    builds: "Plus",
    includes: ["Get found on Google and AI tools"],
    pastel: "mint",
    serial: "EF-1000-PRO",
  },
];

export const addOns = [
  { slug: "sell-more-online", name: "Sell more online", price: 200, priceLabel: "$200" },
  { slug: "hire-faster", name: "Hire faster", price: 150, priceLabel: "$150" },
];

/** One-time setup. The same figure appears in `terms` and the pricing FAQs. */
export const SETUP = { price: 500, priceLabel: "$500" } as const;

/** The short terms under the homepage plan cards. Everything else lives on /pricing. */
export const keyTerms = [`${SETUP.priceLabel} one-time setup`, "Cancel monthly", "Texting and calling billed at cost"];

export const everyPass = ["The Monday Field Report", "Real-person support from Abe", "Regular improvements"];

export const terms = [
  `One-time setup: ${SETUP.priceLabel}. Half to start, half when you go live.`,
  "Your monthly fee starts when it’s live, not before.",
  "You get your go-live date in writing.",
  "No long contract. Cancel any month with one email.",
  "10% off when you pay a quarter up front.",
  "Texting and calls billed at cost.",
];

export const passGives = [
  "Get found on Google and AI tools",
  "Catch leads from your website",
  "Answer customers day and night, in English and Spanish",
  "Keep every contact organized",
  "Follow up automatically until they book",
];

export const howSteps = [
  { icon: "search" as const, title: "Get found", body: "More of the right people land on your site." },
  { icon: "chat" as const, title: "Catch", body: "Quote tools, chat and QR codes turn visitors into contacts." },
  { icon: "envelope" as const, title: "Follow up", body: "Texts and emails go out until they book." },
  { icon: "report" as const, title: "Report", body: "Every Monday you see what came in and what booked." },
];

/** Example numbers only. Always shown under an "Example" label. */
export const sampleReport = [
  { label: "Visitors", value: "1,240" },
  { label: "Conversations", value: "86" },
  { label: "Leads", value: "31" },
  { label: "Booked", value: "9" },
  { label: "Missed calls saved", value: "6" },
  { label: "New reviews", value: "4" },
];

export const fitItems = [
  "My website gets steady visitors every month.",
  "We miss calls when we’re busy.",
  "People ask for quotes and then go quiet.",
  "Customers ask us the same questions over and over.",
  "Some of our customers prefer Spanish.",
  "I don’t have time to follow up with every lead.",
];

export const timeline = [
  { when: "Day 0", what: "Free audit" },
  { when: "Day 1", what: "Kickoff call, and your go-live date in writing" },
  { when: "Week 1", what: "We set up your tools, train the AI on your business and start your texting registration" },
  { when: "Week 1", what: "Chat and quote tools go live, and your monthly fee starts" },
  { when: "Weeks 1–2", what: "Texting goes live once US carriers approve your registration" },
  { when: "Every Monday", what: "Your Field Report" },
];

/**
 * The five homepage questions. FAQPage structured data on the homepage is built
 * from this same list, so the visible answers and the schema always match.
 */
export const homepageFaqs: Faq[] = [
  { q: "Do I need a new website?", a: "No. We add everything to the website you already have." },
  {
    q: "How long does setup take?",
    a: "About a week. You get your go-live date in writing on day one, and chat and quote tools usually go live in the first week. Texting follows once US phone carriers approve your registration, which takes from a few days to two weeks.",
  },
  {
    q: "Do I need to manage anything myself?",
    a: "No. We set up the tools, write your messages and review conversations every week. You approve messages before they go out and read a short report every Monday.",
  },
  {
    q: "What does it cost to get started?",
    a: `A ${SETUP.priceLabel} one-time setup, half to start and half when you go live. Plans start at ${passes[0].priceLabel} a month, and your monthly fee only starts once everything is live. Texting and calling are billed at cost.`,
  },
  { q: "Can I cancel at any time?", a: "Yes. There’s no long contract. Cancel any month with one email, and we export your contacts for you." },
];

export const offerFaqs: Faq[] = [
  { q: "Do I need a new website?", a: "No. Everything is added to the site you already have." },
  { q: "Do I need all seven services?", a: "No. Pick a pass, add what you need, and change it any month." },
  {
    q: "Does Foxy talk to my customers?",
    a: "No. Your chat uses your business name and style. Foxy is EchelonFox’s own assistant.",
  },
  { q: "Does it work in Spanish?", a: "Yes. The AI answers in English or Spanish, whichever your customer writes in." },
  {
    q: "What if the AI gets something wrong?",
    a: "It only answers from information you approve. When it isn’t sure, it takes the person’s details and passes them to you. We also review conversations every week.",
  },
  { q: "Who owns the leads?", a: "You do. If you leave, we export your contacts for you." },
  {
    q: "What’s the texting registration?",
    a: "US phone carriers require businesses to register before sending texts. We handle the paperwork. Approval usually takes from a few days to two weeks.",
  },
  { q: "When do I start paying monthly?", a: "When it’s live. Before that you only pay the first half of setup." },
  { q: "Is there a contract?", a: "No long contract. Cancel any month with one email." },
  {
    q: "What if my site doesn’t get many visitors?",
    a: "Then the Pro pass makes sense, because Get found brings in more traffic. The free audit will tell you.",
  },
];

export const pricingFaqs: Faq[] = [
  {
    q: "What does the $500 setup cover?",
    a: "We set up your tools, train the AI on your business, write your first messages and handle the texting registration. You pay half to start and half when you go live.",
  },
  { q: "When do I start paying monthly?", a: "When it’s live. Before that you only pay the first half of setup." },
  {
    q: "What does “texting and calls billed at cost” mean?",
    a: "Phone companies charge a small fee for each text and call minute. We pass that on at exactly what we pay, with no markup.",
  },
  { q: "Can I change passes later?", a: "Yes. Move up or down, or add and drop add-ons, at the start of any month." },
  { q: "Is there a contract?", a: "No long contract. Cancel any month with one email." },
  { q: "How does the 10% discount work?", a: "Pay for three months up front and you get 10% off those three months." },
];

/* ---------- The 2-minute website check ---------- */

export type CheckQuestion = {
  id: string;
  q: string;
  /** Answer label and points (higher is better). */
  options: [string, number][];
  gap: string;
  tip: string;
};

export const checkQuestions: CheckQuestion[] = [
  {
    id: "visitors",
    q: "Roughly how many people visit your website each month?",
    options: [["Under 300", 5], ["300–1,000", 12], ["Over 1,000", 17], ["Not sure", 4]],
    gap: "Not many people reach your site",
    tip: "Keep your Google Business Profile fresh and add one helpful article a month.",
  },
  {
    id: "form",
    q: "What happens after someone fills in your form?",
    options: [["We reply the same day and follow up", 17], ["We reply once", 9], ["It depends", 4], ["Not sure", 0]],
    gap: "Form leads don’t get steady follow-up",
    tip: "Reply within the hour, then follow up on day 1 and day 3.",
  },
  {
    id: "price",
    q: "Can people get a price or quote on your site without calling?",
    options: [["Yes", 17], ["Sort of", 8], ["No", 0]],
    gap: "People can’t get a price without calling",
    tip: "Show a price range or a short quote form near the top of the page.",
  },
  {
    id: "missed",
    q: "What happens when you miss a call?",
    options: [["We call back fast", 17], ["We call back eventually", 8], ["Often nothing", 0]],
    gap: "Missed calls slip away",
    tip: "Send an automatic text within a minute of every missed call.",
  },
  {
    id: "past",
    q: "Do you contact past customers to bring them back?",
    options: [["Regularly", 16], ["Sometimes", 8], ["Never", 0]],
    gap: "Past customers don’t hear from you",
    tip: "Send a short seasonal offer to past customers four times a year.",
  },
  {
    id: "reviews",
    q: "Do you ask happy customers for Google reviews?",
    options: [["Every time", 16], ["Sometimes", 8], ["Never", 0]],
    gap: "Happy customers aren’t asked for reviews",
    tip: "Text a review link the day you finish each job.",
  },
];

export const checkVerdicts = [
  { min: 80, text: "Tidy den. Just a few loose ends." },
  { min: 55, text: "Good bones. A few customers are slipping out the back." },
  { min: 30, text: "Some customers are getting away. I can see where." },
  { min: 0, text: "Plenty of customers are slipping past. Good news: that’s fixable." },
];

/* ---------- The interactive demo on /how-it-works ---------- */

export type DemoBubble =
  | { kind: "bot" | "user"; text: string }
  | { kind: "sms"; from: string; text: string }
  | { kind: "note"; text: string }
  | { kind: "card"; title: string; rows: [string, string][] };

export type DemoStep = { time: string; title: string; caption: string; screen: string; bubbles: DemoBubble[] };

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
      { kind: "bot", text: "Hi! I’m Tidy Den’s AI assistant. Want a cleaning quote in about 30 seconds?" },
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
    caption: "The crew is out on a job. Mike’s call is missed, and he gets a text back in seconds.",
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
    title: "The owner’s Field Report",
    caption: "Every Monday the owner sees what happened: visitors, conversations, leads, bookings and saved calls.",
    screen: "Monday Field Report",
    bubbles: [
      { kind: "card", title: "Your week (example)", rows: [["Visitors", "1,240"], ["Conversations", "86"], ["Leads", "31"], ["Booked", "9"], ["Missed calls saved", "6"]] },
      { kind: "bot", text: "6 missed calls caught. Nobody got away." },
    ],
  },
];
