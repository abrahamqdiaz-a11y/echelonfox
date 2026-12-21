/**
 * Original illustrations for the "field notes from a fox" look.
 * Every drawing here is hand-built SVG: no stock art, no icon fonts.
 * Animated strokes use pathLength={1} so CSS can draw them in.
 */
import type { IconName } from "@/lib/content-types";

const NAVY = "#14213d";
const FOX = "#e8692c";
const FOX_BRIGHT = "#f28a3c";
const FOX_DEEP = "#b8481a";
const CREAM = "#fbf4e6";
const BUTTER = "#fbeaae";

type SvgProps = { className?: string; title?: string };

const decorative = (title?: string) =>
  title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const, focusable: "false" as const };

/* ---------- The fox ---------- */

export function FoxHead({ className, title }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...decorative(title)}>
      <path
        d="M5 7 L16 17 Q24 15 32 17 L43 7 Q44 22 39 30 Q32 43 24 44 Q16 43 9 30 Q4 22 5 7 Z"
        fill={FOX}
        stroke={NAVY}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M9 12 L15 18.5 L11 22 Z" fill={NAVY} />
      <path d="M39 12 L33 18.5 L37 22 Z" fill={NAVY} />
      <path
        d="M9.5 29 Q17 31 24 37 Q31 31 38.5 29 Q33 41 24 43 Q15 41 9.5 29 Z"
        fill={CREAM}
        stroke={NAVY}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="17.5" cy="26" r="2.2" fill={NAVY} />
      <circle cx="30.5" cy="26" r="2.2" fill={NAVY} />
      <ellipse cx="24" cy="38" rx="2.8" ry="2.1" fill={NAVY} />
    </svg>
  );
}

/** A sitting fox with a big brushy tail. */
export function FoxSitting({ className, title, lookingBack = false }: SvgProps & { lookingBack?: boolean }) {
  return (
    <svg viewBox="0 0 140 150" className={className} {...decorative(title)}>
      <g stroke={NAVY} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        {/* tail */}
        <path d="M78 136 C118 140 136 108 124 74 C120 60 108 54 100 60 C110 76 112 100 92 114 C86 118 80 120 74 120 Z" fill={FOX} />
        <path d="M100 60 C108 54 120 60 124 74 C126 82 124 88 120 92 C118 80 112 68 100 60 Z" fill={CREAM} />
        {/* body */}
        <path d="M40 140 C30 112 36 84 58 74 C80 82 88 110 80 140 Z" fill={FOX} />
        <path d="M50 86 C56 100 56 120 60 138 C66 118 68 100 66 86 Q58 80 50 86 Z" fill={CREAM} strokeWidth="2.4" />
        {/* paws */}
        <path d="M46 140 V132 Q50 128 55 132 V140 Z" fill={NAVY} />
        <path d="M63 140 V132 Q67 128 72 132 V140 Z" fill={NAVY} />
        {/* head */}
        <g transform={lookingBack ? "translate(116 0) scale(-1 1)" : undefined}>
          <path d="M36 50 L38 20 L52 34 Q58 32 66 34 L80 20 L82 50 Q76 70 59 76 Q42 70 36 50 Z" fill={FOX} />
          <path d="M41 27 L49 35 L42 38 Z" fill={NAVY} strokeWidth="1.5" />
          <path d="M77 27 L69 35 L76 38 Z" fill={NAVY} strokeWidth="1.5" />
          <path d="M40 54 Q50 56 59 64 Q68 56 78 54 Q72 72 59 76 Q46 72 40 54 Z" fill={CREAM} strokeWidth="2.4" />
          <path d="M48 47 q3 -3 6 0" fill="none" strokeWidth="2.6" />
          <path d="M64 47 q3 -3 6 0" fill="none" strokeWidth="2.6" />
          <ellipse cx="59" cy="66" rx="3.4" ry="2.6" fill={NAVY} strokeWidth="1" />
        </g>
      </g>
    </svg>
  );
}

