import { OnePerson } from "@/components/drawings";
import { LastUpdated } from "@/components/field";
import { PageFrame, PageIntro, pageMetadata } from "@/components/page";
import { action, contact } from "@/lib/content";

export const metadata = pageMetadata(contact.seo, "/contact");

export default function ContactPage() {
  return (
    <PageFrame page="contact">
      <PageIntro heading={contact.heading} intro={contact.intro} />
      <OnePerson copy={contact.drawing} />

      <section className="g e2-wrap" style={{ paddingTop: 24, paddingBottom: 64 }}>
        <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: 24 }}>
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
      </section>
    </PageFrame>
  );
}
