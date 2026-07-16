import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "TuneForge — describe it once, walk away with a song";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Same derivation as the live player, so the card and the page agree.
const BARS = Array.from({ length: 48 }, (_, i) => {
  const t = i / 47;
  const envelope = 0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, t * 1.15));
  const detail = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.6));
  return Math.max(0.14, Math.min(1, envelope * detail));
});

export default async function OpengraphImage() {
  const bricolage = await readFile(
    join(process.cwd(), "assets/fonts/bricolage-extrabold.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          padding: "64px",
          fontFamily: "Bricolage",
        }}
      >
        {/* Brand glow, echoing the hero */}
        <div
          style={{
            position: "absolute",
            top: -260,
            left: 40,
            width: 760,
            height: 640,
            backgroundImage:
              "radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(139,92,246,0) 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -60,
            width: 700,
            height: 600,
            backgroundImage:
              "radial-gradient(circle, rgba(236,72,153,0.45) 0%, rgba(236,72,153,0) 65%)",
          }}
        />

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <path
              d="M6.5 3.5v6a4.5 4.5 0 0 0 9 0v-6"
              stroke="#8B5CF6"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M11 14v7"
              stroke="#8B5CF6"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M19 2.6l.78 1.62L21.4 5l-1.62.78L19 7.4l-.78-1.62L16.6 5l1.62-.78z"
              fill="#EC4899"
            />
          </svg>
          <div style={{ fontSize: 34, color: "#FAFAFA" }}>TuneForge</div>
        </div>

        {/* Headline — two explicit rows, since Satori lays children out as flex */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              color: "#FAFAFA",
              letterSpacing: "-0.04em",
            }}
          >
            Describe it once.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              color: "#FAFAFA",
              letterSpacing: "-0.04em",
            }}
          >
            <span>Walk away with a&nbsp;</span>
            <span
              style={{
                backgroundImage: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              song
            </span>
            <span>.</span>
          </div>
        </div>

        {/* Waveform */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, height: 76 }}>
          {BARS.map((h, i) => (
            <div
              key={i}
              style={{
                width: 14,
                height: Math.round(h * 76),
                borderRadius: 7,
                backgroundImage:
                  i < 18
                    ? "linear-gradient(180deg, #8B5CF6, #EC4899)"
                    : "linear-gradient(180deg, #3F3F46, #3F3F46)",
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: bricolage, weight: 800, style: "normal" },
      ],
    }
  );
}