/** A small trotting fox for the fit trail. */
export function FoxTrotting({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 100 80" className={className} aria-hidden="true" focusable="false">
      <g stroke={NAVY} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M24 44 C8 40 2 26 6 16 C14 24 22 30 34 34 Z" fill={FOX} />
        <path d="M6 16 C3 22 4 28 8 33 C9 27 9 22 6 16 Z" fill={CREAM} strokeWidth="2" />
        <path d="M24 34 C40 28 62 30 70 38 C72 50 62 56 46 56 C34 56 24 52 24 34 Z" fill={FOX} />
        <path d="M30 56 L26 72 M40 57 L40 72 M56 56 L60 72 M64 52 L72 70" fill="none" strokeWidth="4" />
        <path d="M62 36 L64 14 L74 26 L84 22 L86 36 Q90 44 96 46 Q92 54 80 54 Q68 52 62 36 Z" fill={FOX} />
        <path d="M80 54 Q90 54 96 46 Q86 46 80 44 Z" fill={CREAM} strokeWidth="2" />
        <circle cx="80" cy="36" r="2.2" fill={NAVY} stroke="none" />
        <circle cx="96" cy="46" r="2" fill={NAVY} stroke="none" />
      </g>
    </svg>
  );
}

/* ---------- Brush strokes (hero) ---------- */

export function BrushTail({ className, id = "hero" }: SvgProps & { id?: string }) {
  const f = `brush-${id}`;
  const sweep = "M110 640 C 300 600 400 470 530 380 C 670 290 770 240 980 70";
  return (
    <svg viewBox="0 0 1000 700" className={className} aria-hidden="true" focusable="false">
      <defs>
        <filter id={f} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.09" numOctaves="3" seed="7" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="26" />
        </filter>
      </defs>
      <g filter={`url(#${f})`} fill="none" strokeLinecap="round">
        <path d={sweep} pathLength={1} stroke={FOX_DEEP} strokeWidth="150" opacity="0.55" />
        <path d={sweep} pathLength={1} stroke={FOX} strokeWidth="118" />
        <path d="M150 610 C 300 560 420 450 560 360 C 690 280 790 220 940 100" pathLength={1} stroke={FOX_BRIGHT} strokeWidth="46" opacity="0.85" />
        <path d="M230 650 C 390 600 470 500 600 420" pathLength={1} stroke={FOX} strokeWidth="60" opacity="0.7" />
        {/* the white tail tip */}
        <path d="M850 170 C 900 130 940 100 982 66" pathLength={1} stroke={CREAM} strokeWidth="96" />
        <path d="M130 560 C 260 530 340 450 430 380" pathLength={1} stroke={FOX_BRIGHT} strokeWidth="22" opacity="0.6" />
      </g>
      {/* dry-brush bristle flecks */}
      <g fill="none" stroke={BUTTER} strokeLinecap="round" opacity="0.5">
        <path d="M300 560 C 420 500 500 420 600 360" strokeWidth="3" strokeDasharray="40 18 6 22" />
        <path d="M340 600 C 460 530 560 440 700 350" strokeWidth="2.5" strokeDasharray="60 30 10 26" />
        <path d="M640 330 C 720 280 800 220 880 150" strokeWidth="3" strokeDasharray="30 20" />
      </g>
    </svg>
  );
}

/** Deterministic star field, so server and client render the same positions. */
function starField(count: number, seed: number) {
  const out: { x: number; y: number; r: number; t: boolean }[] = [];
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < count; i++) out.push({ x: rnd() * 1000, y: rnd() * 600, r: 0.8 + rnd() * 2, t: rnd() > 0.6 });
  return out;
}

export function Stars({ className, count = 46, seed = 3, moon = true }: SvgProps & { count?: number; seed?: number; moon?: boolean }) {
  const stars = starField(count, seed);
  return (
    <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      {stars.map((st, i) => (
        <circle key={i} cx={st.x.toFixed(1)} cy={st.y.toFixed(1)} r={st.r.toFixed(2)} className={st.t ? "twinkle" : undefined} fill="#fff6dc" opacity={st.t ? 0.9 : 0.55} />
      ))}
      {moon && <path d="M860 70 a34 34 0 1 0 30 50 a28 28 0 1 1 -30 -50 Z" fill={BUTTER} opacity="0.9" />}
    </svg>
  );
}

/* ---------- Hand-drawn marks ---------- */

/** Wraps a word or two in a hand-drawn circle. */
export function Circled({ children }: { children: React.ReactNode }) {
  return (
    <span className="circled">
      {children}
      <svg viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          d="M22 50 C 12 22, 92 6, 152 10 C 196 14, 200 54, 158 68 C 108 82, 26 76, 10 52 C 2 38, 30 22, 70 16"
        />
      </svg>
    </span>
  );
}

export function Underlined({ children }: { children: React.ReactNode }) {
  return (
    <span className="underlined">
      {children}
      <svg viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path pathLength={1} vectorEffect="non-scaling-stroke" d="M2 8 C 40 2, 90 12, 140 5 S 186 6, 198 4" />
      </svg>
    </span>
  );
}

