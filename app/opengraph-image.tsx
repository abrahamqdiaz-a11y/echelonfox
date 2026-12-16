import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PRICE, SITE } from "@/lib/site";

export const alt = `EchelonFox — ${SITE.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const NAVY = "#14213d";
const FOX = "#e8692c";
const FOX_DEEP = "#b8481a";
const CREAM = "#fbf4e6";
const RULE = "#e3d5b8";
const INK_SOFT = "#46506a";

const font = (file: string) => readFile(join(process.cwd(), "app/_og", file));

/** The social share thumbnail: the fox, the name and the one-line pitch. */
export default async function OgImage() {
  const [display, hand, body, fox] = await Promise.all([
    font("BricolageGrotesque-ExtraBold.ttf"),
    font("Caveat-Bold.ttf"),
    font("Figtree-Medium.ttf"),
    readFile(join(process.cwd(), "app/icon.svg")),
  ]);
  const foxSrc = `data:image/svg+xml;base64,${fox.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: CREAM,
        color: NAVY,
        fontFamily: "Figtree",
        position: "relative",
      }}
    >
      {/* Big fox on a soft peach disc, bleeding off the right edge. */}
      <div
        style={{
          position: "absolute",
          right: -70,
          top: 70,
          width: 520,
          height: 520,
          borderRadius: 520,
          background: "#fcd9c4",
          display: "flex",
        }}
      />
      <img
        src={foxSrc}
        width={400}
        height={400}
        alt=""
        style={{ position: "absolute", right: 20, top: 120, transform: "rotate(-6deg)" }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 70px 50px",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src={foxSrc} width={56} height={56} alt="" />
          <span style={{ fontFamily: "Bricolage", fontSize: 38, letterSpacing: -1.5 }}>
            Echelon<span style={{ color: FOX_DEEP }}>Fox</span>
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
          <span style={{ fontFamily: "Caveat", fontSize: 40, color: FOX_DEEP, transform: "rotate(-2deg)", marginBottom: 6 }}>
            field notes from a fox
          </span>
          <span style={{ fontFamily: "Bricolage", fontSize: 74, lineHeight: 1.02, letterSpacing: -3 }}>
            Your whole marketing team,
          </span>
          <span style={{ fontFamily: "Bricolage", fontSize: 74, lineHeight: 1.08, letterSpacing: -3, color: FOX }}>
            for one flat fee.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `2px dashed ${RULE}`,
            paddingTop: 20,
            fontSize: 24,
            color: INK_SOFT,
            maxWidth: 700,
          }}
        >
          <span>
            {PRICE.from} {PRICE.label} {PRICE.period}
          </span>
          <span>echelonfox.com</span>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, weight: 800, style: "normal" },
        { name: "Caveat", data: hand, weight: 700, style: "normal" },
        { name: "Figtree", data: body, weight: 500, style: "normal" },
      ],
    },
  );
}
