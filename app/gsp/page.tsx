import type { Metadata } from "next";
import Link from "next/link";
import { Colophon, LastUpdated, Parts, Photo, Section, Shot, SkipLink, StatusStamp } from "@/components/field";
import { caseStudy, gspModules, metrics, moduleById, site, type Part } from "@/lib/content";

export const metadata: Metadata = {
  title: caseStudy.seo.title,
  description: caseStudy.seo.description,
};

type FigureData = { image: string; alt: string; caption: string; note?: string };

function ShotView({ f }: { f: FigureData }) {
  return <Shot image={f.image} alt={f.alt} caption={f.caption} note={f.note || undefined} />;
}

function Measures({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="measures" style={{ margin: 0 }}>
      {items.map((m) => (
        <div key={m.label}>
          <dd className="value" style={{ margin: 0 }}>
            {m.value}
          </dd>
          <dt className="mono">{m.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function Cells({ items, ordered = false }: { items: { title: string; description: string }[]; ordered?: boolean }) {
  const body = items.map((it, i) => (
    <li key={it.title}>
      {ordered ? <span className="mono">{String(i + 1).padStart(2, "0")}</span> : null}
      <b>{it.title}</b>
      <span style={{ fontSize: 15 }}>{it.description}</span>
    </li>
  ));
  return ordered ? <ol className="cells">{body}</ol> : <ul className="cells" style={{ margin: 0, padding: 0, listStyle: "none" }}>{body}</ul>;
}

/** Body of the student portal and email automation sections. */
function DetailSection({
  section,
}: {
  section: { moduleId: string; myPart: Part[]; headline: string; intro: string; mainFigure: FigureData; figures: FigureData[]; lastUpdated?: string; showLastUpdated?: boolean };
}) {
  const m = moduleById(section.moduleId);
  return (
    <>
      <div className="case-head" style={{ justifyContent: "flex-start" }}>
        <StatusStamp status={m.status} />
        <Parts parts={section.myPart} />
      </div>
      <h2 className="h-section">{section.headline}</h2>
      <p className="lede">{section.intro}</p>
      <ShotView f={section.mainFigure} />
      <div className="grid-2">
        {section.figures.map((f) => (
          <ShotView key={f.image} f={f} />
        ))}
      </div>
      <LastUpdated {...section} />
    </>
  );
}

export default function GspPage() {
  const cs = caseStudy;
  const commissionModule = moduleById(cs.commission.moduleId);

  return (
    <>
      <SkipLink />
      <header className="masthead wrap">
        <Link href="/" className="name">
          {site.name}
        </Link>
        <nav aria-label="Site">
          <Link href="/">{site.actions.home}</Link>
        </nav>
      </header>

      <main id="main">
        <Section num="00" label={cs.hero.label}>
          <div className="intro" style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 300px)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cs.logo} alt={cs.logoAlt} style={{ width: "min(300px, 80%)", height: "auto" }} />
              <p className="mono">{cs.period}</p>
              <h1 className="h-display">{`${cs.hero.headline} ${cs.hero.headlineEmphasis}`}</h1>
              <p className="lede">{cs.hero.intro}</p>
            </div>
            <Photo id={cs.hero.photo} eager />
          </div>
          <Measures items={metrics.gsp.items} />
          <LastUpdated {...metrics.gsp} />
          <LastUpdated {...cs.hero} />
          <ShotView f={cs.liveFigures.main} />
          <div className="grid-2">
            {cs.liveFigures.more.map((f) => (
              <ShotView key={f.image} f={f} />
            ))}
          </div>
        </Section>

        <Section num="01" label={cs.problem.title}>
          <Cells items={cs.problem.items} />
          <LastUpdated {...cs.problem} />
        </Section>

        <Section id="my-part" num="02" label={cs.myPart.title}>
          <p className="lede">{cs.myPart.intro}</p>
          <ul className="cells" style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {cs.myPart.roles.map((r) => (
              <li key={r.role}>
                <Parts parts={[r.role as Part]} />
                <span style={{ fontSize: 15 }}>{r.meaning}</span>
              </li>
            ))}
          </ul>
          <table className="schedule">
            <thead>
              <tr>
                <th scope="col" style={{ width: "28%" }}>
                  {cs.myPart.columns.area}
                </th>
                <th scope="col" style={{ width: "30%" }}>
                  {cs.myPart.columns.myPart}
                </th>
                <th scope="col">{cs.myPart.columns.description}</th>
              </tr>
            </thead>
            <tbody>
              {cs.myPart.ownership.map((o) => (
                <tr key={o.area}>
                  <td className="name">{o.area}</td>
                  <td>
                    <Parts parts={o.myPart} />
                  </td>
                  <td>{o.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <LastUpdated {...cs.myPart} />
        </Section>

        <Section id="commission" num="03" label={cs.commission.title}>
          <div className="case-head" style={{ justifyContent: "flex-start" }}>
            <StatusStamp status={commissionModule.status}>{`${cs.commission.stampPrefix} ${commissionModule.status.toLowerCase()}`}</StatusStamp>
            <Parts parts={cs.commission.myPart} />
          </div>
          <h2 className="h-section">{cs.commission.headline}</h2>
          <p className="lede">{cs.commission.intro}</p>
          <div className="grid-2">
            {cs.commission.phases.map((ph) => (
              <div key={ph.label} className="boxed" style={{ gap: 14, borderColor: ph.highlight ? "var(--laterite)" : undefined }}>
                <p className="mono" style={{ color: ph.highlight ? "var(--laterite)" : undefined }}>
                  {ph.label}
                </p>
                {ph.items.map((it) => (
                  <div key={it.title}>
                    <b>{it.title}</b>
                    <p style={{ fontSize: 15, marginTop: 4 }}>{it.description}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="grid-2">
            {cs.commission.figures.map((f) => (
              <ShotView key={f.image} f={f} />
            ))}
          </div>
          {cs.commission.flows.map((fl) => (
            <div key={fl.label} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <p className="mono" style={{ color: fl.highlight ? "var(--laterite)" : undefined }}>
                {fl.label}
              </p>
              <Cells items={fl.steps} ordered />
            </div>
          ))}
          <Cells items={cs.commission.rules} />
          <LastUpdated {...cs.commission} />
        </Section>

        <Section id="portal" num="04" label={cs.studentPortal.title}>
          <DetailSection section={cs.studentPortal} />
        </Section>

        <Section id="email" num="05" label={cs.emailAutomation.title}>
          <DetailSection section={cs.emailAutomation} />
        </Section>

        <Section num="06" label={cs.adoption.title}>
          <Cells items={cs.adoption.items} />
          <Measures items={metrics.gspOutcomes.items} />
          <LastUpdated {...cs.adoption} />
          <LastUpdated {...metrics.gspOutcomes} />
        </Section>

        <Section id="modules" num="07" label={cs.moduleTable.title}>
          <table className="schedule">
            <thead>
              <tr>
                <th scope="col" style={{ width: 56 }}>
                  {cs.moduleTable.columns.ref}
                </th>
                <th scope="col" style={{ width: "26%" }}>
                  {cs.moduleTable.columns.module}
                </th>
                <th scope="col">{cs.moduleTable.columns.scope}</th>
                <th scope="col" style={{ width: 190 }}>
                  {cs.moduleTable.columns.myPart}
                </th>
                <th scope="col" style={{ width: 120 }}>
                  {cs.moduleTable.columns.status}
                </th>
              </tr>
            </thead>
            <tbody>
              {gspModules.modules.map((m, i) => (
                <tr key={m.id}>
                  <td className="ref">{String(i + 1).padStart(2, "0")}</td>
                  <td>
                    <div className="name">{m.title}</div>
                    <div className="sub">{m.description}</div>
                  </td>
                  <td data-label={m.scope ? cs.moduleTable.columns.scope : undefined}>{m.scope}</td>
                  <td>{m.myPart.length ? <Parts parts={m.myPart} /> : null}</td>
                  <td>
                    <StatusStamp status={m.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <LastUpdated {...gspModules} />
        </Section>

        <Section num="08" label={cs.method.title}>
          <Cells items={cs.method.items} ordered />
          <LastUpdated {...cs.method} />
        </Section>

        <div className="contact-band">
          <Section num="09" label={cs.footer.eyebrow}>
            <h2 className="h-section">{cs.footer.headline}</h2>
            <p className="lede">{cs.footer.text}</p>
            <div className="actions">
              <a href={site.contact.bookingUrl} className="btn primary" rel="noopener">
                {cs.footer.ctaLabel}
              </a>
              <Link href="/" className="btn">
                {cs.footer.backLabel}
              </Link>
            </div>
          </Section>
        </div>
      </main>

      <Colophon />
    </>
  );
}