/** Renders a title, turning ((words)) into circled words. */
export function HandTitle({ text }: { text: string }) {
  const parts = text.split(/(\(\([^)]+\)\))/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("((") ? <Circled key={i}>{p.slice(2, -2)}</Circled> : <span key={i}>{p}</span>,
      )}
    </>
  );
}
export const plainTitle = (text: string) => text.replace(/\(\(|\)\)/g, "");

/** A pencil arrow with a scribbled label, pointing right (or left) at a button. */
export function PencilArrow({ label, flip = false, className }: { label: string; flip?: boolean; className?: string }) {
  return (
    <span className={`pencil-note ${className ?? ""}`} aria-hidden="true" style={flip ? { flexDirection: "row-reverse" } : undefined}>
      <span className="hand">{label}</span>
      <svg viewBox="0 0 80 56" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={flip ? { transform: "scaleX(-1)" } : undefined}>
        <path d="M4 10 C 14 36, 40 50, 70 38" />
        <path d="M57 31 L71 38 L61 49" />
      </svg>
    </span>
  );
}

export function ScribbleArrow({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 120 60" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M6 34 C 22 12, 40 52, 56 30 C 66 16, 80 20, 108 30" />
      <path d="M94 18 L109 30 L94 42" />
    </svg>
  );
}

export function Squiggle({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M6 36 C 10 20, 20 34, 24 22 S 34 8, 42 12" />
      <path d="M34 8 L43 12 L38 20" />
    </svg>
  );
}

export function Tick({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 13 C 6 15, 8 17, 9.5 19 C 12 13, 16 8, 21 4" />
    </svg>
  );
}

export function Cross({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M5 5 C 10 10, 14 14, 19 19 M19 5 C 14 9, 9 14, 5 19" />
    </svg>
  );
}

