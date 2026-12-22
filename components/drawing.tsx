import type { ReactNode } from "react";
import { formatDate } from "@/lib/content";

/** Architectural section marker: number over sheet code, then a plain title. */
export function SectionHead({
  n,
  title,
  red = false,
  stamp,
}: {
  n: number;
  code?: string;
  title: string;
  red?: boolean;
  stamp?: string;
}) {
  return (
    <div className="shead">
      <span className={`marker${red ? " red" : ""}`} aria-hidden="true">
        <span>{String(n).padStart(2, "0")}</span>
      </span>
      <h2>{title}</h2>
      <span className="rule" aria-hidden="true" />
      {stamp ? <span className="stamp red">{stamp}</span> : null}
    </div>
  );
}

/** Ruled figure with a caption line. `shot` renders the image in greyscale until hovered. */
export function Fig({
  src,
  alt,
  caption,
  note,
  heavy = false,
  shot = true,
}: {
  src: string;
  alt: string;
  caption: string;
  note?: string;
  heavy?: boolean;
  shot?: boolean;
}) {
  return (
    <figure className={`fig${heavy ? " heavy" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className={shot ? "shot" : undefined} tabIndex={shot ? 0 : undefined} />
      <figcaption className="caption">
        <span>{caption}</span>
        {note ? <span>{note}</span> : null}
      </figcaption>
    </figure>
  );
}

/** Measurement figure: big value, a dimension line, a mono label. */
export function Measure({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
      <span className="wide" style={{ fontWeight: 800, fontSize: "clamp(28px, 2.4vw, 38px)", lineHeight: 1, letterSpacing: "-0.02em" }}>
        {value}
      </span>
      <span className="dim" aria-hidden="true">
        <i />
      </span>
      <span className="mono" style={{ fontSize: 12, lineHeight: 1.5, textTransform: "uppercase" }}>
        {label}
      </span>
    </div>
  );
}

/** Optional "last updated" line for a section. Renders nothing unless switched on in the content. */
export function LastUpdated({ lastUpdated, showLastUpdated }: { lastUpdated?: string; showLastUpdated?: boolean }) {
  if (!showLastUpdated || !lastUpdated) return null;
  return (
    <p className="caption" style={{ margin: 0, color: "var(--muted)" }}>
      {`Last updated ${formatDate(lastUpdated)}`}
    </p>
  );
}

export function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="page">
      <div className="sheet">{children}</div>
    </div>
  );
}
