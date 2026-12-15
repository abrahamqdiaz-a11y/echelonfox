"use client";
import { useState } from "react";
import Link from "next/link";
import { BOOK_CALL } from "@/lib/site";

type Answer = "yes" | "partly" | "no";
type Q = { id: string; q: string; tip: string };

const groups: { title: string; questions: Q[] }[] = [
  {
    title: "Can machines tell who you are?",
    questions: [
      { id: "about", q: "Your homepage says plainly what you do, for whom and where, in the first few lines.", tip: "Rewrite the top of your homepage so a stranger (or a model) could summarise you in one sentence." },
      { id: "schema", q: "Your site has structured data (schema) for your organisation, services and location.", tip: "Add Organization and Service schema, plus LocalBusiness if you serve an area." },
      { id: "consistent", q: "Your name, address and description match across Google, LinkedIn and directories.", tip: "Tidy up your listings so every profile tells the same story." },
    ],
  },
  {
    title: "Is your content quotable?",
    questions: [
      { id: "pages", q: "Each main service has its own page that answers the obvious questions.", tip: "Give every service a dedicated page with a clear heading, who it’s for and how it works." },
      { id: "faqs", q: "You have FAQ-style answers written in plain language.", tip: "Write short, direct answers to the questions customers ask on sales calls." },
      { id: "fresh", q: "Key pages have been reviewed or updated in the last year.", tip: "Refresh your top pages, with dates, current details and specifics." },
    ],
  },
  {
    title: "Does the wider web vouch for you?",
    questions: [
      { id: "reviews", q: "You have recent reviews on at least one public platform.", tip: "Ask happy customers for reviews regularly, and reply to them." },
      { id: "mentions", q: "Other sites mention you: local press, partners, associations, podcasts.", tip: "Look for a few genuine places to be mentioned: partner pages, guest articles, industry lists." },
    ],
  },
  {
    title: "Can the bots get in, and do you check?",
    questions: [
      { id: "crawl", q: "Your site loads fast and isn’t blocking AI crawlers you’d like to be seen by.", tip: "Check robots.txt and your firewall settings with your web person, and decide which crawlers to allow." },
      { id: "test", q: "You regularly ask ChatGPT, Perplexity or Google’s AI about your category and note what comes up.", tip: "Pick five questions buyers ask, try them monthly, and record who gets named." },
    ],
  },
];
const all = groups.flatMap((g) => g.questions);
const points: Record<Answer, number> = { yes: 2, partly: 1, no: 0 };

export default function AiSearchCheck() {
  const [site, setSite] = useState("");
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const answered = Object.keys(answers).length;
  const score = Math.round((all.reduce((n, q) => n + (answers[q.id] ? points[answers[q.id]] : 0), 0) / (all.length * 2)) * 100);
  const fixes = all.filter((q) => answers[q.id] && answers[q.id] !== "yes");
  const done = answered === all.length;
  const verdict =
    score >= 80 ? "Well set up. Keep checking monthly." : score >= 50 ? "Decent foundations, with gaps worth closing." : "Plenty of room to improve, which is good news: the fixes are clear.";
  const angle = (score / 100) * 180;
  const rad = ((180 - angle) * Math.PI) / 180;
  const nx = 110 + 80 * Math.cos(rad);
  const ny = 110 - 80 * Math.sin(rad);

  return (
    <div className="tool">
      <form onSubmit={(e) => e.preventDefault()} aria-label="AI search check">
        <div className="field" style={{ marginBottom: "1.2rem" }}>
          <label htmlFor="site">Your website (optional, it stays in your browser)</label>
          <input id="site" value={site} onChange={(e) => setSite(e.target.value)} placeholder="yourbusiness.com" inputMode="url" />
        </div>
        {groups.map((g) => (
          <fieldset key={g.title}>
            <legend>{g.title}</legend>
            {g.questions.map((q) => (
              <div key={q.id} role="radiogroup" aria-labelledby={`${q.id}-q`}>
                <p className="tool__q" id={`${q.id}-q`}>
                  {q.q}
                </p>
                <div className="tool__options">
                  {(["yes", "partly", "no"] as Answer[]).map((a) => (
                    <label key={a}>
                      <input type="radio" name={q.id} value={a} checked={answers[q.id] === a} onChange={() => setAnswers({ ...answers, [q.id]: a })} />
                      <span>{a === "yes" ? "Yes" : a === "partly" ? "Partly / not sure" : "No"}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </fieldset>
        ))}
      </form>

      <div className="trail-card score sticky" aria-live="polite">
        <p className="eyebrow" style={{ justifyContent: "center" }}>
          {site ? `Results for ${site}` : "Your results"}
        </p>
        <svg className="score__dial" viewBox="0 0 220 130" aria-hidden="true" focusable="false">
          <path d="M30 110 A80 80 0 0 1 190 110" fill="none" stroke="#e3d5b8" strokeWidth="18" strokeLinecap="round" />
          <path d="M30 110 A80 80 0 0 1 190 110" fill="none" stroke="#e8692c" strokeWidth="18" strokeLinecap="round" pathLength={100} strokeDasharray={`${score} 100`} />
          <line x1="110" y1="110" x2={nx.toFixed(1)} y2={ny.toFixed(1)} stroke="#14213d" strokeWidth="5" strokeLinecap="round" />
          <circle cx="110" cy="110" r="9" fill="#14213d" />
        </svg>
        <p className="score__num">{answered ? score : "–"}</p>
        <p className="muted">
          {answered} of {all.length} answered
        </p>
        {answered > 0 && <p style={{ fontWeight: 700 }}>{done ? verdict : "Keep going for a full score."}</p>}
        {fixes.length > 0 && (
          <>
            <p className="margin-note" style={{ textAlign: "left" }}>
              Where to start:
            </p>
            <ol>
              {fixes.slice(0, 5).map((f) => (
                <li key={f.id}>{f.tip}</li>
              ))}
            </ol>
          </>
        )}
        <p className="small muted">
          A self-check, not a guarantee. Nobody controls what AI tools say, but these basics improve your odds of being
          found and quoted.
        </p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link className="btn" href={BOOK_CALL.href}>
            Get a full check from us
          </Link>
        </div>
      </div>
    </div>
  );
}
