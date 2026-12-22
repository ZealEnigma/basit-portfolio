import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ON_CARD, SiteFooter, SiteHeader, SkipLink } from "@/components/field";
import { action, caseSlug, caseStudies, site } from "@/lib/content";

// One template for every case study with a page of its own (OPS-02, AI-03).
// GSP-01 has its own longer page at /gsp. The address comes from the case
// study's link in content/case-studies.json, and every word from that file.

export const dynamicParams = false;

const pages = () => caseStudies.items.filter((c) => !c.featured && c.page && caseSlug(c));
const find = (slug: string) => pages().find((c) => caseSlug(c) === slug);

export function generateStaticParams() {
  return pages().map((c) => ({ slug: caseSlug(c)! }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = find(params.slug);
  if (!c) return {};
  return { title: `${c.ref} · ${c.title} | ${site.name}`, description: c.summary };
}

const label: CSSProperties = { margin: 0, fontSize: 12, letterSpacing: "0.1em", color: "#6B4A33", fontWeight: 400 };

/** A labelled row: the mono heading on the left, the copy on the right. */
function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="g" style={{ rowGap: 12, padding: "28px 0", borderTop: "1px solid #CFC9BE" }}>
      <h2 className="e2-mono" style={{ ...label, gridColumn: "1 / span 3" }}>
        {title}
      </h2>
      <div style={{ gridColumn: "4 / span 8", display: "flex", flexDirection: "column", gap: 14, fontSize: 17, color: "#33363D" }}>{children}</div>
    </section>
  );
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = find(params.slug);
  if (!c?.page) notFound();
  const p = c.page;
  const t = caseStudies.pageLabels;

  return (
    <>
      <SkipLink />
      <SiteHeader page="case" />
      <main id="main" className="e2">
        <div className="e2-wrap" style={{ paddingTop: 48, paddingBottom: 56 }}>
          <header className="g" style={{ rowGap: 22, paddingBottom: 40 }}>
            <p className="e2-mono" style={{ ...label, gridColumn: "1 / -1", display: "flex", gap: 16 }}>
              <span>{c.ref}</span>
              {c.stamp ? <span style={{ color: ON_CARD[c.stamp] }}>{c.stamp}</span> : null}
            </p>
            <h1 className="e2-serif e2-h2" style={{ gridColumn: "1 / span 9", margin: 0, fontWeight: 300, lineHeight: 1.05, color: "#1F2A44" }}>
              {c.title}
            </h1>
            <p style={{ gridColumn: "1 / span 8", margin: 0, fontSize: 20, lineHeight: 1.55, color: "#33363D" }}>{c.summary}</p>
          </header>

          <Row title={t.problem}>
            <p style={{ margin: 0 }}>{p.problem}</p>
          </Row>
          {p.approach.length ? (
            <Row title={t.approach}>
              {p.approach.map((a) => (
                <p key={a} style={{ margin: 0 }}>
                  {a}
                </p>
              ))}
            </Row>
          ) : null}
          {p.outcome.length ? (
            <Row title={p.outcomeLabel || t.outcome}>
              {p.outcome.length === 1 ? (
                <p style={{ margin: 0, color: "#1A1C20" }}>{p.outcome[0]}</p>
              ) : (
                <ul style={{ margin: 0, paddingLeft: 20, color: "#1A1C20" }}>
                  {p.outcome.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
              )}
            </Row>
          ) : null}
          {p.myPart ? (
            <Row title={t.myPart}>
              <p style={{ margin: 0 }}>{p.myPart}</p>
            </Row>
          ) : null}
          {c.stamp ? (
            <Row title={t.status}>
              <p className="e2-mono" style={{ margin: 0, fontSize: 13, letterSpacing: "0.08em", color: ON_CARD[c.stamp] }}>
                {c.stamp}
              </p>
            </Row>
          ) : null}

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, paddingTop: 32, borderTop: "1px solid #1A1C20" }}>
            {t.actions.map((name, i) => {
              const a = action(name);
              return (
                <a
                  key={name}
                  className={`e2-btn ${i === 0 ? "btn-p" : "btn-s"}`}
                  href={a.href}
                  download={a.download || undefined}
                  rel={a.external ? "noopener" : undefined}
                  style={
                    i === 0
                      ? { background: "#1F2A44", color: "#F6F3EE", textDecoration: "none", padding: "15px 26px", fontWeight: 500, fontSize: 15 }
                      : { border: "1px solid #1F2A44", color: "#1F2A44", textDecoration: "none", padding: "14px 25px", fontWeight: 500, fontSize: 15 }
                  }
                >
                  {a.label}
                </a>
              );
            })}
            <a href="/#gsp" style={{ padding: "0 8px", fontWeight: 500, fontSize: 15 }}>
              {t.back}
            </a>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
