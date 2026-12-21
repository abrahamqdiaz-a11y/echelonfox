/** Approved public contact details, the price and navigation. */
export const SITE = {
  name: "EchelonFox",
  publicName: "EchelonFox",
  displayName: "EchelonFox",
  tagline: "Turn website visitors into customers.",
  headline: "Stop losing the customers already on your website.",
  url: "https://echelonfox.com",
  description:
    "Our AI answers your website and missed calls in English and Spanish, follows up until people book, and sends you a report every Monday. Free audit.",
  email: "abe.quinn@echelonfox.com",
  bookingUrl: "https://cal.com/abe-quinn/growth-meeting",
  linkedin: "https://www.linkedin.com/company/echelonfox/",
  founder: "Abe Quinn",
} as const;

/** The custom growth work price (shown on /custom). The website-leads plans live in lib/offer.ts. */
export const PRICE = {
  amount: 3200,
  from: "Starting at",
  label: "$3,200",
  period: "a month",
  /** For mid-sentence use. */
  phrase: "starting at $3,200 a month",
  terms: ["Month to month", "No long contract", "Software and ad spend extra"],
} as const;

export const BOOK_CALL = { label: "Book a call", href: "/contact" } as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; color?: string }[];
};

/** Main menu. "Free audit" is added by the header as the main button. */
export const PRIMARY_NAV: NavItem[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "What’s included", href: "/#included" },
  { label: "Pricing", href: "/pricing" },
  { label: "Results", href: "/results" },
  { label: "FAQ", href: "/#faq" },
];
