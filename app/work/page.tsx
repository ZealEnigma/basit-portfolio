import { PlatformAtWork } from "@/components/drawings";
import { LastUpdated, ON_CARD } from "@/components/field";
import { BigFigure, label, PageFrame, PageIntro, pageMetadata, sectionLabel } from "@/components/page";
import { caseStudies, homeSchedule, site, work, type CaseStudy, type Status } from "@/lib/content";

export const metadata = pageMetadata(work.seo, "/work");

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

export default function WorkPage() {
  const flagship = caseStudies.items.find((c) => c.featured);
  const cards = caseStudies.items.filter((c) => !c.featured);

  return (
    <PageFrame page="work">
      <PageIntro heading={work.heading} intro={work.intro} />
      <PlatformAtWork copy={work.drawing} />

      {/* Function tiles */}
      <section aria-label={work.heading} className="e2-wrap" style={{ paddingTop: 24 }}>
        <div className="g" data-io style={{ rowGap: 36 }}>
          {work.functions.map((f) => (
            <article key={f.ref} className="tile rv" style={{ gridColumn: "span 4", borderTop: "1px solid #1A1C20", paddingTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <p className="e2-mono" style={label}>
                {`${f.ref} · ${f.title}`}
              </p>
              <BigFigure of={f} count />
              <p style={{ margin: 0, fontSize: 15, color: "#33363D" }}>{f.line}</p>
            </article>
          ))}
        </div>
        <LastUpdated {...work} />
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
    </PageFrame>
  );
}

/** GSP-01: the indigo block with the schedule of modules. */
function Flagship({ c }: { c: CaseStudy }) {
  const schedule = homeSchedule();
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
      {schedule.length ? (
        <div style={{ gridColumn: "7 / span 6" }}>
          <p className="e2-mono" style={{ margin: "0 0 12px", fontSize: 11, letterSpacing: "0.1em", color: "#D9A487" }}>
            {c.scheduleLabel}
          </p>
          <div data-io style={{ display: "flex", flexDirection: "column", fontSize: 15 }}>
            {schedule.map((m, i) => (
              <p
                key={m.module}
                className="mod"
                style={{ margin: 0, display: "flex", justifyContent: "space-between", gap: 12, padding: "11px 0", borderTop: "1px solid #4A5675", borderBottom: i === schedule.length - 1 ? "1px solid #4A5675" : undefined }}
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
