import type { ReactNode } from "react";
import Link from "next/link";
import { action, formatDate, notes, site, type ActionKey, type Part, type Status } from "@/lib/content";

/** Status colours on paper: the case cards on /work and the case study pages. */
export const ON_CARD: Record<Status, string> = {
  Live: "#4F6347",
  "In delivery": "#4F6347",
  "Rolling out": "#4F6347",
  Launching: "#A4502F",
  "In build": "#A4502F",
  Specified: "#6B4A33",
  Planned: "#6B4A33",
};

/** A page section: a small mono label above the content. */
export function Section({ id, num, label, children, labelledBy }: { id?: string; num: string; label: string; children: ReactNode; labelledBy?: string }) {
  return (
    <section id={id} className="section wrap" aria-labelledby={labelledBy}>
      <p className="label">
        <span className="num">{num}</span>
        {label}
      </p>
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

/** A captioned photograph, such as the portrait. */
export function Photo({ image, alt, caption, className }: { image: string; alt: string; caption: string; className?: string }) {
  return (
    <figure className={`photo${className ? ` ${className}` : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={alt} decoding="async" />
      <figcaption className="mono">{caption}</figcaption>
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

export type PageKey = "home" | "work" | "practice" | "about" | "contact" | "gsp" | "case";

/**
 * Site header from design/e2-reference.html, on every page. The current page is
 * underlined; /gsp and the case study pages belong to Work.
 */
export function SiteHeader({ page }: { page: PageKey }) {
  const home = page === "home";
  const links: { key: PageKey; href: string; label: string; accent?: boolean }[] = [
    { key: "work", href: "/work", label: site.nav.work },
    { key: "practice", href: "/practice", label: site.nav.practice },
    { key: "about", href: "/about", label: site.nav.about },
    { key: "contact", href: "/contact", label: site.nav.contact, accent: true },
  ];
  const current = (key: PageKey) => (key === page ? "page" : key === "work" && (page === "gsp" || page === "case") ? "true" : undefined);
  return (
    <header className="e2-header">
      <div className="e2-wrap" style={{ paddingTop: 22 }}>
        <nav aria-label="Site" style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 16, paddingBottom: 16, borderBottom: "1px solid #1A1C20" }}>
          <a href={home ? "#top" : "/"} className="e2-serif" style={{ textDecoration: "none", color: "#1F2A44", fontSize: 22, fontWeight: 500 }}>
            {site.name}
          </a>
          <div className="e2-mono" style={{ display: "flex", flexWrap: "wrap", gap: 28, fontSize: 12, letterSpacing: "0.08em" }}>
            {links.map((l) => (
              <a key={l.label} href={l.href} aria-current={current(l.key)} style={{ textDecoration: current(l.key) ? "underline" : "none", color: l.accent ? "#A4502F" : undefined }}>
                {l.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

export function SkipLink() {
  return (
    <a href="#main" className="skip">
      {site.actions.skipToContent}
    </a>
  );
}

/** Site footer from design/e2-reference.html, on every page. */
export function SiteFooter() {
  const link = { color: "#6B4A33" };
  return (
    <footer className="e2 e2-wrap" style={{ paddingBottom: 40, background: "transparent" }}>
      <div className="e2-mono" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, paddingTop: 20, borderTop: "1px solid #1A1C20", fontSize: 11, letterSpacing: "0.06em", color: "#6B4A33" }}>
        <span style={{ fontSize: 12, letterSpacing: "0.02em" }}>{site.footer.line}</span>
        <span style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          <a href={site.contact.linkedinUrl} rel="noopener" style={link}>
            {site.footer.linkedin}
          </a>
          <a href={notes.profileUrl} rel="noopener" style={link}>
            {site.footer.substack}
          </a>
          <span>{`© ${site.copyrightYear} ${site.name}`}</span>
        </span>
      </div>
    </footer>
  );
}
