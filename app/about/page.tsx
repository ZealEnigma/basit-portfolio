import { ArchitectToOperator } from "@/components/drawings";
import { LastUpdated } from "@/components/field";
import { label, PageFrame, PageIntro, pageMetadata, sectionLabel } from "@/components/page";
import { about, formatDate, notes } from "@/lib/content";

export const metadata = pageMetadata(about.seo, "/about");

export default function AboutPage() {
  return (
    <PageFrame page="about">
      <PageIntro heading={about.heading} intro={about.intro} />
      <ArchitectToOperator copy={about.drawing} />

      {/* Quote, bio, career and credentials */}
      <section style={{ background: "#EDE7DD", borderTop: "1px solid #1A1C20", borderBottom: "1px solid #1A1C20" }}>
        <div className="g e2-wrap" style={{ paddingTop: 56, paddingBottom: 56, rowGap: 32, alignItems: "center" }}>
          <div style={{ gridColumn: "1 / span 7", display: "flex", flexDirection: "column", gap: 24 }}>
            <blockquote className="e2-serif e2-quote" style={{ margin: 0, fontStyle: "italic", fontWeight: 300, lineHeight: 1.25, color: "#1F2A44" }}>
              {about.quote}
            </blockquote>
            {about.bio.map((p) => (
              <p key={p} style={{ margin: 0, color: "#33363D", maxWidth: 620 }}>
                {p}
              </p>
            ))}
            <LastUpdated {...about} />
          </div>
          <div style={{ gridColumn: "8 / span 5", display: "flex", flexDirection: "column", gap: 14 }}>
            <h2 className="e2-mono" style={{ ...sectionLabel, fontWeight: 400 }}>
              {about.careerLabel}
            </h2>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", fontSize: 15 }}>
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
        </div>
      </section>

      {/* Notes */}
      <section id="notes" className="e2-wrap" style={{ paddingTop: 56, paddingBottom: 48, display: "flex", flexDirection: "column", gap: 16 }}>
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
      </section>
    </PageFrame>
  );
}
