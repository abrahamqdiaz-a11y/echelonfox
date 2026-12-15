import Link from "next/link";
import { services } from "@/lib/services";
import { BOOK_CALL, SITE } from "@/lib/site";
import Wordmark from "./Wordmark";
import { Campfire, Stars } from "./art";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "What we do",
    links: [["All 12 services", "/whats-included"], ...services.slice(0, 6).map((s) => [s.name, `/whats-included/${s.slug}`] as [string, string])],
  },
  {
    title: "…and more",
    links: services.slice(6).map((s) => [s.name, `/whats-included/${s.slug}`] as [string, string]),
  },
  {
    title: "Around camp",
    links: [
      ["Pricing", "/pricing"],
      ["Try us for one task", "/try-one-task"],
      ["Results", "/results"],
      ["Workshops", "/workshops"],
      ["Nonprofit marketing", "/nonprofits"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Reading by the fire",
    links: [
      ["Resources", "/resources"],
      ["Fractional CMO guide", "/fractional-cmo"],
      ["What a fractional CMO costs", "/fractional-cmo/cost"],
      ["The first 90 days", "/fractional-cmo/first-90-days"],
      ["Free AI search check", "/tools/ai-search-check"],
      ["Field Notes newsletter", "/newsletter"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="site-footer on-dark">
      <Stars className="footer-sky" count={40} seed={11} />
      <div className="container">
        <div className="footer-top">
          <div>
            <Link className="brand" href="/" aria-label="EchelonFox, home">
              <Wordmark inverse />
            </Link>
            <h2 style={{ marginTop: "1.5rem" }}>Pull up a log. Tell us what you’re working on.</h2>
            <div className="btn-row">
              <Link className="btn" href={BOOK_CALL.href}>
                {BOOK_CALL.label}
              </Link>
              <a className="text-link" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </div>
          </div>
          <Campfire />
        </div>
        <div className="footer-grid">
          {columns.map((col) => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-base">
          <p style={{ margin: 0 }}>© {new Date().getFullYear()} EchelonFox. Drawn by hand, sent from the woods.</p>
          <div>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
