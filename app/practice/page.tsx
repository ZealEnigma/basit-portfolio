import { ThreeRoutes } from "@/components/drawings";
import { LastUpdated } from "@/components/field";
import { label, PageFrame, PageIntro, pageMetadata } from "@/components/page";
import { practice } from "@/lib/content";

export const metadata = pageMetadata(practice.seo, "/practice");

export default function PracticePage() {
  const { engagement } = practice;

  return (
    <PageFrame page="practice">
      <PageIntro heading={practice.heading} intro={practice.intro} />
      <ThreeRoutes copy={practice.drawing} />

      {/* Services */}
      <section aria-label={practice.servicesLabel} style={{ background: "#4F6347", color: "#F6F3EE" }}>
        <div className="e2-wrap" style={{ paddingTop: 56, paddingBottom: 64 }}>
          <ol className="g" data-io style={{ margin: 0, padding: 0, listStyle: "none", rowGap: 32 }}>
            {practice.rows.map((r, i) => (
              <li key={r.title} className="rv" style={{ gridColumn: "span 4", display: "flex", flexDirection: "column", gap: 8, paddingTop: 18, borderTop: "1px solid rgba(246,243,238,0.45)" }}>
                <span className="e2-serif" aria-hidden="true" style={{ fontWeight: 300, fontSize: 36, lineHeight: 1, color: "#EBC3A3" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="e2-serif" style={{ margin: "4px 0 0", fontWeight: 400, fontSize: 24, lineHeight: 1.2, color: "#F6F3EE" }}>
                  {r.title}
                </h2>
                <p style={{ margin: 0, fontSize: 15, color: "#E1E7DA" }}>{r.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How an engagement works */}
      <section className="e2-wrap" style={{ paddingTop: 56, paddingBottom: 64 }}>
        <h2 className="e2-serif e2-flag" style={{ margin: "0 0 32px", fontWeight: 300, lineHeight: 1.1, color: "#1F2A44" }}>
          {engagement.heading}
        </h2>
        <ol className="g" data-io style={{ margin: 0, padding: 0, listStyle: "none", rowGap: 32 }}>
          {engagement.steps.map((s) => (
            <li key={s.title} className="tile rv" style={{ gridColumn: "span 3", display: "flex", flexDirection: "column", gap: 8, paddingTop: 18, borderTop: "1px solid #1A1C20" }}>
              <p className="e2-mono" style={label}>
                {s.label}
              </p>
              <h3 className="e2-serif" style={{ margin: 0, fontWeight: 400, fontSize: 24, lineHeight: 1.2, color: "#1F2A44" }}>
                {s.title}
              </h3>
              <p style={{ margin: 0, fontSize: 15, color: "#33363D" }}>{s.description}</p>
            </li>
          ))}
        </ol>
        <LastUpdated {...practice} />
      </section>
    </PageFrame>
  );
}
