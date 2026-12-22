import type { CSSProperties } from "react";
import { LastUpdated, SiteFooter, SiteHeader, SkipLink } from "@/components/field";
import { Motion } from "@/components/motion";
import { action, caseStudies, formatDate, home, notes, site, type ActionKey, type CaseStudy, type Status } from "@/lib/content";

// The home page, Direction E2. Layout, spacing and colours follow
// design/e2-reference.html; every word comes from /content.

const label: CSSProperties = { margin: 0, fontSize: 11, letterSpacing: "0.08em", color: "#6B4A33" };
const sectionLabel: CSSProperties = { margin: 0, fontSize: 12, letterSpacing: "0.1em", color: "#6B4A33" };

/** Status colours in the indigo GSP block. */
const ON_INDIGO: Record<Status, string> = {
  Live: "#A9D8B8",
  Launching: "#D9A487",
  "In build": "#D9A487",
  "In delivery": "#C9CFDC",
  "Rolling out": "#C9CFDC",
  Specified: "#C9CFDC",
  Planned: "#C9CFDC",
};

/** Status colours on the case cards. */
const ON_CARD: Record<Status, string> = {
  Live: "#4F6347",
  "In delivery": "#4F6347",
  "Rolling out": "#4F6347",
  Launching: "#A4502F",
  "In build": "#A4502F",
  Specified: "#6B4A33",
  Planned: "#6B4A33",
};

const fmt = (n: number) => n.toLocaleString("en-GB");

function HeroAction({ name, index }: { name: ActionKey; index: number }) {
  const a = action(name);
  const extra = { download: a.download || undefined, rel: a.external ? "noopener" : undefined };
  if (index === 0)
    return (
      <a className="e2-btn btn-p" href={a.href} {...extra} style={{ background: "#1F2A44", color: "#F6F3EE", textDecoration: "none", padding: "15px 26px", fontWeight: 500, fontSize: 15 }}>
        {a.label}
      </a>
    );
  if (index === 1)
    return (
      <a className="e2-btn btn-s" href={a.href} {...extra} style={{ border: "1px solid #1F2A44", color: "#1F2A44", textDecoration: "none", padding: "14px 25px", fontWeight: 500, fontSize: 15 }}>
        {a.label}
      </a>
    );
  return (
    <a href={a.href} {...extra} style={{ alignSelf: "center", padding: "0 8px", fontWeight: 500, fontSize: 15 }}>
      {a.label}
    </a>
  );
}

