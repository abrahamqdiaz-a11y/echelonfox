import { offerServices, productAreas, solutions } from "./offer";

/** Approved public contact details, the price and navigation. */
export const SITE = {
  name: "EchelonFox",
  publicName: "EchelonFox",
  displayName: "EchelonFox",
  tagline: "Turn your website into your best salesperson.",
  headline: "Turn your website into your best salesperson.",
  url: "https://echelonfox.com",
  description:
    "Capture leads, answer customer questions and automate follow-ups with EchelonFox. We set up and manage everything on your existing website.",
  email: "abe.quinn@echelonfox.com",
  bookingUrl: "https://cal.com/abe-quinn/growth-meeting",
  linkedin: "https://www.linkedin.com/company/echelonfox/",
  /** Byline on Resources articles only. The rest of the site speaks as the company. */
  articleAuthor: "Abe Quinn",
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

export type NavLink = { label: string; href: string; blurb?: string; color?: string };
export type NavItem = {
  label: string;
  href: string;
  children?: NavLink[];
  /** Extra links shown under a dropdown's main list. */
  more?: NavLink[];
  /** Paths (without #fragments) that mark this item as the current section. */
  match?: string[];
};

const productLinks = productAreas.map((a) => ({ label: a.label, href: a.href, blurb: a.blurb, color: a.pastel }));
const solutionLinks = solutions.map((s) => ({ label: s.label, href: s.href, blurb: s.blurb, color: s.pastel }));

/** Main menu. "Get a free audit" is added by the header as the main button. */
export const PRIMARY_NAV: NavItem[] = [
  {
    label: "Product",
    href: "/#product",
    children: productLinks,
    more: [
      { label: "Explore the platform", href: "/#product" },
      { label: "QR codes for vans and signs", href: "/services/signs-that-talk-back" },
      { label: "How it works", href: "/how-it-works" },
    ],
    match: [...offerServices.filter((s) => !s.addOn).map((s) => `/services/${s.slug}`)],
  },
  {
    label: "Solutions",
    href: "/how-it-works",
    children: solutionLinks,
    match: ["/services/sell-more-online", "/services/hire-faster"],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];
