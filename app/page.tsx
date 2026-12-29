import { SpreadsheetsToSystem } from "@/components/drawings";
import { LastUpdated } from "@/components/field";
import { BigFigure, label, PageFrame, sectionLabel } from "@/components/page";
import { action, home, type ActionKey } from "@/lib/content";

// The home page, Direction E2. Layout, spacing and colours follow
// design/e2-reference.html; every word comes from /content.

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
    <a href={a.href} {...extra} style={{ alignSelf: "center", padding: 0, fontWeight: 500, fontSize: 15 }}>
      {a.label}
    </a>
  );
}

export default function Home() {
  const { hero, evidence, drawing, doorways } = home;

  return (
    <PageFrame page="home">
      {/* Hero */}
      <section id="top" className="g e2-wrap" style={{ paddingTop: 48, paddingBottom: 56, rowGap: 32, alignItems: "start" }}>
        <div className="e2-hero-text" style={{ gridColumn: "1 / span 9", display: "flex", flexDirection: "column", gap: 22 }}>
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
        <aside className="e2-hero-aside" style={{ gridColumn: "10 / span 3", display: "flex", flexDirection: "column", gap: 14 }}>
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

      <SpreadsheetsToSystem copy={drawing} />

      {/* Doorways to the other pages */}
      <section aria-label={doorways.label} className="e2-wrap" style={{ paddingTop: 24, paddingBottom: 64 }}>
        <div className="g" data-io style={{ rowGap: 24 }}>
          {doorways.cards.map((c) => (
            <a key={c.link} href={c.link} className="card route rv e2-card" style={{ gridColumn: "span 4", border: "1px solid #1A1C20", padding: "28px 32px", display: "flex", flexDirection: "column", gap: 12, textDecoration: "none" }}>
              <h2 className="e2-serif" style={{ margin: 0, display: "flex", justifyContent: "space-between", gap: 12, fontWeight: 400, fontSize: 28, lineHeight: 1.15 }}>
                {c.title}
                <span className="arw" aria-hidden="true" style={{ color: "#A4502F" }}>
                  →
                </span>
              </h2>
              <BigFigure of={c} />
              <p style={{ margin: 0, fontSize: 15, color: "#33363D" }}>{c.line}</p>
            </a>
          ))}
        </div>
        <LastUpdated {...doorways} />
      </section>
    </PageFrame>
  );
}