export default function Home() {
  const { hero, evidence, lead, practice, about, contact } = home;
  const flagship = caseStudies.items.find((c) => c.featured);
  const cards = caseStudies.items.filter((c) => !c.featured);

  return (
    <>
      <SkipLink />
      <div className="e2-bar" aria-hidden="true" />
      <SiteHeader page="home" />

      <main id="main" className="e2">
        {/* Hero */}
        <section id="top" className="g e2-wrap" style={{ paddingTop: 48, paddingBottom: 56, rowGap: 32, alignItems: "start" }}>
          <div style={{ gridColumn: "1 / span 9", display: "flex", flexDirection: "column", gap: 22 }}>
            <p className="e2-mono" style={sectionLabel}>
              {hero.eyebrow}
            </p>
            <h1 className="e2-serif e2-h1" style={{ margin: 0, fontWeight: 300, lineHeight: 1.0, letterSpacing: "-0.02em", color: "#1F2A44" }}>
              {hero.headline} <em style={{ fontStyle: "italic", color: "#A4502F" }}>{hero.headlineEmphasis}</em>
            </h1>
            <p style={{ margin: 0, fontSize: 20, lineHeight: 1.55, maxWidth: 700, color: "#33363D" }}>{hero.intro}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 8 }}>
              {hero.actions.map((a, i) => (
                <HeroAction key={a} name={a} index={i} />
              ))}
            </div>
            <LastUpdated {...hero} />
          </div>
          <aside style={{ gridColumn: "10 / span 3", display: "flex", flexDirection: "column", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={hero.portrait.image} alt={hero.portrait.alt} style={{ width: "100%", aspectRatio: "5 / 4", objectPosition: "50% 22%", objectFit: "cover", display: "block" }} />
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", fontSize: 14, lineHeight: 1.45 }}>
              {hero.facts.map((f, i) => (
                <div
                  key={f.label}
                  style={{
                    padding: "8px 0",
                    borderTop: `1px solid ${i === 0 ? "#1A1C20" : "#CFC9BE"}`,
                    borderBottom: i === hero.facts.length - 1 ? "1px solid #CFC9BE" : undefined,
                  }}
                >
                  <dt className="e2-mono" style={label}>
                    {f.label}
                  </dt>
                  <dd style={{ margin: "2px 0 0" }}>{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        {/* Evidence band */}
        <section aria-label={evidence.label} style={{ background: "#EDE7DD", borderTop: "1px solid #1A1C20", borderBottom: "1px solid #1A1C20" }}>
          <div className="e2-wrap" style={{ paddingTop: 32, paddingBottom: 32, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap" }}>
              <div>
                <p className="e2-serif e2-year" style={{ margin: 0, fontWeight: 300, lineHeight: 1, color: "#1F2A44" }}>
                  {evidence.from.year}
                </p>
                <p style={{ margin: "10px 0 0", fontSize: 15, color: "#4A4E57" }}>{evidence.from.line}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p className="e2-serif e2-year" style={{ margin: 0, fontWeight: 300, lineHeight: 1, color: "#1F2A44" }}>
                  {evidence.to.year}
                </p>
                <p style={{ margin: "10px 0 0", fontSize: 15, color: "#4A4E57" }}>{evidence.to.line}</p>
              </div>
            </div>
            <div data-io style={{ display: "flex", alignItems: "center" }}>
              <div aria-hidden="true" style={{ width: 1, height: 28, background: "#1A1C20" }} />
              <div aria-hidden="true" className="ln-l" style={{ flex: 1, height: 1, background: "#1A1C20" }} />
              <span className="ln-box e2-mono" style={{ padding: "6px 14px", border: "1px solid #A4502F", color: "#A4502F", fontSize: 13, letterSpacing: "0.08em" }}>
                {evidence.box}
              </span>
              <div aria-hidden="true" className="ln-r" style={{ flex: 1, height: 1, background: "#1A1C20" }} />
              <div aria-hidden="true" style={{ width: 1, height: 28, background: "#1A1C20" }} />
            </div>
            <LastUpdated {...evidence} />
          </div>
        </section>

        {/* What I lead */}
        <section id="lead" className="e2-wrap" style={{ paddingTop: 64 }}>
          <div className="g" style={{ rowGap: 16, marginBottom: 32, alignItems: "end" }}>
            <h2 className="e2-serif e2-h2" style={{ gridColumn: "1 / span 5", margin: 0, fontWeight: 300, lineHeight: 1.05, color: "#1F2A44" }}>
              {lead.heading}
            </h2>
            <p className="e2-right" style={{ gridColumn: "6 / span 7", margin: 0, fontSize: 17, color: "#4A4E57", textAlign: "right" }}>
              {lead.intro}
            </p>
          </div>
          <div className="g" data-io style={{ rowGap: 36 }}>
            {lead.functions.map((f) => (
              <article key={f.ref} className="tile rv" style={{ gridColumn: "span 4", borderTop: "1px solid #1A1C20", paddingTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                <p className="e2-mono" style={label}>
                  {`${f.ref} · ${f.title}`}
                </p>
                <p className="e2-serif e2-big" style={{ margin: "8px 0 0", fontWeight: 300, lineHeight: 1, color: "#1F2A44" }}>
                  {f.figurePrefix}
                  <span data-count={f.figureCount}>{fmt(f.figureCount)}</span>
                  {f.figureSuffix}
                  {f.figureUnit ? (
                    <>
                      {" "}
                      <span style={{ fontSize: 22 }}>{f.figureUnit}</span>
                    </>
                  ) : null}
                </p>
                <p style={{ margin: 0, fontSize: 15, color: "#33363D" }}>{f.line}</p>
                {f.detail ? <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "#6A6E77" }}>{f.detail}</p> : null}
              </article>
            ))}
          </div>
          <LastUpdated {...lead} />
        </section>

        {/* GSP-01 and the case cards */}
        <section id="gsp" className="e2-wrap" style={{ paddingTop: 40, paddingBottom: 56 }}>
          {flagship ? <Flagship c={flagship} /> : null}
          <div className="g" data-io style={{ rowGap: 24, marginTop: 24 }}>
            {cards.map((c) => (
              <CaseCard key={c.ref} c={c} />
            ))}
          </div>
          <LastUpdated {...caseStudies} />
        </section>

        {/* Practice */}
        <section id="practice" style={{ background: "#4F6347", color: "#F6F3EE" }}>
          <div className="e2-wrap" style={{ paddingTop: 56, paddingBottom: 64, display: "flex", flexDirection: "column", gap: 32 }}>
            <div className="g" style={{ rowGap: 16, alignItems: "end" }}>
              <h2 className="e2-serif e2-h2" style={{ gridColumn: "1 / span 5", margin: 0, fontWeight: 300, lineHeight: 1.05, color: "#F6F3EE" }}>
                {practice.heading}
              </h2>
              <p className="e2-right" style={{ gridColumn: "6 / span 7", margin: 0, fontSize: 17, color: "#DCE3D4", textAlign: "right" }}>
                {practice.intro}
              </p>
            </div>
            <ol className="g" data-io style={{ margin: 0, padding: 0, listStyle: "none", rowGap: 32 }}>
              {practice.rows.map((r, i) => (
                <li key={r.title} className="rv" style={{ gridColumn: "span 4", display: "flex", flexDirection: "column", gap: 8, paddingTop: 18, borderTop: "1px solid rgba(246,243,238,0.45)" }}>
                  <span className="e2-serif" aria-hidden="true" style={{ fontWeight: 300, fontSize: 36, lineHeight: 1, color: "#EBC3A3" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="e2-serif" style={{ margin: "4px 0 0", fontWeight: 400, fontSize: 24, lineHeight: 1.2, color: "#F6F3EE" }}>
                    {r.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, color: "#E1E7DA" }}>{r.description}</p>
                </li>
              ))}
            </ol>
            <LastUpdated {...practice} />
          </div>
        </section>

        {/* About */}
        <section id="about" style={{ background: "#EDE7DD", borderTop: "1px solid #1A1C20", borderBottom: "1px solid #1A1C20" }}>
          <div className="g e2-wrap" style={{ paddingTop: 56, paddingBottom: 56, rowGap: 32, alignItems: "center" }}>
            <div style={{ gridColumn: "1 / span 7", display: "flex", flexDirection: "column", gap: 24 }}>
              <h2 className="e2-mono" style={{ ...sectionLabel, fontWeight: 400 }}>
                {about.label}
              </h2>
              <blockquote className="e2-serif e2-quote" style={{ margin: 0, fontStyle: "italic", fontWeight: 300, lineHeight: 1.25, color: "#1F2A44" }}>
                {about.quote}
              </blockquote>
              <p style={{ margin: 0, color: "#33363D", maxWidth: 620 }}>{about.bio}</p>
              <LastUpdated {...about} />
            </div>
            <dl style={{ gridColumn: "8 / span 5", margin: 0, display: "flex", flexDirection: "column", fontSize: 15 }}>
              {about.career.map((c, i) => (
                <div key={c.place} style={{ padding: "12px 0", borderTop: `1px solid ${i === 0 ? "#1A1C20" : "#CFC9BE"}`, display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <dt>{c.place}</dt>
                  <dd className="e2-mono" style={{ margin: 0, fontSize: 12, color: "#6B4A33" }}>
                    {c.years}
                  </dd>
                </div>
              ))}
              <div style={{ padding: "12px 0", borderTop: "1px solid #1A1C20", borderBottom: "1px solid #1A1C20" }}>
                <dt className="e2-mono" style={label}>
                  {about.credentialsLabel}
                </dt>
                <dd style={{ margin: "4px 0 0" }}>{about.credentials}</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Contact and notes */}
        <section id="contact" className="g e2-wrap" style={{ paddingTop: 56, paddingBottom: 48, rowGap: 40 }}>
          <div style={{ gridColumn: "1 / span 6", display: "flex", flexDirection: "column", gap: 24 }}>
            <h2 className="e2-serif e2-h2" style={{ margin: 0, fontWeight: 300, lineHeight: 1.05, color: "#1F2A44" }}>
              {contact.heading}
            </h2>
            <nav aria-label="Contact routes" style={{ display: "flex", flexDirection: "column", fontSize: 18 }}>
              {contact.routes.map((r, i) => {
                const a = action(r.action);
                const last = i === contact.routes.length - 1;
                return (
                  <a
                    key={r.title}
                    className="route"
                    href={a.href}
                    download={a.download || undefined}
                    rel={a.external ? "noopener" : undefined}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 16,
                      padding: "14px 0",
                      borderTop: `1px solid ${i === 0 ? "#1A1C20" : "#CFC9BE"}`,
                      borderBottom: last ? "1px solid #1A1C20" : undefined,
                      textDecoration: "none",
                    }}
                  >
                    <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <span>{r.title}</span>
                      <span style={{ fontSize: 14, color: "#6A6E77" }}>{r.subline}</span>
                    </span>
                    <span className="e2-mono" style={{ flexShrink: 0, fontSize: 13, color: "#A4502F" }}>
                      {a.label}{" "}
                      <span className="arw" aria-hidden="true">
                        →
                      </span>
                    </span>
                  </a>
                );
              })}
            </nav>
            <p style={{ margin: 0, fontSize: 14, color: "#4A4E57" }}>{contact.footnote}</p>
            <LastUpdated {...contact} />
          </div>
          <div id="notes" style={{ gridColumn: "7 / span 6", display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 className="e2-mono" style={{ ...sectionLabel, fontWeight: 400 }}>
              {notes.label}
            </h2>
            <p style={{ margin: 0, color: "#4A4E57" }}>{notes.intro}</p>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column" }}>
              {notes.posts.map((n, i) => {
                const title = { fontSize: 22, textDecoration: "none", color: "#1F2A44" };
                return (
                  <li key={n.title} className="note" style={{ padding: "16px 0", borderTop: "1px solid #CFC9BE", borderBottom: i === notes.posts.length - 1 ? "1px solid #CFC9BE" : undefined }}>
                    {n.url ? (
                      <a href={n.url} className="e2-serif" style={title}>
                        {n.title}
                      </a>
                    ) : (
                      <span className="e2-serif" style={title}>
                        {n.title}
                      </span>
                    )}
                    <p className="e2-mono" style={{ margin: "4px 0 0", fontSize: 11, color: "#6B4A33" }}>
                      {formatDate(n.date)}
                    </p>
                  </li>
                );
              })}
            </ul>
            <LastUpdated {...notes} />
          </div>
        </section>
      </main>

      <SiteFooter />
      <Motion />
    </>
  );
}

/** GSP-01: the indigo block with the schedule of modules. */
function Flagship({ c }: { c: CaseStudy }) {
  return (
    <div className="g e2-flagship" style={{ rowGap: 32, background: "#1F2A44", color: "#F6F3EE", padding: "44px 48px", alignItems: "center" }}>
      <div style={{ gridColumn: "1 / span 5", display: "flex", flexDirection: "column", gap: 20 }}>
        <p className="e2-mono" style={{ ...sectionLabel, color: "#D9A487" }}>
          {c.label ? `${c.ref} · ${c.label}` : c.ref}
        </p>
        <h2 className="e2-serif e2-flag" style={{ margin: 0, fontWeight: 300, lineHeight: 1.1 }}>
          {c.title}
        </h2>
        <p style={{ margin: 0, color: "#C9CFDC" }}>{c.summary}</p>
        {c.link ? (
          <a href={c.link} style={{ alignSelf: "flex-start", color: "#F6F3EE", textDecorationColor: "#D9A487", fontWeight: 500 }}>
            {site.actions.readCase}
          </a>
        ) : null}
      </div>
      {c.schedule.length ? (
        <div style={{ gridColumn: "7 / span 6" }}>
          <p className="e2-mono" style={{ margin: "0 0 12px", fontSize: 11, letterSpacing: "0.1em", color: "#D9A487" }}>
            {c.scheduleLabel}
          </p>
          <div data-io style={{ display: "flex", flexDirection: "column", fontSize: 15 }}>
            {c.schedule.map((m, i) => (
              <p
                key={m.module}
                className="mod"
                style={{ margin: 0, display: "flex", justifyContent: "space-between", gap: 12, padding: "11px 0", borderTop: "1px solid #4A5675", borderBottom: i === c.schedule.length - 1 ? "1px solid #4A5675" : undefined }}
              >
                <span>{m.module}</span>
                <span className="st e2-mono" style={{ fontSize: 11, letterSpacing: "0.08em", color: ON_INDIGO[m.status] ?? "#C9CFDC" }}>
                  {m.status}
                </span>
              </p>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** OPS-02 and AI-03: the case cards under the GSP block. */
function CaseCard({ c }: { c: CaseStudy }) {
  return (
    <article className="card rv e2-card" style={{ gridColumn: "span 6", border: "1px solid #1A1C20", padding: "28px 32px", display: "flex", flexDirection: "column", gap: 12 }}>
      <p className="e2-mono" style={{ ...label, display: "flex", justifyContent: "space-between" }}>
        <span>{c.ref}</span>
        {c.stamp ? <span style={{ color: ON_CARD[c.stamp] ?? "#4F6347" }}>{c.stamp}</span> : null}
      </p>
      <h3 className="e2-serif" style={{ margin: 0, fontWeight: 400, fontSize: 28, lineHeight: 1.15, color: "#1F2A44" }}>
        {c.title}
      </h3>
      <p style={{ margin: 0, fontSize: 15, color: "#33363D" }}>{c.summary}</p>
      {c.outcome ? <p style={{ margin: 0, paddingTop: 12, borderTop: "1px solid #CFC9BE", fontSize: 15, color: "#1A1C20" }}>{c.outcome}</p> : null}
      {c.link ? (
        <a href={c.link} style={{ alignSelf: "flex-start", fontWeight: 500, fontSize: 15 }}>
          {site.actions.readCase}
        </a>
      ) : null}
    </article>
  );
}