export function Plus({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true" focusable="false">
      <circle cx="14" cy="14" r="12" fill={BUTTER} stroke={NAVY} strokeWidth="2.2" />
      <path d="M14 8 V20 M8 14 H20" stroke={NAVY} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Chevron({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M2.5 4.5 L6 8 L9.5 4.5" />
    </svg>
  );
}

/* ---------- Postcard bits ---------- */

export function Stamp({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 150 160" className={className} aria-hidden="true" focusable="false">
      <rect x="8" y="8" width="112" height="136" fill="#f7d2d8" />
      <rect x="8" y="8" width="112" height="136" fill="none" stroke="#fffaf0" strokeWidth="10" strokeDasharray="0 11" strokeLinecap="round" />
      <rect x="18" y="18" width="92" height="116" fill={NAVY} />
      <Stars className="" count={0} />
      <circle cx="88" cy="38" r="9" fill={BUTTER} />
      <circle cx="30" cy="34" r="1.4" fill="#fff6dc" />
      <circle cx="50" cy="28" r="1" fill="#fff6dc" />
      <circle cx="66" cy="44" r="1.2" fill="#fff6dc" />
      <path d="M18 112 L36 82 L50 104 L64 74 L84 108 L96 92 L110 112 V134 H18 Z" fill="#4f6b3a" />
      <g transform="translate(44 92) scale(0.62)">
        <path d="M5 7 L16 17 Q24 15 32 17 L43 7 Q44 22 39 30 Q32 43 24 44 Q16 43 9 30 Q4 22 5 7 Z" fill={FOX} stroke={NAVY} strokeWidth="2" />
        <path d="M9.5 29 Q17 31 24 37 Q31 31 38.5 29 Q33 41 24 43 Q15 41 9.5 29 Z" fill={CREAM} />
        <circle cx="17.5" cy="26" r="2" fill={NAVY} />
        <circle cx="30.5" cy="26" r="2" fill={NAVY} />
      </g>
      <text x="64" y="129" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="9" letterSpacing="1.5" fill={CREAM}>FIELD POST</text>
      {/* postmark */}
      <g fill="none" stroke={NAVY} strokeWidth="2" opacity="0.55">
        <circle cx="112" cy="118" r="26" />
        <circle cx="112" cy="118" r="20" />
        <path d="M60 60 q10 -6 20 0 t20 0 t20 0 t20 0" />
        <path d="M60 70 q10 -6 20 0 t20 0 t20 0 t20 0" />
        <path d="M60 80 q10 -6 20 0 t20 0 t20 0 t20 0" />
      </g>
      <text x="112" y="121" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="7" letterSpacing="1" fill={NAVY} opacity="0.65">TRAIL MAIL</text>
    </svg>
  );
}

export function SignatureSwash({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 220 90" className={className} aria-hidden="true" focusable="false" fill="none" stroke={NAVY} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      {/* A */}
      <path pathLength={1} d="M10 70 C 22 50, 34 22, 44 10 C 48 30, 52 52, 58 70 M24 46 C 34 44, 44 44, 54 46" />
      {/* b */}
      <path pathLength={1} d="M70 12 C 70 32, 68 52, 68 70 C 72 54, 92 50, 94 60 C 96 70, 82 74, 70 68" />
      {/* e */}
      <path pathLength={1} d="M108 60 C 120 58, 128 52, 122 46 C 114 42, 104 54, 108 64 C 112 72, 124 70, 132 64" />
      {/* swash */}
      <path pathLength={1} d="M14 82 C 70 74, 140 72, 210 60 C 190 70, 170 74, 150 76" stroke={FOX} />
    </svg>
  );
}

/* ---------- Map pin ---------- */

export function MapPin({ className, fill = FOX }: SvgProps & { fill?: string }) {
  return (
    <svg viewBox="0 0 74 92" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="37" cy="88" rx="14" ry="3.5" fill={NAVY} opacity="0.2" />
      <path d="M37 4 C18 4 6 18 6 35 C6 58 37 86 37 86 C37 86 68 58 68 35 C68 18 56 4 37 4 Z" fill={fill} stroke={NAVY} strokeWidth="3.2" strokeLinejoin="round" />
      <circle cx="37" cy="34" r="19" fill={CREAM} stroke={NAVY} strokeWidth="2.6" />
    </svg>
  );
}

/* ---------- Campfire ---------- */

export function Campfire({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 380 230" className={`campfire ${className ?? ""}`} aria-hidden="true" focusable="false">
      <ellipse cx="190" cy="200" rx="150" ry="22" fill={FOX} opacity="0.12" />
      <ellipse cx="150" cy="150" rx="90" ry="70" fill={FOX} opacity="0.08" />
      {/* tent */}
      <path d="M262 206 L318 108 L374 206 Z" fill="#24345a" stroke={CREAM} strokeOpacity="0.35" strokeWidth="2" strokeLinejoin="round" />
      <path d="M318 108 L304 206 H332 Z" fill="#0c1529" />
      <path d="M318 108 L318 96" stroke={CREAM} strokeOpacity="0.5" strokeWidth="2" />
      {/* stones */}
      {[96, 118, 142, 166, 190, 210].map((x, i) => (
        <ellipse key={x} cx={x} cy={204 - (i % 2) * 2} rx="12" ry="7" fill="#5b6478" stroke="#0c1529" strokeWidth="1.5" />
      ))}
      {/* logs */}
      <path d="M96 196 L196 170" stroke="#7a4a2a" strokeWidth="13" strokeLinecap="round" />
      <path d="M106 170 L204 198" stroke="#8d5a35" strokeWidth="13" strokeLinecap="round" />
      {/* flames */}
      <path className="flame" d="M150 190 C 110 180 116 140 134 118 C 136 136 146 140 150 128 C 152 110 156 92 172 76 C 170 104 196 122 192 156 C 190 178 176 190 150 190 Z" fill={FOX} />
      <path className="flame flame--b" d="M152 190 C 128 184 130 160 142 146 C 144 158 152 160 154 150 C 156 138 160 128 170 118 C 170 140 184 154 180 172 C 176 186 166 190 152 190 Z" fill={FOX_BRIGHT} />
      <path className="flame flame--c" d="M154 190 C 142 186 144 172 150 166 C 152 172 158 172 158 166 C 160 160 162 156 166 152 C 168 166 174 176 168 184 C 166 188 160 190 154 190 Z" fill={BUTTER} />
      {/* sparks */}
      <circle className="twinkle" cx="176" cy="66" r="2.2" fill={BUTTER} />
      <circle className="twinkle" cx="140" cy="84" r="1.6" fill={FOX_BRIGHT} />
      <circle className="twinkle" cx="188" cy="96" r="1.4" fill={BUTTER} />
      {/* fox warming its paws */}
      <g transform="translate(6 92) scale(0.78)">
        <path d="M78 136 C118 140 136 108 124 74 C120 60 108 54 100 60 C110 76 112 100 92 114 C86 118 80 120 74 120 Z" fill={FOX_DEEP} transform="translate(-60 0) scale(1 1)" />
        <path d="M40 140 C30 112 36 84 58 74 C80 82 88 110 80 140 Z" fill={FOX_DEEP} />
        <path d="M36 50 L38 20 L52 34 Q58 32 66 34 L80 20 L82 50 Q76 70 59 76 Q42 70 36 50 Z" fill={FOX_DEEP} />
        <path d="M50 86 C56 100 56 120 60 138 C66 118 68 100 66 86 Q58 80 50 86 Z" fill={CREAM} opacity="0.85" />
        <path d="M40 54 Q50 56 59 64 Q68 56 78 54 Q72 72 59 76 Q46 72 40 54 Z" fill={CREAM} opacity="0.85" />
        <path d="M64 47 q3 -3 6 0" fill="none" stroke={NAVY} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M48 47 q3 -3 6 0" fill="none" stroke={NAVY} strokeWidth="2.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ---------- Envelope (newsletter) ---------- */

export function EnvelopeArt({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 140 100" className={className} aria-hidden="true" focusable="false">
      <rect x="6" y="14" width="128" height="80" rx="6" fill={CREAM} stroke={NAVY} strokeWidth="3.2" />
      <path d="M8 18 L70 62 L132 18" fill="none" stroke={NAVY} strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M8 92 L56 52 M132 92 L84 52" stroke={NAVY} strokeWidth="2.4" />
      <rect x="100" y="24" width="24" height="28" fill={FOX} stroke={NAVY} strokeWidth="2" transform="rotate(6 112 38)" />
      <path d="M38 6 C 44 0, 50 6, 46 12" fill="none" stroke={BUTTER} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Barcode (ticket) ---------- */

export function Barcode({ className }: SvgProps) {
  const bars = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 2, 1, 3, 1];
  let x = 0;
  return (
    <svg viewBox="0 0 110 30" preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      {bars.map((w, i) => {
        const r = i % 2 === 0 ? <rect key={i} x={x} y="0" width={w} height="30" fill={NAVY} /> : null;
        x += w + 1.2;
        return r;
      })}
    </svg>
  );
}

/* ---------- Service icons ---------- */

const iconStroke = { stroke: NAVY, strokeWidth: 2.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function ServiceIcon({ name, className }: { name: IconName; className?: string }) {
  const body = (() => {
    switch (name) {
      case "compass":
        return (
          <>
            <circle cx="24" cy="24" r="18" fill={CREAM} {...iconStroke} />
            <path d="M24 9 V12 M24 36 V39 M9 24 H12 M36 24 H39" {...iconStroke} />
            <path d="M24 12 L29 24 L24 36 L19 24 Z" fill={CREAM} {...iconStroke} />
            <path d="M24 12 L29 24 L19 24 Z" fill={FOX} {...iconStroke} />
          </>
        );
      case "magnet":
        return (
          <>
            <path d="M10 8 H20 V24 A4 4 0 0 0 28 24 V8 H38 V24 A14 14 0 0 1 10 24 Z" fill={FOX} {...iconStroke} />
            <path d="M10 8 H20 V15 H10 Z M28 8 H38 V15 H28 Z" fill={CREAM} {...iconStroke} />
            <path d="M6 42 L10 38 M42 42 L38 38 M24 45 V41" {...iconStroke} />
          </>
        );
      case "envelope":
        return (
          <>
            <rect x="5" y="11" width="38" height="27" rx="4" fill={CREAM} {...iconStroke} />
            <path d="M6 13 L24 27 L42 13" fill="none" {...iconStroke} />
            <path d="M24 33 C 20 30, 20 27, 22.5 27 C 23.5 27, 24 28, 24 28 C 24 28, 24.5 27, 25.5 27 C 28 27, 28 30, 24 33 Z" fill={FOX} stroke={NAVY} strokeWidth="1.4" />
          </>
        );
      case "gears":
        return (
          <>
            <circle cx="19" cy="20" r="10" fill="none" stroke={NAVY} strokeWidth="6" strokeDasharray="4.2 3.6" />
            <circle cx="19" cy="20" r="8" fill={CREAM} {...iconStroke} />
            <circle cx="19" cy="20" r="3" fill={FOX} {...iconStroke} />
            <circle cx="33" cy="33" r="7" fill="none" stroke={NAVY} strokeWidth="5" strokeDasharray="3.4 3" />
            <circle cx="33" cy="33" r="5.4" fill={FOX} {...iconStroke} />
            <circle cx="33" cy="33" r="1.8" fill={CREAM} />
          </>
        );
      case "pencil":
        return (
          <g transform="rotate(-40 24 24)">
            <rect x="19" y="4" width="10" height="30" rx="1.5" fill={FOX} {...iconStroke} />
            <path d="M19 10 H29" {...iconStroke} />
            <path d="M19 34 L24 44 L29 34 Z" fill={CREAM} {...iconStroke} />
            <path d="M22.4 39 L24 44 L25.6 39 Z" fill={NAVY} />
          </g>
        );
      case "palette":
        return (
          <>
            <path d="M24 6 C 12 6 5 15 5 24 C 5 34 13 42 23 42 C 27 42 28 39 26 36 C 24 33 26 30 30 30 H35 C 40 30 43 27 43 22 C 43 13 35 6 24 6 Z" fill={CREAM} {...iconStroke} />
            <circle cx="15" cy="20" r="3.4" fill={FOX} stroke={NAVY} strokeWidth="1.6" />
            <circle cx="24" cy="14" r="3.4" fill={BUTTER} stroke={NAVY} strokeWidth="1.6" />
            <circle cx="33" cy="18" r="3.4" fill="#4f6b3a" stroke={NAVY} strokeWidth="1.6" />
            <circle cx="15" cy="31" r="3.4" fill="#9bb7df" stroke={NAVY} strokeWidth="1.6" />
          </>
        );
      case "handshake":
        return (
          <>
            <path d="M14 18 L24 30 L34 18 M14 18 L34 18" fill="none" stroke={NAVY} strokeWidth="2.2" strokeDasharray="3 3" />
            <circle cx="14" cy="16" r="6" fill={FOX} {...iconStroke} />
            <circle cx="34" cy="16" r="6" fill={CREAM} {...iconStroke} />
            <circle cx="24" cy="33" r="7" fill={BUTTER} {...iconStroke} />
            <path d="M6 44 C 8 38, 12 36, 16 36 M42 44 C 40 38, 36 36, 32 36" fill="none" {...iconStroke} />
          </>
        );
      case "layout":
        return (
          <>
            <rect x="5" y="8" width="38" height="32" rx="4" fill={CREAM} {...iconStroke} />
            <path d="M5 15 H43" {...iconStroke} />
            <circle cx="10" cy="11.5" r="1.2" fill={NAVY} />
            <circle cx="14" cy="11.5" r="1.2" fill={NAVY} />
            <rect x="10" y="20" width="16" height="10" rx="1.5" fill={FOX} {...iconStroke} strokeWidth="2" />
            <path d="M30 21 H38 M30 26 H36 M10 35 H38" {...iconStroke} strokeWidth="2.2" />
          </>
        );
      case "wrench":
        return (
          <>
            <path d="M30 6 C 24 6 20 12 22 18 L7 33 C 5 35 5 38 7 40 C 9 42 12 42 14 40 L29 25 C 35 27 41 22 41 16 L35 20 L29 18 L28 12 Z" fill={CREAM} {...iconStroke} />
            <circle cx="10.5" cy="36.5" r="1.6" fill={FOX} />
            <path d="M34 34 L40 40 M38 30 L44 36" stroke={FOX} strokeWidth="2.6" strokeLinecap="round" />
          </>
        );
      case "megaphone":
        return (
          <>
            <path d="M8 20 H14 L34 9 V39 L14 28 H8 Z" fill={FOX} {...iconStroke} />
            <path d="M14 20 V28" {...iconStroke} />
            <path d="M11 28 L14 39 H19 L17 28" fill={CREAM} {...iconStroke} />
            <path d="M39 18 C 42 21, 42 27, 39 30 M42 13 C 47 19, 47 29, 42 35" fill="none" {...iconStroke} />
          </>
        );
      case "magnifier":
        return (
          <>
            <circle cx="20" cy="20" r="13" fill={CREAM} {...iconStroke} />
            <path d="M14 16 C 15 13, 18 11, 21 11" fill="none" stroke={FOX} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M29.5 29.5 L41 41" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
            <path d="M29.5 29.5 L41 41" stroke={FOX} strokeWidth="2.4" strokeLinecap="round" />
          </>
        );
      case "sparkle":
        return (
          <>
            <path d="M20 6 C 21 16, 24 19, 34 20 C 24 21, 21 24, 20 34 C 19 24, 16 21, 6 20 C 16 19, 19 16, 20 6 Z" fill={FOX} {...iconStroke} />
            <path d="M36 28 C 36.6 33, 38 34.4, 43 35 C 38 35.6, 36.6 37, 36 42 C 35.4 37, 34 35.6, 29 35 C 34 34.4, 35.4 33, 36 28 Z" fill={BUTTER} {...iconStroke} strokeWidth="2" />
            <circle cx="38" cy="10" r="2" fill={NAVY} />
          </>
        );
      case "search-ad":
        return (
          <>
            <rect x="4" y="9" width="40" height="30" rx="4" fill={CREAM} {...iconStroke} />
            <rect x="9" y="14" width="30" height="7" rx="3.5" fill="#fff" {...iconStroke} strokeWidth="2" />
            <rect x="9" y="25" width="11" height="8" rx="2" fill={FOX} {...iconStroke} strokeWidth="2" />
            <text x="14.5" y="31.6" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="6" fill={NAVY}>AD</text>
            <path d="M24 27 H38 M24 31 H34" {...iconStroke} strokeWidth="2" />
          </>
        );
      case "chat-bubbles":
        return (
          <>
            <path d="M6 10 H30 A4 4 0 0 1 34 14 V26 A4 4 0 0 1 30 30 H16 L9 36 V30 H6 A2 2 0 0 1 4 28 V12 A2 2 0 0 1 6 10 Z" fill={FOX} {...iconStroke} />
            <path d="M22 22 H40 A4 4 0 0 1 44 26 V35 A3 3 0 0 1 41 38 V43 L35 38 H26 A4 4 0 0 1 22 34 Z" fill={CREAM} {...iconStroke} />
            <path d="M11 18 H26 M11 23 H21" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round" />
          </>
        );
      case "robot":
        return (
          <>
            <path d="M24 6 V12" {...iconStroke} />
            <circle cx="24" cy="6" r="2.6" fill={FOX} {...iconStroke} strokeWidth="2" />
            <rect x="9" y="12" width="30" height="24" rx="7" fill={CREAM} {...iconStroke} />
            <circle cx="18" cy="23" r="3" fill={NAVY} />
            <circle cx="30" cy="23" r="3" fill={NAVY} />
            <path d="M18 30 C 21 32, 27 32, 30 30" fill="none" {...iconStroke} strokeWidth="2.2" />
            <path d="M5 22 V28 M43 22 V28" {...iconStroke} />
            <path d="M16 36 V42 H32 V36" fill={FOX} {...iconStroke} />
          </>
        );
    }
  })();
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {body}
    </svg>
  );
}

/** Small decorative icons used on cards that aren't services. */
export function TentIcon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M4 40 L24 8 L44 40 Z" fill={FOX} {...iconStroke} />
      <path d="M24 8 L18 40 H30 Z" fill={CREAM} {...iconStroke} />
      <path d="M2 40 H46" {...iconStroke} />
    </svg>
  );
}
export function BookIcon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M6 10 C 14 8 20 9 24 13 C 28 9 34 8 42 10 V38 C 34 36 28 37 24 41 C 20 37 14 36 6 38 Z" fill={CREAM} {...iconStroke} />
      <path d="M24 13 V41" {...iconStroke} />
      <path d="M11 17 H19 M11 22 H19 M29 17 H37 M29 22 H35" stroke={FOX} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
export function HeartIcon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M24 41 C 8 30 4 22 6 15 C 8 8 18 6 24 14 C 30 6 40 8 42 15 C 44 22 40 30 24 41 Z" fill={FOX} {...iconStroke} />
      <path d="M14 15 C 15 13 17 12 19 12" stroke={CREAM} strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}
export function FlagIcon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <path d="M10 44 V6" {...iconStroke} />
      <path d="M10 8 C 18 4 24 12 32 8 C 36 6 38 6 40 7 V25 C 34 22 28 30 20 26 C 16 24 12 25 10 26 Z" fill={FOX} {...iconStroke} />
    </svg>
  );
}

