import Link from "next/link";
import { Fig, LastUpdated, Measure, SectionHead, Sheet } from "@/components/drawing";
import { aiWork, caseStudy, displayUrl, formatDate, homeModules, metrics, projects, projectStamp, site, workWithMe, writing } from "@/lib/content";

const INDEX = [
  { label: "What I do", href: "#what" },
  { label: "GSP", href: "/gsp", hot: true },
  { label: "Work", href: "#work" },
  { label: "How I work", href: "#principles" },
  { label: "Automation and AI", href: "#automation" },
  { label: "Writing", href: "#writing" },
  { label: "Work with me", href: "#contact" },
];

export default function Home() {
  return (
    <Sheet>
      {/* Header */}
      <header style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="topline tag">
          <span style={{ fontWeight: 600 }}>{site.name}</span>
          <span>{site.role}</span>
        </div>
        <nav aria-label="Main" className="index">
          {INDEX.map((i) => (
            <Link key={i.label} href={i.href} className={i.hot ? "hot" : undefined}>
              {i.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Hero */}
      <section id="top" style={{ display: "flex", flexWrap: "wrap", gap: 56, alignItems: "flex-start", paddingTop: "clamp(8px, 3vw, 40px)" }}>
        <div style={{ flex: "999 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 32 }}>
          <div className="tag">{site.hero.eyebrow}</div>
          <h1
            className="wide"
            style={{ margin: 0, fontWeight: 800, fontSize: "clamp(52px, 8.6vw, 132px)", lineHeight: 0.9, letterSpacing: "-0.025em", textTransform: "uppercase" }}
          >
            {site.hero.headline} <span className="redline">{site.hero.headlineEmphasis}</span>
          </h1>
          <p style={{ margin: 0, fontSize: "clamp(20px, 2vw, 26px)", lineHeight: 1.4, maxWidth: 660 }}>
            {site.hero.intro}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href="#work" className="btn solid">
              See the work
            </a>
            <a href="#contact" className="btn">
              Work with me
            </a>
            <a href={site.hero.cvUrl} download className="btn">
              Download CV
            </a>
          </div>
        </div>
        <figure style={{ flex: "1 1 300px", maxWidth: 380, margin: 0 }}>
          <div className="dim caption" style={{ gap: 8, marginBottom: 8 }}>
            <i />
            <span>{site.hero.portraitLabel}</span>
            <i />
          </div>
          <div style={{ border: "1px solid var(--ink)", padding: 8, background: "var(--paper)", height: 440 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.hero.portrait}
              alt={site.hero.portraitAlt}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block", filter: "grayscale(1) contrast(1.08)" }}
            />
          </div>
          <figcaption className="caption" style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <span>{site.name}</span>
            <span>{site.hero.location}</span>
          </figcaption>
        </figure>
        <LastUpdated {...site.hero} />
      </section>

      {/* Key figures */}
      <section aria-label="Key figures" className="ruled cols-340" style={{ marginTop: -24 }}>
        {metrics.headline.items.map((f) => (
          <Measure key={f.label} value={f.value} label={f.label} />
        ))}
      </section>
      <LastUpdated {...metrics.headline} />

      {/* What I do */}
      <section id="what" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <SectionHead n={1} title="What I do" />
        <div className="ruled cols-240">
          {site.capabilities.items.map((c, i) => (
            <div key={c.title} style={{ padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: "var(--red-text)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <b className="wide" style={{ fontStretch: "112%", fontSize: 20, lineHeight: 1.2 }}>
                {c.title}
              </b>
              <span style={{ fontSize: 15, lineHeight: 1.55, color: "#2e2e2b" }}>{c.description}</span>
            </div>
          ))}
        </div>
        <p className="caption" style={{ margin: 0, color: "var(--muted)" }}>
          {site.capabilities.note}
        </p>
        <LastUpdated {...site.capabilities} />
      </section>

      {/* GSP */}
      <section id="gsp" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <SectionHead n={2} title="The flagship: GSP" red />
        <div style={{ border: "2px solid var(--ink)", background: "var(--paper)", display: "flex", flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 440px", padding: "clamp(22px, 3vw, 40px)", display: "flex", flexDirection: "column", gap: 20, borderRight: "1px solid var(--ink)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={caseStudy.logo} alt={caseStudy.logoAlt} style={{ width: "min(300px, 80%)", height: "auto", display: "block" }} />
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6 }}>
              {caseStudy.homeSummary}
            </p>
            <Link href="/gsp" className="btn solid" style={{ alignSelf: "flex-start" }}>
              Read the GSP case study
            </Link>
          </div>
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <div className="tag" style={{ padding: "10px 14px", borderBottom: "1px solid var(--ink)", fontWeight: 600 }}>
              Schedule of modules
            </div>
            {homeModules().map((g, i) => (
              <div key={g.id} style={{ display: "flex", gap: 14, alignItems: "baseline", padding: "11px 14px", borderBottom: "1px solid var(--hair)", color: g.highlightOnHome ? "var(--red-text)" : undefined }}>
                <span className="mono" style={{ fontSize: 12, width: 34, flex: "0 0 auto" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ flex: 1, fontWeight: 600, fontSize: 15 }}>{g.homeTitle || g.title}</span>
                <span className="caption" style={{ color: g.highlightOnHome ? undefined : "var(--muted)", textAlign: "right" }}>
                  {g.homeLine}
                </span>
              </div>
            ))}
          </div>
          <div style={{ flex: "1 1 100%", borderTop: "1px solid var(--ink)", padding: "clamp(14px, 2vw, 24px)" }}>
            <Fig src={caseStudy.homeFigure.image} alt={caseStudy.homeFigure.alt} caption={caseStudy.homeFigure.caption} note={caseStudy.homeFigure.note} />
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <SectionHead n={3} title="What I have built" />
        <div className="tag" style={{ fontWeight: 600, marginBottom: -12 }}>
          Professional work
        </div>
        <div className="ruled cols-300">
          {projects.professional.map((w) => (
            <ProjectCard key={w.title} card={{ ...w, stamp: projectStamp(w) }} />
          ))}
        </div>

        <div className="tag" style={{ fontWeight: 600, marginTop: 12, marginBottom: -12 }}>
          Independent builds
        </div>
        <div className="ruled cols-340">
          {projects.independent.map((w) => (
            <article key={w.title} style={{ display: "flex", gap: 18, padding: 14, alignItems: "stretch" }}>
              <div className="hatch" style={{ flex: "0 0 104px", height: 170, border: "1px solid var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px 0" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.image} alt={`${w.title} screen`} loading="lazy" className="shot" tabIndex={0} style={{ height: "100%", width: "auto", display: "block", border: "1.5px solid var(--ink)", borderRadius: 10 }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
                <div className="caption" style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                  <span>Personal project</span>
                  <span className="stamp red">{projectStamp(w)}</span>
                </div>
                <h3 className="wide" style={{ margin: 0, fontWeight: 700, fontSize: 19, fontStretch: "112%" }}>
                  {w.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: "#2e2e2b" }}>{w.link ? `${w.description} ${displayUrl(w.link)}` : w.description}</p>
              </div>
            </article>
          ))}
        </div>
        <LastUpdated {...projects} />
      </section>

      {/* Principles */}
      <section id="principles" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <SectionHead n={4} title="How I work" />
        <div className="ruled cols-380">
          {site.principles.items.map(({ title: t, description: line }, i) => (
            <div key={t} style={{ padding: 22, display: "flex", gap: 20 }}>
              <span className="outline-num" style={{ fontSize: 56, flex: "0 0 48px" }} aria-hidden="true">
                {i + 1}
              </span>
              <span style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontWeight: 700, fontSize: 19, lineHeight: 1.3 }}>{t}</span>
                <span style={{ fontSize: 15, lineHeight: 1.55, color: "#2e2e2b" }}>{line}</span>
              </span>
            </div>
          ))}
          <div style={{ background: "var(--ink)", color: "var(--paper)", padding: 22, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 16 }}>
            <span className="tag" style={{ color: "#f08a84" }}>
              {`Note ${site.principles.items.length + 1} · ${site.principles.callout.label}`}
            </span>
            <span style={{ fontSize: 19, lineHeight: 1.45, fontWeight: 600 }}>
              {site.principles.callout.text}
            </span>
          </div>
        </div>
        <LastUpdated {...site.principles} />
      </section>

      {/* Automation and AI */}
      <section id="automation" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <SectionHead n={5} title="Automation and AI" />
        <div className="split">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 24, alignContent: "start" }}>
            {aiWork.blocks.map(({ title: t, text: body }) => (
              <div key={t} style={{ borderTop: "2px solid var(--ink)", paddingTop: 12 }}>
                <div className="tag" style={{ fontWeight: 600, marginBottom: 8 }}>
                  {t}
                </div>
                <div style={{ fontSize: 15, lineHeight: 1.6 }}>{body}</div>
              </div>
            ))}
          </div>
          <figure className="fig" style={{ padding: 22, display: "flex", flexDirection: "column" }}>
            <figcaption className="caption" style={{ fontWeight: 600, marginBottom: 16, marginTop: 0 }}>
              {aiWork.recordFlow.title}
            </figcaption>
            {aiWork.recordFlow.steps.map(({ title: t, detail: s }, i) => (
              <div key={t} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: "100%", border: "1.5px solid var(--ink)", padding: "12px 14px", display: "flex", gap: 14, alignItems: "center" }}>
                  <span className="mono" style={{ fontSize: 12 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <b style={{ fontSize: 15 }}>{t}</b>
                    <br />
                    <span style={{ fontSize: 13, color: "var(--muted)" }}>{s}</span>
                  </span>
                </div>
                <div style={{ width: 1.5, height: 22, background: "var(--ink)" }} aria-hidden="true" />
              </div>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
              <div style={{ border: "1.5px solid var(--ink)", padding: 12 }}>
                <span className="mono" style={{ fontSize: 11, fontWeight: 600 }}>
                  PASS
                </span>
                <br />
                <b>{aiWork.recordFlow.passLabel}</b>
              </div>
              <div style={{ border: "1.5px solid var(--red)", padding: 12, color: "var(--red-text)" }}>
                <span className="mono" style={{ fontSize: 11, fontWeight: 600 }}>
                  HOLD
                </span>
                <br />
                <b>{aiWork.recordFlow.holdLabel}</b>
              </div>
            </div>
            <div className="caption" style={{ marginTop: 14, color: "var(--red-text)" }}>
              {aiWork.recordFlow.note}
            </div>
          </figure>
        </div>
        {aiWork.items.length ? (
          <>
            <div className="tag" style={{ fontWeight: 600, marginBottom: -12 }}>
              {aiWork.itemsHeading}
            </div>
            <div className="ruled cols-300">
              {aiWork.items.map((a) => (
                <ProjectCard key={a.title} card={{ ...a, stamp: a.status, highlight: a.highlight ?? true }} />
              ))}
            </div>
          </>
        ) : null}
        <LastUpdated {...aiWork} />
      </section>

      {/* About */}
      <section id="about" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <SectionHead n={6} title={site.bio.title} />
        <div className="split">
          <div style={{ display: "flex", flexDirection: "column", gap: 18, fontSize: 18, lineHeight: 1.65 }}>
            <p className="wide" style={{ margin: 0, fontStretch: "112%", fontWeight: 600, fontSize: 24, lineHeight: 1.35 }}>
              {site.bio.lead}
            </p>
            {site.bio.paragraphs.map((para) => (
              <p key={para} style={{ margin: 0 }}>
                {para}
              </p>
            ))}
          </div>
          <div>
            <div className="tag" style={{ fontWeight: 600, marginBottom: 8 }}>
              Where I have worked
            </div>
            <div style={{ borderTop: "1.5px solid var(--ink)" }}>
              {site.bio.places.map((p) => (
                <div key={p.organisation} style={{ padding: "14px 0", borderBottom: "1px solid var(--hair)", display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "baseline" }}>
                    <b className="wide" style={{ fontStretch: "112%", fontSize: 19 }}>
                      {p.organisation}
                    </b>
                    <span className="caption" style={{ color: "var(--muted)" }}>
                      {p.location} · {p.years}
                    </span>
                  </div>
                  <span style={{ fontSize: 15, lineHeight: 1.55, color: "#2e2e2b" }}>{p.description}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="ruled cols-340">
          <div style={{ padding: 24 }}>
            <div className="tag" style={{ color: "var(--muted)" }}>
              {site.bio.before.label}
            </div>
            <div className="outline-num" style={{ fontSize: "clamp(30px, 8vw, 44px)", margin: "12px 0", lineHeight: 1 }}>
              {site.bio.before.headline.toUpperCase()}
            </div>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>{site.bio.before.description}</p>
          </div>
          <div style={{ padding: 24 }}>
            <div className="tag" style={{ color: "var(--red-text)" }}>
              {site.bio.after.label}
            </div>
            <div className="wide" style={{ fontWeight: 800, fontSize: "clamp(30px, 8vw, 44px)", margin: "12px 0", lineHeight: 1 }}>
              {site.bio.after.headline.toUpperCase()}
            </div>
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>{site.bio.after.description}</p>
          </div>
        </div>
        <LastUpdated {...site.bio} />
      </section>

      {/* Writing */}
      <section id="writing" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="tag" style={{ fontWeight: 600, borderBottom: "1.5px solid var(--ink)", paddingBottom: 8, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <span>{writing.heading}</span>
          <a href={writing.profileUrl} style={{ color: "var(--red-text)" }}>
            All writing →
          </a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "0 32px" }}>
          {writing.posts.map((w) => (
            <a key={w.title} href={w.url} style={{ display: "block", padding: "12px 0", borderBottom: "1px solid var(--hair)" }}>
              <span className="caption" style={{ color: "var(--muted)" }}>
                {formatDate(w.date)}
              </span>
              <span className="wide" style={{ display: "block", fontStretch: "112%", fontWeight: 700, fontSize: 19, marginTop: 4 }}>
                {w.title}
              </span>
            </a>
          ))}
        </div>
        <LastUpdated {...writing} />
      </section>

      {/* Work with me */}
      <section id="contact" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <SectionHead n={7} title="Work with me" red />
        <p style={{ margin: 0, fontSize: "clamp(18px, 1.8vw, 22px)", lineHeight: 1.5, maxWidth: 820 }}>
          {workWithMe.intro}
        </p>
        <div className="ruled cols-240">
          {workWithMe.options.map((d, i) => (
            <a
              key={d.title}
              href={`mailto:${site.contact.email}?subject=${encodeURIComponent(d.emailSubject + ": ")}`}
              style={{ padding: 22, display: "flex", flexDirection: "column", gap: 10, minHeight: 200 }}
            >
              <span className="mono" style={{ fontSize: 12, color: "var(--red-text)", fontWeight: 600 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <b className="wide" style={{ fontStretch: "112%", fontSize: 20, lineHeight: 1.2 }}>
                {d.title}
              </b>
              <span style={{ fontSize: 15, lineHeight: 1.55, color: "#2e2e2b", flex: 1 }}>{d.description}</span>
              <span className="mono" style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.06em" }}>
                START A CONVERSATION →
              </span>
            </a>
          ))}
        </div>
        <LastUpdated {...workWithMe} />

        <footer style={{ border: "2px solid var(--ink)", display: "flex", flexWrap: "wrap", background: "var(--paper)" }}>
          <div style={{ flex: "2 1 420px", minWidth: 0, padding: "clamp(22px, 3vw, 36px)", borderRight: "1px solid var(--ink)", display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="tag">{workWithMe.callToAction.eyebrow}</div>
            <div className="wide" style={{ fontWeight: 800, fontSize: "clamp(17px, 5.4vw, 54px)", lineHeight: 0.95, textTransform: "uppercase" }}>
              {workWithMe.callToAction.headline}
            </div>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, maxWidth: 560 }}>
              {workWithMe.callToAction.text}
            </p>
          </div>
          <div style={{ flex: "1 1 300px", display: "flex", flexDirection: "column" }}>
            <div className="mono" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", fontSize: 12 }}>
              {workWithMe.facts.map(({ label: k, value: v }, i) => (
                <div key={k} style={{ padding: "10px 12px", borderBottom: "1px solid var(--ink)", borderRight: i % 2 === 0 ? "1px solid var(--ink)" : undefined }}>
                  {k.toUpperCase()}
                  <br />
                  <b style={{ fontFamily: "var(--font-archivo)", fontSize: 14 }}>{v}</b>
                </div>
              ))}
            </div>
            <a href={site.contact.bookingUrl} className="btn solid" style={{ justifyContent: "space-between", border: 0, borderBottom: "1px solid var(--ink)", minHeight: 52 }}>
              Book 30 minutes <span aria-hidden="true">→</span>
            </a>
            <a href={`mailto:${site.contact.email}`} className="mono" style={{ minHeight: 48, display: "flex", alignItems: "center", padding: "0 14px", borderBottom: "1px solid var(--ink)", fontSize: 13 }}>
              {site.contact.email}
            </a>
            <a href={site.contact.linkedinUrl} className="mono" style={{ minHeight: 48, display: "flex", alignItems: "center", padding: "0 14px", fontSize: 13 }}>
              {displayUrl(site.contact.linkedinUrl)}
            </a>
          </div>
          <div className="caption" style={{ flex: "1 1 100%", borderTop: "1px solid var(--ink)", padding: "10px 14px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <span>{`© ${site.copyrightYear} ${site.name}`}</span>
            <span>{site.domain}</span>
          </div>
        </footer>
      </section>
    </Sheet>
  );
}

type Card = {
  title: string;
  organisation?: string;
  stamp: string;
  highlight?: boolean;
  image?: string;
  imageShape?: "landscape" | "portrait";
  description: string;
  stack?: string[];
};

/** Project card: drawing frame for the screen, then a stamped title block. The frame is left out when there is no image. */
function ProjectCard({ card: c }: { card: Card }) {
  return (
    <article style={{ display: "flex", flexDirection: "column" }}>
      {c.image ? (
        <div
          className="hatch"
          style={{ height: 230, margin: "12px 12px 0", border: "1px solid var(--ink)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: c.imageShape === "portrait" ? "14px 0" : 0 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={c.image}
            alt={`${c.title} screen`}
            loading="lazy"
            className="shot"
            tabIndex={0}
            style={
              c.imageShape === "portrait"
                ? { height: "100%", width: "auto", display: "block", border: "1.5px solid var(--ink)", borderRadius: 14 }
                : { width: "100%", height: "100%", objectFit: "cover", objectPosition: "left top", display: "block" }
            }
          />
        </div>
      ) : null}
      <div style={{ padding: "16px 18px 20px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <div className="caption" style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
          <span>{c.organisation}</span>
          <span className={`stamp${c.highlight ? " red" : ""}`}>{c.stamp}</span>
        </div>
        <h3 className="wide" style={{ margin: 0, fontWeight: 700, fontSize: 21, fontStretch: "112%" }}>
          {c.title}
        </h3>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#2e2e2b", flex: 1 }}>{c.description}</p>
        {c.stack?.length ? (
          <div className="caption" style={{ color: "var(--muted)", borderTop: "1px dashed #9a9d9e", paddingTop: 8 }}>
            Materials: {c.stack.join(", ")}
          </div>
        ) : null}
      </div>
    </article>
  );
}
