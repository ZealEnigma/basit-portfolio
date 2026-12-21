import type { Metadata } from "next";
import Link from "next/link";
import { Fig, LastUpdated, Measure, SectionHead, Sheet } from "@/components/drawing";
import { caseStudy, gspModules, site, metrics, moduleById, type Part, type Status } from "@/lib/content";

export const metadata: Metadata = {
  title: caseStudy.seo.title,
  description: caseStudy.seo.description,
};

/** Status stamp colours. Statuses come from the fixed list in lib/content.ts. */
const STATUS_COLOUR: Record<Status, string> = {
  Live: "var(--ink)",
  "Rolling out": "var(--ink)",
  "Launching soon": "var(--red-text)",
  "In delivery": "var(--red-text)",
  "In build": "var(--red-text)",
  Specified: "var(--muted)",
  Planned: "var(--muted)",
};

function Parts({ parts }: { parts: Part[] }) {
  return (
    <span style={{ display: "inline-flex", flexWrap: "wrap", gap: 6 }}>
      {parts.map((p) => (
        <span key={p} className="stamp" style={{ transform: "none", color: p === "Led" || p === "Hired" ? "var(--red-text)" : "var(--ink)" }}>
          {p.toUpperCase()}
        </span>
      ))}
    </span>
  );
}

function DetailIntro({ title, body }: { title: string; body: string }) {
  return (
    <div className="split" style={{ gap: 32 }}>
      <h3 className="wide" style={{ margin: 0, fontStretch: "112%", fontWeight: 700, fontSize: "clamp(26px, 2.8vw, 36px)", lineHeight: 1.15 }}>
        {title}
      </h3>
      <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65 }}>{body}</p>
    </div>
  );
}

const col = { display: "flex", flexDirection: "column" as const };

type FigureData = { image: string; alt: string; caption: string; note?: string };

function FigureView({ figure, heavy }: { figure: FigureData; heavy?: boolean }) {
  return <Fig heavy={heavy} src={figure.image} alt={figure.alt} caption={figure.caption} note={figure.note || undefined} />;
}

/** Body of the student portal and email automation sections: parts, intro and three figures. */
function DetailSection({
  section,
}: {
  section: { myPart: Part[]; headline: string; intro: string; mainFigure: FigureData; figures: FigureData[]; lastUpdated?: string; showLastUpdated?: boolean };
}) {
  return (
    <>
      <Parts parts={section.myPart} />
      <DetailIntro title={section.headline} body={section.intro} />
      <FigureView heavy figure={section.mainFigure} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 24 }}>
        {section.figures.map((f) => (
          <FigureView key={f.image} figure={f} />
        ))}
      </div>
      <LastUpdated {...section} />
    </>
  );
}

