import Link from "next/link";
import { SITE } from "@/lib/site";
import { productAreas, solutions } from "@/lib/offer";
import { NewsletterForm } from "./NewsletterSignup";
import Wordmark from "./Wordmark";
import { Campfire, Stars } from "./art";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "Product",
    links: [
      ...productAreas.map((a) => [a.label, a.href] as [string, string]),
      ["Signs that talk back (QR codes)", "/services/signs-that-talk-back"],
    ],
  },
  {
    title: "Solutions",
    links: solutions.map((x) => [x.label, x.href] as [string, string]),
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["How it works", "/how-it-works"],
      ["Example walkthrough", "/how-it-works#demo"],
      ["Pricing", "/pricing"],
      ["Results", "/results"],
      ["FAQ", "/#faq"],
      ["Free audit", "/audit"],
      ["2-minute website check", "/website-check"],
      ["Contact", "/contact"],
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
      ["Free AI search check", "/tools/ai-search-check"],
      ["Fractional CMO guide", "/fractional-cmo"],
      ["What a fractional CMO costs", "/fractional-cmo/cost"],
      ["Nonprofit marketing", "/nonprofits"],
      ["Try us for one task", "/try-one-task"],
    ],
  },
];

export default function Footer({ newsletter = true }: { newsletter?: boolean }) {
  return (
    <footer className="site-footer on-dark">
      <Stars className="footer-sky" count={40} seed={11} />
      <div className="container">
        <div className="footer-top">
          <div>
            <Link className="brand" href="/" aria-label="EchelonFox, home">
              <Wordmark inverse />
            </Link>
            <p className="footer-top__line">
              We set it up. We manage it. You run your business.{" "}
              <a className="text-link" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </p>
            <Campfire />
          </div>
          {newsletter && (
            <section className="footer-news" aria-labelledby="footer-news-title">
              <h2 id="footer-news-title">Field Notes, now and then.</h2>
              <p>Short, practical notes on getting more customers from your website. Written by people.</p>
              <NewsletterForm />
            </section>
          )}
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
