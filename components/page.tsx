import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { SiteFooter, SiteHeader, SkipLink, type PageKey } from "@/components/field";
import { Motion } from "@/components/motion";

// Shared parts of the Direction E2 pages: home, work, practice, about and contact.

export const label: CSSProperties = { margin: 0, fontSize: 11, letterSpacing: "0.08em", color: "#6B4A33" };
export const sectionLabel: CSSProperties = { margin: 0, fontSize: 12, letterSpacing: "0.1em", color: "#6B4A33" };

/** The frame around every E2 page: skip link, reading bar, header, footer and motion. */
export function PageFrame({ page, children }: { page: PageKey; children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <div className="e2-bar" aria-hidden="true" />
      <SiteHeader page={page} />
      <main id="main" className="e2">
        {children}
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}

/** The heading and intro at the top of a page. */
export function PageIntro({ heading, intro }: { heading: string; intro?: string }) {
  return (
    <header className="g e2-wrap" style={{ paddingTop: 48, paddingBottom: 40, rowGap: 22 }}>
      <h1 className="e2-serif e2-h2" style={{ gridColumn: "1 / span 9", margin: 0, fontWeight: 300, lineHeight: 1.05, color: "#1F2A44" }}>
        {heading}
      </h1>
      {intro ? <p style={{ gridColumn: "1 / span 8", margin: 0, fontSize: 20, lineHeight: 1.55, color: "#33363D" }}>{intro}</p> : null}
    </header>
  );
}

type Figure = { figurePrefix?: string; figureCount: number; figureSuffix?: string; figureUnit?: string };

/** The big serif figure. With count, the number counts up once when it appears. */
export function BigFigure({ of, count = false }: { of: Figure; count?: boolean }) {
  const { figurePrefix, figureCount, figureSuffix, figureUnit } = of;
  return (
    <p className="e2-serif e2-big" style={{ margin: "8px 0 0", fontWeight: 300, lineHeight: 1, color: "#1F2A44" }}>
      {figurePrefix}
      <span data-count={count ? figureCount : undefined}>{figureCount.toLocaleString("en-GB")}</span>
      {figureSuffix}
      {figureUnit ? (
        <>
          {" "}
          <span style={{ fontSize: 22 }}>{figureUnit}</span>
        </>
      ) : null}
    </p>
  );
}

/** Title and description for search engines and shared links. */
export function pageMetadata(seo: { title: string; description: string }, path: string): Metadata {
  const { title, description } = seo;
  return {
    title,
    description,
    openGraph: { title, description, type: "website", url: path, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
