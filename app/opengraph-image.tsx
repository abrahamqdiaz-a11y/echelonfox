import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Foxy, the EchelonFox AI, with a magnifying glass. Stop losing the customers already on your website.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Foxy in a detective hat: the same shapes as FoxDetective in components/site/art.tsx. */
const FOXY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 150">
<g stroke="#14213d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<path d="M78 136 C118 140 136 108 124 74 C120 60 108 54 100 60 C110 76 112 100 92 114 C86 118 80 120 74 120 Z" fill="#e8692c"/>
<path d="M100 60 C108 54 120 60 124 74 C126 82 124 88 120 92 C118 80 112 68 100 60 Z" fill="#fbf4e6"/>
<path d="M40 140 C30 112 36 84 58 74 C80 82 88 110 80 140 Z" fill="#e8692c"/>
<path d="M50 86 C56 100 56 120 60 138 C66 118 68 100 66 86 Q58 80 50 86 Z" fill="#fbf4e6" stroke-width="2.4"/>
<path d="M46 140 V132 Q50 128 55 132 V140 Z" fill="#14213d"/>
<path d="M63 140 V132 Q67 128 72 132 V140 Z" fill="#14213d"/>
<path d="M36 50 L38 20 L52 34 Q58 32 66 34 L80 20 L82 50 Q76 70 59 76 Q42 70 36 50 Z" fill="#e8692c"/>
<path d="M41 27 L49 35 L42 38 Z" fill="#14213d" stroke-width="1.5"/>
<path d="M77 27 L69 35 L76 38 Z" fill="#14213d" stroke-width="1.5"/>
<path d="M40 54 Q50 56 59 64 Q68 56 78 54 Q72 72 59 76 Q46 72 40 54 Z" fill="#fbf4e6" stroke-width="2.4"/>
<path d="M48 47 q3 -3 6 0" fill="none" stroke-width="2.6"/>
<path d="M64 47 q3 -3 6 0" fill="none" stroke-width="2.6"/>
<ellipse cx="59" cy="66" rx="3.4" ry="2.6" fill="#14213d" stroke-width="1"/>
<path d="M45 31 Q45 9 59 7 Q73 9 73 31 Z" fill="#14213d" stroke="#fbf4e6"/>
<path d="M46 25 Q59 21 72 25 L73 31 Q59 27 45 31 Z" fill="#e8692c" stroke-width="2"/>
<path d="M34 34 Q59 24 84 34 Q59 40 34 34 Z" fill="#14213d" stroke="#fbf4e6"/>
<path d="M37 108 L52 126" stroke-width="6"/>
<path d="M37 108 L52 126" stroke-width="2.4" stroke="#b8481a"/>
<circle cx="27" cy="96" r="15" fill="#fbeaae" fill-opacity="0.75" stroke-width="3.4"/>
<path d="M19 89 Q23 84 29 84" fill="none" stroke="#fbf4e6" stroke-width="2.6"/>
</g></svg>`;

export default async function OgImage() {
  const font = await readFile(join(process.cwd(), "app/_og/Manrope-Medium.ttf"));
  const logo = await readFile(join(process.cwd(), "public/brand/echelonfox-white.svg"));
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#14213D",
        color: "#FBF4E6",
        padding: "58px 70px",
        fontFamily: "Manrope",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 780 }}>
        <img src={`data:image/svg+xml;base64,${logo.toString("base64")}`} width={229} height={40} alt="EchelonFox" />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 62, lineHeight: 1.12, letterSpacing: -1.5 }}>
          <span>Stop losing the customers</span>
          <span style={{ color: "#F28A3C" }}>already on your website.</span>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#C9CFDD", lineHeight: 1.4 }}>
          AI that answers your site and missed calls, in English and Spanish. Free audit at echelonfox.com
        </div>
      </div>
      <div style={{ position: "absolute", right: 40, bottom: 0, display: "flex" }}>
        <img src={`data:image/svg+xml;base64,${Buffer.from(FOXY).toString("base64")}`} width={340} height={364} alt="" />
      </div>
    </div>,
    { ...size, fonts: [{ name: "Manrope", data: font, weight: 500, style: "normal" }] },
  );
}
