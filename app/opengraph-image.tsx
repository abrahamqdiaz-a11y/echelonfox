import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
export const alt =
  "EchelonFox — Marketing that gets done, by people who care how it turns out.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OgImage() {
  const font = await readFile(
    join(process.cwd(), "app/_og/Manrope-Regular.ttf"),
  );
  const logo = await readFile(
    join(process.cwd(), "public/brand/echelonfox-white.svg"),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#14213D",
        color: "#FFFFFF",
        padding: "58px 70px",
        fontFamily: "Manrope",
      }}
    >
      <div style={{ display: "flex", alignItems: "center" }}>
        <img
          src={`data:image/svg+xml;base64,${logo.toString("base64")}`}
          width={229}
          height={40}
          alt="EchelonFox"
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 64,
          lineHeight: 1.2,
          letterSpacing: -1.5,
        }}
      >
        <span>Your whole marketing team,</span>
        <span style={{ color: "#F28A3C" }}>for one flat fee.</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #45505A",
          paddingTop: 22,
          fontSize: 16,
          color: "#BEC5CA",
        }}
      >
        <span>Field notes from a fox · 12 services · from $3,200 a month</span>
        <span>echelonfox.com</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Manrope", data: font, weight: 400, style: "normal" }],
    },
  );
}
