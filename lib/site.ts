import { services } from "./services";

/** Approved public contact details, the price and navigation. */
export const SITE = {
  name: "EchelonFox",
  publicName: "EchelonFox",
  displayName: "EchelonFox",
  tagline: "A small, friendly marketing team for one flat monthly fee.",
  headline: "Marketing that gets done, by people who care how it turns out.",
  url: "https://echelonfox.com",
  description:
    "EchelonFox is a small marketing team led by Abe Quinn. Strategy, leads, email, content, ads, SEO and your website, all for one flat monthly fee.",
  email: "abe.quinn@echelonfox.com",
  bookingUrl: "https://cal.com/abe-quinn/growth-meeting",
  linkedin: "https://www.linkedin.com/company/echelonfox/",
  founder: "Abe Quinn",
} as const;

/** The one plan. Change it here and it changes everywhere. */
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

export const PRIMARY_NAV: NavItem[] = [
  {
    label: "What’s included",
    href: "/whats-included",
    children: services.map((s) => ({
      label: s.name,
      href: `/whats-included/${s.slug}`,
      color: s.color,
    })),
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Results", href: "/results" },
  { label: "Workshops", href: "/workshops" },
  { label: "Resources", href: "/resources" },
  { label: "Tools", href: "/tools" },
  { label: "Newsletter", href: "/newsletter" },
];
