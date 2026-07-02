import { ImageResponse } from "next/og";
import { wedding } from "@/config/wedding";

export const alt = `${wedding.groomName} & ${wedding.brideName} — Wedding Invitation`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The share/link-preview card (WhatsApp, iMessage, social). Dark emerald with the
 * gold monogram, names, date, and venue — on the locked palette (no pink). Serif
 * is fetched at generation time; falls back to a default serif if unavailable.
 */
async function loadCormorant(): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(
      "https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5/files/cormorant-garamond-latin-600-normal.woff",
    );
    if (res.ok) return await res.arrayBuffer();
  } catch {
    // fall back to the built-in serif if the font can't be fetched
  }
  return null;
}

export default async function Image() {
  const font = await loadCormorant();

  return new ImageResponse(
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #15452f 0%, #0d2c1e 100%)",
        color: "#ece1c8",
        fontFamily: font ? "Cormorant" : "serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 38,
          left: 38,
          right: 38,
          bottom: 38,
          border: "2px solid rgba(194,163,91,0.55)",
          borderRadius: 10,
          display: "flex",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 108,
          height: 108,
          borderRadius: 999,
          border: "2px solid #c2a35b",
          color: "#c2a35b",
          fontSize: 50,
          marginBottom: 26,
        }}
      >
        A · S
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 24,
          letterSpacing: 8,
          color: "#b9a87f",
        }}
      >
        TOGETHER WITH OUR FAMILIES
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 92,
          color: "#ecd9a2",
          marginTop: 14,
        }}
      >
        {wedding.groomName}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 44,
          color: "#c2a35b",
          marginTop: 2,
        }}
      >
        {"&"}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 92,
          color: "#ecd9a2",
          marginTop: 2,
        }}
      >
        {wedding.brideName}
      </div>

      <div
        style={{
          display: "flex",
          width: 90,
          height: 2,
          background: "rgba(194,163,91,0.6)",
          marginTop: 28,
          marginBottom: 22,
        }}
      />

      <div style={{ display: "flex", fontSize: 36, color: "#ece1c8" }}>
        {wedding.weddingDate}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 26,
          letterSpacing: 3,
          color: "#b9a87f",
          marginTop: 8,
        }}
      >
        {wedding.venueName.toUpperCase()}
      </div>
    </div>,
    {
      ...size,
      fonts: font
        ? [
            {
              name: "Cormorant",
              data: font,
              weight: 600 as const,
              style: "normal" as const,
            },
          ]
        : undefined,
    },
  );
}