/* ---------- Foxy, the detective ---------- */

/** Foxy: the sitting fox in a detective hat, holding a magnifying glass. */
export function FoxDetective({ className, title }: SvgProps) {
  return (
    <svg viewBox="0 0 140 150" className={className} {...decorative(title)}>
      <FoxSittingParts />
      <g stroke={NAVY} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        {/* detective hat */}
        <path d="M45 31 Q45 9 59 7 Q73 9 73 31 Z" fill={NAVY} stroke={CREAM} strokeWidth="2.2" />
        <path d="M46 25 Q59 21 72 25 L73 31 Q59 27 45 31 Z" fill={FOX} strokeWidth="2" />
        <path d="M34 34 Q59 24 84 34 Q59 40 34 34 Z" fill={NAVY} stroke={CREAM} strokeWidth="2.2" />
        <circle cx="59" cy="6" r="3" fill={FOX} strokeWidth="2" />
        {/* magnifying glass */}
        <path d="M37 108 L52 126" strokeWidth="6" stroke={NAVY} />
        <path d="M37 108 L52 126" strokeWidth="2.4" stroke={FOX_DEEP} />
        <circle cx="27" cy="96" r="15" fill={BUTTER} fillOpacity="0.8" strokeWidth="3.4" />
        <path d="M19 89 Q23 84 29 84" fill="none" stroke={CREAM} strokeWidth="2.6" />
      </g>
    </svg>
  );
}

