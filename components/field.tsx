import type { ReactNode } from "react";
import Link from "next/link";
import { action, formatDate, photo, site, type ActionKey, type Part, type Status } from "@/lib/content";

/** A page section: a mono label in the left margin, content to the right. */
export function Section({ id, num, label, children, labelledBy }: { id?: string; num: string; label: string; children: ReactNode; labelledBy?: string }) {
  return (
    <section id={id} className="section wrap" aria-labelledby={labelledBy}>
      <div className="label">
        <span className="num">{num}</span>
        {label}
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}

/** A button or link from the shared action list in site.json. */
export function ActionLink({ name, primary = false }: { name: ActionKey; primary?: boolean }) {
  const a = action(name);
  const cls = `btn${primary ? " primary" : ""}`;
  if (a.href.startsWith("/") && !a.download) {
    return (
      <Link href={a.href} className={cls}>
        {a.label}
      </Link>
    );
  }
  return (
    <a href={a.href} className={cls} download={a.download || undefined} rel={a.external ? "noopener" : undefined}>
      {a.label}
    </a>
  );
}

export function Actions({ names }: { names: ActionKey[] }) {
  return (
    <div className="actions">
      {names.map((n, i) => (
        <ActionLink key={n} name={n} primary={i === 0} />
      ))}
    </div>
  );
}

/** Caption text for a photograph: "FIG. 01 · PLACE", or just the caption. */
function captionFor(figure: string | undefined, caption: string) {
  return figure ? `Fig. ${figure} · ${caption}` : caption;
}

/** A photograph from content/photos.json. `bleed` spans the full width of the page. */
export function Photo({ id, bleed = false, className, eager = false }: { id: string; bleed?: boolean; className?: string; eager?: boolean }) {
  const p = photo(id);
  return (
    <figure className={`${bleed ? "bleed" : "photo"}${className ? ` ${className}` : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.image} alt={p.alt} loading={eager ? "eager" : "lazy"} decoding="async" />
      <figcaption className={`mono${bleed ? " wrap" : ""}`}>{captionFor(p.figure, p.caption)}</figcaption>
    </figure>
  );
}

/** Screenshot with a caption line and an optional note on the right. */
export function Shot({ image, alt, caption, note }: { image: string; alt: string; caption: string; note?: string }) {
  return (
    <figure className="shot">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={alt} loading="lazy" decoding="async" />
      <figcaption className="mono">
        <span>{caption}</span>
        {note ? <span>{note}</span> : null}
      </figcaption>
    </figure>
  );
}

const STATUS_TONE: Record<Status, string> = {
  Live: "live",
  Launching: "accent",
  "Rolling out": "ink",
  "In delivery": "accent",
  "In build": "accent",
  Specified: "quiet",
  Planned: "quiet",
};

export function StatusStamp({ status, children }: { status: Status; children?: ReactNode }) {
  return <span className={`stamp ${STATUS_TONE[status] ?? "ink"}`}>{children ?? status}</span>;
}

export function Parts({ parts }: { parts: Part[] }) {
  return (
    <span className="stamps">
      {parts.map((p) => (
        <span key={p} className={`stamp ${p === "Led" || p === "Hired" ? "accent" : "ink"}`}>
          {p}
        </span>
      ))}
    </span>
  );
}

/** Optional "last updated" line for a section. Renders nothing unless switched on in the content. */
export function LastUpdated({ lastUpdated, showLastUpdated }: { lastUpdated?: string; showLastUpdated?: boolean }) {
  if (!showLastUpdated || !lastUpdated) return null;
  return <p className="mono updated">{`Last updated ${formatDate(lastUpdated)}`}</p>;
}

export function SkipLink() {
  return (
    <a href="#main" className="skip">
      {site.actions.skipToContent}
    </a>
  );
}

export function Colophon() {
  return (
    <footer className="colophon wrap">
      <p>{site.colophon}</p>
      <p className="mono">{`© ${site.copyrightYear} ${site.name} · ${site.domain}`}</p>
    </footer>
  );
}
