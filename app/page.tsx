import Link from "next/link";
import { Actions, ActionLink, Colophon, LastUpdated, Photo, Section, SkipLink, StatusStamp } from "@/components/field";
import { caseStudies, formatDate, home, notes, site, type CaseStudy } from "@/lib/content";

/** Section anchors, in page order. Labels come from content/home.json and content/notes.json. */
const NAV = [
  { href: "#evidence", label: home.evidence.label },
  { href: "#practice", label: home.practice.label },
  { href: "#lead", label: home.lead.label },
  { href: "#about", label: home.about.label },
  { href: "#notes", label: notes.label },
  { href: "#contact", label: home.contact.label },
];

export default function Home() {
  const { intro, atAGlance, evidence, practice, lead, about, contact } = home;
  const featured = caseStudies.items.filter((c) => c.featured);
  const others = caseStudies.items.filter((c) => !c.featured);

  return (
    <>
      <SkipLink />
      <header className="masthead wrap">
        <Link href="/" className="name">
          {site.name}
        </Link>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <Section id="introduction" num="00" label={intro.label}>
          <div className="intro">
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <h1 className="h-display">{intro.headline}</h1>
              <p className="lede">{intro.subline}</p>
              <div>
                <p>{intro.availability}</p>
                <p className="mono" style={{ marginTop: 6 }}>
                  {intro.location}
                </p>
              </div>
              <Actions names={intro.actions} />
            </div>
            <Photo id="portrait" className="portrait" eager />
          </div>
          <LastUpdated {...intro} />

          <div className="panel" role="group" aria-labelledby="at-a-glance">
            <h2 id="at-a-glance" className="panel-title mono">
              {atAGlance.title}
            </h2>
            <dl className="rows">
              {atAGlance.rows.map((r) => (
                <div key={r.label}>
                  <dt className="mono">{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
              <div>
                <dt className="mono">{atAGlance.nextStep.label}</dt>
                <dd>
                  <div className="actions">
                    {atAGlance.nextStep.actions.map((a) => (
                      <ActionLink key={a} name={a} />
                    ))}
                  </div>
                </dd>
              </div>
            </dl>
          </div>
          <LastUpdated {...atAGlance} />
        </Section>

        <Photo id="stpauls" bleed />

        <Section id="evidence" num="01" label={evidence.label}>
          <h2 className="h-section">{evidence.heading}</h2>
          <div className="dimension" role="img" aria-label={`${evidence.dimensionStart} to ${evidence.dimensionEnd}`}>
            <span className="mono">{evidence.dimensionStart}</span>
            <span className="line" aria-hidden="true" />
            <span className="mono">{evidence.dimensionEnd}</span>
          </div>
          <dl className="ledger" style={{ margin: 0 }}>
            {evidence.ledger.map((l) => (
              <div key={l.label}>
                <dt className="mono">{l.label}</dt>
                <dd className="value" style={{ margin: 0 }}>
                  {l.value}
                </dd>
                <dd style={{ margin: 0 }}>{l.detail}</dd>
              </div>
            ))}
          </dl>
          <LastUpdated {...evidence} />
        </Section>

        <div className="band">
          <Section id="practice" num="02" label={practice.label}>
            <p className="lede">{practice.intro}</p>
            <div>
              {practice.rows.map((r) => (
                <div key={r.title} className="row">
                  <h3 className="h-item" style={{ fontSize: 22 }}>
                    {r.title}
                  </h3>
                  <p>{r.description}</p>
                </div>
              ))}
            </div>
            <LastUpdated {...practice} />
          </Section>
        </div>

        <Section id="lead" num="03" label={lead.label}>
          <p className="lede">{lead.intro}</p>
          {featured.map((c) => (
            <article key={c.ref} className="flagship" aria-labelledby={`case-${c.ref}`}>
              <CaseBody c={c} />
              {c.photo ? <Photo id={c.photo} /> : null}
            </article>
          ))}
          <table className="schedule">
            <thead>
              <tr>
                <th scope="col" style={{ width: 80 }}>
                  {lead.functions.columns.ref}
                </th>
                <th scope="col" style={{ width: "30%" }}>
                  {lead.functions.columns.function}
                </th>
                <th scope="col">{lead.functions.columns.evidence}</th>
              </tr>
            </thead>
            <tbody>
              {lead.functions.items.map((f) => (
                <tr key={f.ref}>
                  <td className="ref">{f.ref}</td>
                  <td className="name">{f.title}</td>
                  <td data-label={lead.functions.columns.evidence}>{f.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="case-pair">
            {others.map((c) => (
              <article key={c.ref} aria-labelledby={`case-${c.ref}`}>
                <CaseBody c={c} />
              </article>
            ))}
          </div>
          <LastUpdated {...lead} />
          <LastUpdated {...caseStudies} />
        </Section>

        <div className="pair wrap">
          <Photo id="dessau-theatre" />
          <Photo id="dessau-church" />
        </div>

        <Section id="about" num="04" label={about.label}>
          <div className="intro">
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <h2 className="h-section">{about.heading}</h2>
              {about.paragraphs.map((p) => (
                <p key={p} className="lede">
                  {p}
                </p>
              ))}
            </div>
            <Photo id="bognor" />
          </div>
          <LastUpdated {...about} />
        </Section>

        <Section id="notes" num="05" label={notes.label}>
          <p className="lede">
            <NotesIntro />
          </p>
          <div className="notes">
            {notes.posts.map((n) =>
              n.url ? (
                <a key={n.title} href={n.url}>
                  <span className="mono">{formatDate(n.date)}</span>
                  <span className="title">{n.title}</span>
                </a>
              ) : (
                <div key={n.title}>
                  <span className="mono">{formatDate(n.date)}</span>
                  <span className="title">{n.title}</span>
                </div>
              ),
            )}
          </div>
          <LastUpdated {...notes} />
        </Section>

        <div className="contact-band">
          <Section id="contact" num="06" label={contact.label}>
            <div className="routes">
              {contact.routes.map((r) => (
                <div key={r.title}>
                  <h3 className="h-item" style={{ fontSize: 22 }}>
                    {r.title}
                  </h3>
                  <p>{r.description}</p>
                  <ActionLink name={r.action} />
                </div>
              ))}
            </div>
            <LastUpdated {...contact} />
          </Section>
        </div>
      </main>

      <Colophon />
    </>
  );
}

/** Notes intro, with the publication name linked to the profile. */
function NotesIntro() {
  const { intro, profileLinkText: text, profileUrl } = notes;
  const at = text ? intro.indexOf(text) : -1;
  if (at < 0) return <>{intro}</>;
  return (
    <>
      {intro.slice(0, at)}
      <a href={profileUrl}>{text}</a>
      {intro.slice(at + text.length)}
    </>
  );
}

/** A case study in the shared shape: problem, approach, outcome, my part, status. */
function CaseBody({ c }: { c: CaseStudy }) {
  const L = caseStudies.labels;
  return (
    <div className="case">
      <div className="case-head">
        <span className="mono">{c.ref}</span>
        {c.stamp ? <StatusStamp status={c.stamp} /> : null}
      </div>
      <h3 id={`case-${c.ref}`} className="h-item">
        {c.title}
      </h3>
      <dl>
        <div>
          <dt className="mono">{L.problem}</dt>
          <dd>{c.problem}</dd>
        </div>
        <div>
          <dt className="mono">{L.approach}</dt>
          <dd>
            {c.approach.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </dd>
        </div>
        <div>
          <dt className="mono">{c.outcomeLabel || L.outcome}</dt>
          <dd>
            {c.outcome.length > 1 ? (
              <ul>
                {c.outcome.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            ) : (
              c.outcome[0]
            )}
          </dd>
        </div>
        {c.myPart ? (
          <div>
            <dt className="mono">{L.myPart}</dt>
            <dd>{c.myPart}</dd>
          </div>
        ) : null}
        <div>
          <dt className="mono">{L.status}</dt>
          <dd>{c.status}</dd>
        </div>
      </dl>
      {c.link ? (
        <div className="actions">
          <Link href={c.link} className="btn primary">
            {site.actions.readCaseStudy}
          </Link>
        </div>
      ) : null}
    </div>
  );
}