/** The sitting fox's shapes, shared by FoxDetective. */
function FoxSittingParts() {
  return (
    <g stroke={NAVY} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M78 136 C118 140 136 108 124 74 C120 60 108 54 100 60 C110 76 112 100 92 114 C86 118 80 120 74 120 Z" fill={FOX} />
      <path d="M100 60 C108 54 120 60 124 74 C126 82 124 88 120 92 C118 80 112 68 100 60 Z" fill={CREAM} />
      <path d="M40 140 C30 112 36 84 58 74 C80 82 88 110 80 140 Z" fill={FOX} />
      <path d="M50 86 C56 100 56 120 60 138 C66 118 68 100 66 86 Q58 80 50 86 Z" fill={CREAM} strokeWidth="2.4" />
      <path d="M46 140 V132 Q50 128 55 132 V140 Z" fill={NAVY} />
      <path d="M63 140 V132 Q67 128 72 132 V140 Z" fill={NAVY} />
      <path d="M36 50 L38 20 L52 34 Q58 32 66 34 L80 20 L82 50 Q76 70 59 76 Q42 70 36 50 Z" fill={FOX} />
      <path d="M41 27 L49 35 L42 38 Z" fill={NAVY} strokeWidth="1.5" />
      <path d="M77 27 L69 35 L76 38 Z" fill={NAVY} strokeWidth="1.5" />
      <path d="M40 54 Q50 56 59 64 Q68 56 78 54 Q72 72 59 76 Q46 72 40 54 Z" fill={CREAM} strokeWidth="2.4" />
      <path d="M48 47 q3 -3 6 0" fill="none" strokeWidth="2.6" />
      <path d="M64 47 q3 -3 6 0" fill="none" strokeWidth="2.6" />
      <ellipse cx="59" cy="66" rx="3.4" ry="2.6" fill={NAVY} strokeWidth="1" />
    </g>
  );
}

