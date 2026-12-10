import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Vellon — intelligent software for how the world works. Makers of Vellon Dispatch.";

/* Pull Inter Bold so the share card matches the site. Wrapped so a
   font-fetch hiccup degrades to the system sans instead of failing the
   build. */
async function displayFont(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Inter:wght@700&display=swap",
      // A plain UA gets a TTF rather than woff2, which ImageResponse can parse.
      { headers: { "User-Agent": "Mozilla/5.0" } }
    ).then((r) => r.text());

    const url = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return null;

    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const display = await displayFont();
  const face = display ? "Inter" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#FFFFFF",
          color: "#0B0B0C",
          fontFamily: face,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 40, letterSpacing: "-0.03em" }}>Vellon</span>
          <span style={{ fontSize: 22, color: "#6B6B70", display: "flex" }}>vellon.ca</span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 80,
            lineHeight: 1.02,
            letterSpacing: "-0.035em",
            maxWidth: 1000,
          }}
        >
          Intelligent software for how the world works.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#F4F4F2",
            borderRadius: 28,
            padding: "26px 32px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: 30, letterSpacing: "-0.02em" }}>Vellon Dispatch</span>
            <span style={{ fontSize: 22, color: "#55555B" }}>Taxi dispatch software for fleets</span>
          </div>
          <span
            style={{
              display: "flex",
              background: "#2450E6",
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "14px 26px",
              fontSize: 22,
            }}
          >
            dispatch.vellon.ca
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: display ? [{ name: "Inter", data: display, style: "normal", weight: 700 }] : [],
    }
  );
}
