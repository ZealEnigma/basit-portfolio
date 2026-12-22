import type { Metadata } from "next";
// Self-hosted fonts: Spectral for headlines, IBM Plex Sans for body text and
// IBM Plex Mono for labels, references, statuses, captions and dates.
import "@fontsource/spectral/400.css";
import "@fontsource/spectral/500.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { site } from "@/lib/content";

const TITLE = site.seo.title;
const DESCRIPTION = site.seo.description;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.basitazeez.com"),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "https://www.basitazeez.com",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