/* ---------- Small step icons for the Trail Pass ---------- */

const stepStroke = { stroke: NAVY, strokeWidth: 2.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export function StepIcon({ name, className }: { name: "search" | "chat" | "envelope" | "calendar" | "report"; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {name === "chat" && (
        <>
          <path d="M6 10 H32 A4 4 0 0 1 36 14 V27 A4 4 0 0 1 32 31 H17 L10 37 V31 H6 A4 4 0 0 1 2 27 V14 A4 4 0 0 1 6 10 Z" fill={CREAM} {...stepStroke} />
          <path d="M22 20 H42 A4 4 0 0 1 46 24 V35 A4 4 0 0 1 42 39 H40 V44 L34 39 H22 A4 4 0 0 1 18 35 V24 A4 4 0 0 1 22 20 Z" fill={FOX} {...stepStroke} />
          <path d="M26 30 H38" {...stepStroke} />
        </>
      )}
      {name === "envelope" && (
        <>
          <rect x="4" y="11" width="40" height="27" rx="4" fill={CREAM} {...stepStroke} />
          <path d="M5 13 L24 27 L43 13" fill="none" {...stepStroke} />
          <circle cx="40" cy="11" r="6" fill={FOX} {...stepStroke} />
        </>
      )}
      {name === "calendar" && (
        <>
          <rect x="5" y="9" width="38" height="34" rx="4" fill={CREAM} {...stepStroke} />
          <path d="M5 18 H43" {...stepStroke} />
          <path d="M15 5 V12 M33 5 V12" {...stepStroke} />
          <path d="M16 30 L21 35 L32 24" fill="none" stroke={FOX_DEEP} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {name === "search" && (
        <>
          <circle cx="20" cy="20" r="13" fill={CREAM} {...stepStroke} />
          <path d="M30 30 L43 43" stroke={NAVY} strokeWidth="6" strokeLinecap="round" />
          <path d="M30 30 L43 43" stroke={FOX} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M13 17 Q16 12 21 12" fill="none" {...stepStroke} />
        </>
      )}
      {name === "report" && (
        <>
          <rect x="6" y="5" width="36" height="40" rx="4" fill={CREAM} {...stepStroke} />
          <path d="M14 36 V28 M22 36 V20 M30 36 V24 M38 36 V14" stroke={FOX} strokeWidth="4" strokeLinecap="round" />
          <path d="M12 38 H40" {...stepStroke} />
        </>
      )}
    </svg>
  );
}
