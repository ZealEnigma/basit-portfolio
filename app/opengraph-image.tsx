import { ImageResponse } from "next/og";
import site from "@/content/site.json";

// Edge runtime; see app/icon.tsx for why. Fetching the font from Google's
// CDN (rather than reading the local .ttf via new URL(..., import.meta.url))
// sidesteps the same local-file-URL resolution bug entirely.
export const runtime = "edge";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FONT_URL =
  "https://fonts.gstatic.com/s/spectral/v15/rnCs-xNNww_2s0amA9vKsV3G.ttf";

export default async function Image() {
  const fontData = await fetch(FONT_URL).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "#F6F3EE", border: "16px solid #1F2A44",
          padding: "0 96px",
        }}
      >
        <div
          style={{
            fontFamily: "Spectral",
            fontSize: 96,
            color: "#1F2A44",
            lineHeight: 1.05,
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            fontFamily: "Spectral",
            fontSize: 40,
            color: "#A4502F",
            marginTop: 28,
          }}
        >
          {site.role}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Spectral",
          data: fontData,
          style: "normal",
          weight: 500,
        },
      ],
    },
  );
}
