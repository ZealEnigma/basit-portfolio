import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Spectral } from "next/font/google";
// Vercel Analytics is cookieless: no tracking cookies, no consent banner needed.
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/lib/content";

// Fonts are downloaded at build time and served from this site, not Google.
// Spectral for headlines, IBM Plex Sans for body text and IBM Plex Mono for
// labels, references, statuses and dates.
const spectral = Spectral({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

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
    <html lang="en-GB" className={`${spectral.variable} ${plexSans.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
