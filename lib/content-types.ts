/** Shared shapes for the data-driven pages. */

export type Pastel =
  | "peach"
  | "mint"
  | "sky"
  | "lilac"
  | "butter"
  | "rose"
  | "sage"
  | "sand";

export type IconName =
  | "compass"
  | "magnet"
  | "envelope"
  | "gears"
  | "pencil"
  | "palette"
  | "handshake"
  | "layout"
  | "wrench"
  | "megaphone"
  | "magnifier"
  | "sparkle"
  | "search-ad"
  | "chat-bubbles"
  | "robot";

export type Faq = { q: string; a: string };

export type Service = {
  /** URL segment under /whats-included (ad channels sit under /whats-included/paid-ads). */
  slug: string;
  /** Short name used on cards and in the nav, sentence case. */
  name: string;
  /** One or two words for the notebook index tab. */
  tab: string;
  /** Card blurb, 12–20 words. */
  short: string;
  color: Pastel;
  icon: IconName;
  /** The page H1, 4–9 words. One or two words wrapped in ((double parens)) get a hand-drawn circle. */
  title: string;
  /** Hero standfirst, 1–2 sentences. */
  intro: string;
  /** A handwritten side comment, under 14 words, in the company voice ("we"), or from the fox. */
  aside: string;
  problem: {
    heading: string;
    /** 2 short paragraphs. */
    body: string[];
    /** 3–4 tell-tale signs, each under 14 words. */
    signs: string[];
  };
  /** 5–7 items. */
  included: { title: string; body: string }[];
  /** 2–4 honest exclusions or things billed separately. */
  notIncluded: string[];
  /** 4–5 questions. */
  faqs: Faq[];
  /** Under 60 characters, unique. */
  metaTitle: string;
  /** 120–160 characters, unique. */
  metaDescription: string;
  /** Set for ad-channel pages: the parent service slug. */
  parent?: string;
};

export type ArticleCategory =
  | "lead-generation"
  | "email"
  | "copywriting"
  | "sales"
  | "ai";

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  /** Rendered in the handwritten font as a margin note. Under 20 words. */
  | { type: "note"; text: string };

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  /** 1–2 sentences for the card and meta description (120–160 characters). */
  excerpt: string;
  /** ISO date, between 2026-09-01 and 2026-12-14. */
  date: string;
  readMinutes: number;
  body: ArticleBlock[];
};
