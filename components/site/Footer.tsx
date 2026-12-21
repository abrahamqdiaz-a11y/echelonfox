import Link from "next/link";
import { SITE } from "@/lib/site";
import { AUDIT, offerServices } from "@/lib/offer";
import Wordmark from "./Wordmark";
import { Campfire, Stars } from "./art";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "Services",
    links: offerServices.map((x) => [x.title, `/services/${x.slug}`] as [string, string]),
  },
  {
    title: "The Trail Pass",
    links: [
      ["How it works", "/how-it-works"],
      ["See the demo", "/how-it-works#demo"],
      ["Pricing", "/pricing"],
      ["Results", "/results"],
      ["FAQ", "/#faq"],
      ["Free audit", "/audit"],
      ["2-minute website check", "/website-check"],
    ],
  },
  {
    title: "More from EchelonFox",
    links: [
      ["Custom growth work", "/custom"],
      ["Workshops", "/workshops"],
      ["Resources", "/resources"],
      ["Tools", "/tools"],
      ["Field Notes", "/newsletter"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Reading by the fire",
    links: [
      ["Free AI search check", "/tools/ai-search-check"],
      ["Fractional CMO guide", "/fractional-cmo"],
      ["What a fractional CMO costs", "/fractional-cmo/cost"],
      ["Nonprofit marketing", "/nonprofits"],
      ["Try us for one task", "/try-one-task"],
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
            <h2 style={{ marginTop: "1.5rem" }}>Pull up a log. Let’s find where your customers go.</h2>
            <div className="btn-row">
              <Link className="btn" href={AUDIT.href}>
                {AUDIT.label}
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
