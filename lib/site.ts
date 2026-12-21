import { offerServices } from "./offer";

/** Approved public contact details, the price and navigation. */
export const SITE = {
  name: "EchelonFox",
  publicName: "EchelonFox",
  displayName: "EchelonFox",
  tagline: "Turn your website into your best salesperson.",
  headline: "Stop losing the customers already on your website.",
  url: "https://echelonfox.com",
  description:
    "Get found, catch every lead, answer customers day and night in English and Spanish, and follow up until they book. Free website audit.",
  email: "abe.quinn@echelonfox.com",
  bookingUrl: "https://cal.com/abe-quinn/growth-meeting",
  linkedin: "https://www.linkedin.com/company/echelonfox/",
  founder: "Abe Quinn",
} as const;

/** The custom growth work price (shown on /custom). The Trail Pass prices live in lib/offer.ts. */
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
  {
    label: "Services",
    href: "/#services",
    children: offerServices.map((s) => ({ label: s.title, href: `/services/${s.slug}`, color: s.pastel })),
  },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Results", href: "/results" },
  { label: "FAQ", href: "/#faq" },
];