export default function GspPage() {
  return (
    <Sheet>
      <header className="topline tag" style={{ alignItems: "center" }}>
        <Link href="/" className="btn" style={{ minHeight: 44, padding: "0 14px", fontSize: 12 }}>
          <span aria-hidden="true">←</span> Home
        </Link>
        <span>{caseStudy.period}</span>
      </header>

      {/* Hero */}
      <section style={{ ...col, gap: 30 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={caseStudy.logo} alt={caseStudy.logoAlt} style={{ width: "min(360px, 80%)", height: "auto", display: "block" }} />
        <h1 className="wide" style={{ margin: 0, fontWeight: 800, fontSize: "clamp(40px, 6.4vw, 96px)", lineHeight: 0.92, letterSpacing: "-0.025em", textTransform: "uppercase", maxWidth: 1150 }}>
          {caseStudy.hero.headline} <span className="redline">{caseStudy.hero.headlineEmphasis}</span>
        </h1>
        <p style={{ margin: 0, fontSize: "clamp(18px, 1.8vw, 22px)", lineHeight: 1.55, maxWidth: 820 }}>
          {caseStudy.hero.intro}
        </p>
        <div className="ruled cols-190">
          {metrics.gsp.items.map((s) => (
            <Measure key={s.label} value={s.value} label={s.label} />
          ))}
        </div>
        <LastUpdated {...metrics.gsp} />
        <LastUpdated {...caseStudy.hero} />
      </section>

      {/* Live system */}
      <section aria-label="GSP live" style={{ ...col, gap: 20, marginTop: -40 }}>
        <FigureView heavy figure={caseStudy.liveFigures.main} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 20 }}>
          {caseStudy.liveFigures.more.map((f) => (
            <FigureView key={f.image} figure={f} />
          ))}
        </div>
      </section>

      {/* The problem */}
      <section style={{ ...col, gap: 24 }}>
        <SectionHead n={1} title="The problem" />
        <div className="ruled cols-300">
          {caseStudy.problem.items.map(({ title: t, description: l }) => (
            <div key={t} style={{ padding: 22, ...col, gap: 10 }}>
              <span className="tag" style={{ fontWeight: 600 }}>
                {t}
              </span>
              <span style={{ fontSize: 16, lineHeight: 1.6 }}>{l}</span>
            </div>
          ))}
        </div>
        <LastUpdated {...caseStudy.problem} />
      </section>

      {/* My part */}
      <section id="my-part" style={{ ...col, gap: 24 }}>
        <SectionHead n={2} title="My part" red />
        <p style={{ margin: 0, fontSize: "clamp(18px, 1.8vw, 21px)", lineHeight: 1.55, maxWidth: 860 }}>
          {caseStudy.myPart.intro}
        </p>
        <div className="ruled cols-190">
          {caseStudy.myPart.roles.map(({ role: p, meaning: l }) => (
            <div key={p} style={{ padding: 16, ...col, gap: 8 }}>
              <Parts parts={[p as Part]} />
              <span style={{ fontSize: 14, lineHeight: 1.5 }}>{l}</span>
            </div>
          ))}
        </div>
        <div className="table-wrap">
          <table style={{ minWidth: 640 }}>
            <thead>
              <tr>
                <th style={{ width: 260 }}>AREA</th>
                <th style={{ width: 260 }}>MY PART</th>
                <th>WHAT IT IS</th>
              </tr>
            </thead>
            <tbody>
              {caseStudy.myPart.ownership.map((o) => (
                <tr key={o.area}>
                  <td>
                    <b style={{ fontSize: 15 }}>{o.area}</b>
                  </td>
                  <td>
                    <Parts parts={o.myPart} />
                  </td>
                  <td style={{ fontSize: 14, lineHeight: 1.55 }}>{o.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <LastUpdated {...caseStudy.myPart} />
      </section>

      {/* Commission */}
      <section id="commission" style={{ ...col, gap: 24 }}>
        <SectionHead n={3} title="Commission" red stamp={`GSP module ${moduleById(caseStudy.commission.moduleId).status.toLowerCase()}`} />
        <Parts parts={caseStudy.commission.myPart} />
        <div style={{ border: "2px solid var(--red)", background: "var(--paper)", padding: "clamp(20px, 3vw, 36px)", ...col, gap: 28 }}>
          <DetailIntro title={caseStudy.commission.headline} body={caseStudy.commission.intro} />
          <div className="ruled cols-340">
            {caseStudy.commission.phases.map((ph) => (
              <div key={ph.label} style={{ padding: 20, ...col, gap: 14 }}>
                <div className="tag" style={{ fontWeight: 600, color: ph.highlight ? "var(--red-text)" : undefined }}>
                  {ph.label}
                </div>
                {ph.items.map(({ title: t, description: l }) => (
                  <div key={t} style={{ border: "1.5px solid var(--ink)", padding: 14 }}>
                    <b style={{ fontSize: 16 }}>{t}</b>
                    <div style={{ fontSize: 14, lineHeight: 1.55, marginTop: 4, color: "#2e2e2b" }}>{l}</div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: 20 }}>
            {caseStudy.commission.figures.map((f) => (
              <FigureView key={f.image} figure={f} />
            ))}
          </div>
          {caseStudy.commission.flows.map((fl) => (
            <div key={fl.label}>
              <div className="tag" style={{ fontWeight: 600, marginBottom: 10 }}>
                {fl.label}
              </div>
              <ol className="ruled cols-190" style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {fl.steps.map(({ title: t, description: l }, i) => (
                  <li key={t} style={{ padding: 16, ...col, gap: 6 }}>
                    <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: fl.highlight ? "var(--red-text)" : undefined }}>
                      0{i + 1} →
                    </span>
                    <b style={{ fontSize: 15 }}>{t}</b>
                    <span style={{ fontSize: 13, lineHeight: 1.5, color: "#2e2e2b" }}>{l}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: "0 28px" }}>
            {caseStudy.commission.rules.map(({ title: t, description: l }) => (
              <div key={t} style={{ borderTop: "2px solid var(--ink)", paddingTop: 10, marginTop: 6 }}>
                <b style={{ fontSize: 15 }}>{t}</b>
                <div style={{ fontSize: 14, lineHeight: 1.55, color: "#2e2e2b", marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <LastUpdated {...caseStudy.commission} />
      </section>

      {/* Student portal */}
      <section id="portal" style={{ ...col, gap: 24 }}>
        <SectionHead n={4} title="Student portal" stamp={moduleById(caseStudy.studentPortal.moduleId).status} />
        <DetailSection section={caseStudy.studentPortal} />
      </section>

      {/* Email automation */}
      <section id="email" style={{ ...col, gap: 24 }}>
        <SectionHead n={5} title="Email automation" stamp={moduleById(caseStudy.emailAutomation.moduleId).status} />
        <DetailSection section={caseStudy.emailAutomation} />
      </section>

      {/* Adoption and outcome */}
      <section style={{ ...col, gap: 24 }}>
        <SectionHead n={6} title="Adoption and outcome" />
        <div className="ruled cols-240">
          {caseStudy.adoption.items.map(({ title: t, description: l }) => (
            <div key={t} style={{ padding: 20, ...col, gap: 8 }}>
              <span className="tag" style={{ fontWeight: 600 }}>
                {t}
              </span>
              <span style={{ fontSize: 15, lineHeight: 1.55 }}>{l}</span>
            </div>
          ))}
        </div>
        <div className="ruled cols-240">
          {metrics.gspOutcomes.items.map((o) => (
            <Measure key={o.label} value={o.value} label={o.label} />
          ))}
        </div>
        <LastUpdated {...caseStudy.adoption} />
        <LastUpdated {...metrics.gspOutcomes} />
      </section>

      {/* Modules */}
      <section style={{ ...col, gap: 24 }}>
        <SectionHead n={7} title="Every module" />
        <div className="table-wrap">
          <table style={{ minWidth: 900 }}>
            <thead>
              <tr>
                <th style={{ width: 60 }}>REF</th>
                <th style={{ width: 280 }}>MODULE</th>
                <th>SCOPE</th>
                <th style={{ width: 200 }}>MY PART</th>
                <th style={{ width: 150 }}>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {gspModules.modules.map((m, i) => (
                <tr key={m.id}>
                  <td className="mono" style={{ fontSize: 12 }}>
                    {String(i + 1).padStart(2, "0")}
                  </td>
                  <td>
                    <b style={{ fontSize: 16 }}>{m.title}</b>
                    <div style={{ fontSize: 14, lineHeight: 1.5, color: "#2e2e2b", marginTop: 4 }}>{m.description}</div>
                  </td>
                  <td style={{ fontSize: 14, lineHeight: 1.6 }}>{m.scope}</td>
                  <td>{m.myPart.length ? <Parts parts={m.myPart} /> : null}</td>
                  <td>
                    <span className="stamp" style={{ color: STATUS_COLOUR[m.status] }}>
                      {m.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <LastUpdated {...gspModules} />
      </section>

      {/* Method */}
      <section style={{ ...col, gap: 24 }}>
        <SectionHead n={8} title="How each module gets made" />
        <ol className="ruled cols-190" style={{ margin: 0, padding: 0, listStyle: "none" }}>
          {caseStudy.method.items.map(({ title: t, description: l }, i) => (
            <li key={t} style={{ padding: 18, ...col, gap: 8 }}>
              <span className="outline-num" style={{ fontSize: 40 }} aria-hidden="true">
                {i + 1}
              </span>
              <b style={{ fontSize: 16 }}>{t}</b>
              <span style={{ fontSize: 14, lineHeight: 1.55, color: "#2e2e2b" }}>{l}</span>
            </li>
          ))}
        </ol>
        <LastUpdated {...caseStudy.method} />
      </section>

      {/* Title block */}
      <footer style={{ border: "2px solid var(--ink)", display: "flex", flexWrap: "wrap", background: "var(--paper)" }}>
        <div style={{ flex: "2 1 420px", minWidth: 0, padding: "clamp(22px, 3vw, 36px)", borderRight: "1px solid var(--ink)", ...col, gap: 14 }}>
          <div className="tag">{caseStudy.footer.eyebrow}</div>
          <div className="wide" style={{ fontWeight: 800, fontSize: "clamp(17px, 5.4vw, 48px)", lineHeight: 0.95, textTransform: "uppercase" }}>
            {caseStudy.footer.headline}
          </div>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55 }}>{caseStudy.footer.text}</p>
        </div>
        <div style={{ flex: "1 1 280px", ...col }}>
          <a href={site.contact.bookingUrl} className="btn solid" style={{ flex: 1, minHeight: 64, justifyContent: "space-between", border: 0 }}>
            Book a walkthrough <span aria-hidden="true">→</span>
          </a>
          <Link href="/" className="mono" style={{ minHeight: 52, display: "flex", alignItems: "center", padding: "0 18px", fontSize: 13, fontWeight: 600 }}>
            BACK TO HOME
          </Link>
        </div>
      </footer>
    </Sheet>
  );
}
