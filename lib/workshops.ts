import type { Faq, Pastel } from "./content-types";

export type Workshop = {
  slug: string;
  name: string;
  title: string;
  short: string;
  intro: string;
  aside: string;
  color: Pastel;
  forWho: string[];
  format: { label: string; value: string }[];
  agenda: { title: string; body: string }[];
  takeaways: string[];
  faqs: Faq[];
  metaTitle: string;
  metaDescription: string;
};

export const workshops: Workshop[] = [
  {
    slug: "sales",
    name: "Sales workshop",
    title: "Sell like a ((helpful human))",
    short: "A hands-on session for small sales teams: better first calls, tidier follow-up and a pipeline you can trust.",
    intro:
      "A practical workshop for founders and small sales teams who want more of their conversations to turn into customers, without sounding like a script.",
    aside: "Bring real deals. We’ll work on those, not on made-up ones.",
    color: "peach",
    forWho: [
      "Founders who still do most of the selling",
      "Small teams of two to ten people who talk to prospects",
      "Businesses where quotes go out and then go quiet",
    ],
    format: [
      { label: "Length", value: "Half day or full day" },
      { label: "Where", value: "Online, or at your office" },
      { label: "Group size", value: "Up to 12 people" },
      { label: "Prep", value: "A short questionnaire and three live deals" },
    ],
    agenda: [
      { title: "What your best customers have in common", body: "We sketch your ideal buyer from deals you’ve actually won, so everyone chases the same kind of business." },
      { title: "The first call", body: "How to open, what to ask, when to stop talking. We role-play with your real scenarios and swap notes." },
      { title: "Follow-up that doesn’t nag", body: "A simple rhythm for the days after a quote, with message templates your team edits into their own words." },
      { title: "Pipeline you can believe", body: "Clear stages, honest next steps and a 30-minute weekly review that keeps deals moving." },
    ],
    takeaways: [
      "A one-page picture of your best-fit customer",
      "A first-call question guide in your team’s voice",
      "Follow-up templates for quotes and proposals",
      "Pipeline stages and a weekly review agenda",
    ],
    faqs: [
      { q: "Is this a motivational talk?", a: "No. It’s a working session. People leave with documents they wrote themselves and will actually use on Monday." },
      { q: "Can you tailor it to our industry?", a: "Yes. We read your questionnaire and a few of your real deals before the day, and build the exercises around them." },
      { q: "Do we need a CRM?", a: "It helps but isn’t required. If you have one, we’ll set the stages up in it with you. If you don’t, we’ll suggest a simple place to start." },
      { q: "How is it priced?", a: "Per workshop, not per person, and quoted up front once we know the length and format. Ask us for a quote and some dates." },
    ],
    metaTitle: "Sales workshop for small teams",
    metaDescription: "A hands-on sales workshop for founders and small teams: better first calls, friendly follow-up and a weekly pipeline review that works.",
  },
  {
    slug: "ai-for-teams",
    name: "AI for teams",
    title: "AI your team will ((actually use))",
    short: "A calm, practical introduction to AI tools for everyday work, with guardrails your team understands.",
    intro:
      "A workshop for teams who keep hearing about AI and want to use it sensibly: to draft, summarise, research and tidy up, with clear rules about what stays human.",
    aside: "No robots will be harmed. Or hired.",
    color: "lilac",
    forWho: [
      "Teams who have dabbled with AI tools but have no shared approach",
      "Managers who want a simple, sensible AI policy",
      "Businesses worried about quality, privacy or sounding robotic",
    ],
    format: [
      { label: "Length", value: "Half day or full day" },
      { label: "Where", value: "Online, or at your office" },
      { label: "Group size", value: "Up to 15 people" },
      { label: "Prep", value: "A list of the tasks that eat your week" },
    ],
    agenda: [
      { title: "What these tools are good and bad at", body: "Plain-English basics, with live examples using the tools you already pay for." },
      { title: "Your team’s busywork list", body: "We map the repetitive tasks in your week and pick the ones where AI can safely help." },
      { title: "Drafting without sounding like a robot", body: "How to brief a tool well, then edit its output into your own voice with a short checklist." },
      { title: "Guardrails and a first policy", body: "What never goes into a tool, what always gets checked by a person, and who to ask when unsure." },
    ],
    takeaways: [
      "A shortlist of tasks to try AI on first",
      "Reusable prompt templates for your common jobs",
      "A human review checklist for anything AI drafts",
      "A one-page starter AI policy to adapt with your advisers",
    ],
    faqs: [
      { q: "Which AI tools do you cover?", a: "The ones your team already has access to, plus anything we think is worth a look. We focus on habits that work across tools, because the tools change often." },
      { q: "Do we need technical people in the room?", a: "No. It’s designed for everyday office work. If you have someone technical, they’ll still find the policy and review parts useful." },
      { q: "Is the policy legal advice?", a: "No. It’s a practical starting point. Please have it checked against your contracts, sector rules and data protection obligations." },
      { q: "How is it priced?", a: "Per workshop, quoted up front once we know length, format and group size. Get in touch for a quote and some dates." },
    ],
    metaTitle: "AI for teams workshop",
    metaDescription: "A practical AI workshop for everyday teams: where AI helps, how to draft without sounding robotic, and a first policy with clear guardrails.",
  },
];

export const getWorkshop = (slug: string) => workshops.find((w) => w.slug === slug);
