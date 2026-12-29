// Typed access to the editable content in /content. Pages import from here at
// build time, so every value ends up in the static HTML. The JSON is edited
// through Pages CMS (see .pages.yml), and the field names are deliberately
// design-neutral so a future redesign can read the same files.
import siteJson from "@/content/site.json";
import homeJson from "@/content/home.json";
import workJson from "@/content/work.json";
import practiceJson from "@/content/practice.json";
import aboutJson from "@/content/about.json";
import contactJson from "@/content/contact.json";
import caseStudiesJson from "@/content/case-studies.json";
import notesJson from "@/content/notes.json";
import metricsJson from "@/content/metrics.json";
import modulesJson from "@/content/gsp-modules.json";
import caseStudyJson from "@/content/gsp-case-study.json";

/** The fixed status vocabulary. Keep in step with the dropdown in .pages.yml. */
export const STATUSES = ["Live", "Launching", "Rolling out", "In delivery", "In build", "Specified", "Planned"] as const;
export type Status = (typeof STATUSES)[number];

export type Part = "Designed" | "Specified" | "Led" | "Implemented" | "Hired";

/** The buttons and links a section can offer. Labels and targets come from site.json. */
export type ActionKey = "downloadCv" | "bookCall" | "readCaseStudy" | "writeToMe" | "linkedin";

/** Every section can carry an optional date, shown only when switched on. */
export type Updated = { lastUpdated?: string; showLastUpdated?: boolean };
export type Figure = { image: string; alt: string; caption: string; note?: string };

export type Module = {
  id: string;
  title: string;
  description: string;
  scope: string;
  status: Status;
  myPart: Part[];
  showOnHome?: boolean;
  homeLabel?: string;
  homeOrder?: number;
};

export type CaseStudy = {
  ref: string;
  featured?: boolean;
  label?: string;
  title: string;
  summary: string;
  outcome?: string;
  stamp?: Status | "";
  link?: string;
  scheduleLabel?: string;
  /** The case study page at the link, for every case study except GSP-01, which has its own. */
  page?: { problem: string; approach: string[]; outcomeLabel?: string; outcome: string[]; myPart?: string };
};

/** Headings and links shared by the case study pages. */
export type CaseStudyLabels = { problem: string; approach: string; outcome: string; myPart: string; status: string; actions: ActionKey[]; back: string };

/** A What I lead tile. The big figure is prefix, count (animated), suffix, then the unit in small type. */
export type LeadFunction = {
  ref: string;
  title: string;
  figurePrefix?: string;
  figureCount: number;
  figureSuffix?: string;
  figureUnit?: string;
  line: string;
};

/** The client engagement card on /practice. The testimonial is left out when empty. */
export type ClientCard = {
  label: string;
  title: string;
  meta?: string;
  body: string;
  outcome?: string;
  testimonial?: string;
  testimonialAttribution?: string;
};

export const site = siteJson;
export const metrics = metricsJson;
export const notes = { ...notesJson, posts: notesJson.posts ?? [] };

export const home = {
  ...homeJson,
  hero: { ...homeJson.hero, actions: (homeJson.hero.actions ?? []) as ActionKey[], facts: homeJson.hero.facts ?? [] },
  doorways: { ...homeJson.doorways, cards: homeJson.doorways.cards ?? [] },
};
export const work = { ...workJson, functions: (workJson.functions ?? []) as LeadFunction[] };
export const practice = {
  ...practiceJson,
  rows: practiceJson.rows ?? [],
  engagement: { ...practiceJson.engagement, steps: practiceJson.engagement.steps ?? [] },
  clientCard: practiceJson.clientCard as ClientCard,
};
export const about = { ...aboutJson, bio: aboutJson.bio ?? [], career: aboutJson.career ?? [] };
export const contact = { ...contactJson, routes: (contactJson.routes ?? []) as { title: string; subline: string; action: ActionKey }[] };

const rawCaseStudies = caseStudiesJson as Updated & { items: CaseStudy[]; pageLabels: CaseStudyLabels };
export const caseStudies = {
  ...rawCaseStudies,
  items: rawCaseStudies.items.map((c) => ({
    ...c,
    page: c.page ? { ...c.page, approach: c.page.approach ?? [], outcome: c.page.outcome ?? [] } : undefined,
  })),
  pageLabels: { ...rawCaseStudies.pageLabels, actions: rawCaseStudies.pageLabels.actions ?? [] },
};

/** The page address of a case study, "/ops" becomes "ops". Only single segment links get a page. */
export function caseSlug(c: CaseStudy): string | undefined {
  const m = /^\/([a-z0-9-]+)$/.exec(c.link ?? "");
  return m ? m[1] : undefined;
}

type CaseStudyJson = typeof caseStudyJson;
type WithParts<T> = Omit<T, "myPart"> & { myPart: Part[] };
export const caseStudy = caseStudyJson as Omit<CaseStudyJson, "myPart" | "commission" | "studentPortal" | "emailAutomation"> & {
  myPart: Omit<CaseStudyJson["myPart"], "ownership"> & { ownership: { area: string; myPart: Part[]; description: string }[] };
  commission: WithParts<CaseStudyJson["commission"]>;
  studentPortal: WithParts<CaseStudyJson["studentPortal"]>;
  emailAutomation: WithParts<CaseStudyJson["emailAutomation"]>;
};

// The CMS may leave out a list that was emptied, so lists are defaulted here.
const rawModules = modulesJson as Updated & { modules: Module[] };
export const gspModules = { ...rawModules, modules: rawModules.modules.map((m) => ({ ...m, myPart: m.myPart ?? [] })) };

/**
 * The schedule in the GSP-01 block on /work, read from the modules marked
 * "show on home". Modules with the same home order share one row, labelled by
 * the first one with a home label and showing the least advanced status.
 */
export function homeSchedule(): { module: string; status: Status }[] {
  const shown = gspModules.modules.filter((m) => m.showOnHome).sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0));
  const rows: { order: number; modules: Module[] }[] = [];
  for (const m of shown) {
    const last = rows[rows.length - 1];
    if (last && last.order === (m.homeOrder ?? 0)) last.modules.push(m);
    else rows.push({ order: m.homeOrder ?? 0, modules: [m] });
  }
  return rows.map(({ modules }) => ({
    module: modules.find((m) => m.homeLabel)?.homeLabel || modules[0].title,
    status: modules.map((m) => m.status).reduce((a, b) => (STATUSES.indexOf(b) > STATUSES.indexOf(a) ? b : a)),
  }));
}

export function moduleById(id: string): Module {
  const m = gspModules.modules.find((x) => x.id === id);
  if (!m) throw new Error(`content/gsp-modules.json has no module with id "${id}"`);
  return m;
}

/** Label and target for each action key. */
export function action(key: ActionKey): { label: string; href: string; download?: boolean; external?: boolean } {
  const c = site.contact;
  switch (key) {
    case "downloadCv":
      return { label: site.actions.downloadCv, href: c.cvUrl, download: true };
    case "bookCall":
      return { label: site.actions.bookCall, href: c.bookingUrl, external: true };
    case "readCaseStudy":
      return { label: site.actions.readCaseStudy, href: "/gsp" };
    case "writeToMe":
      return { label: site.actions.writeToMe, href: `mailto:${c.email}` };
    case "linkedin":
      return { label: site.actions.linkedin, href: c.linkedinUrl, external: true };
  }
}

/** The link shown as plain text, without the scheme. */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-08-10" to "10 Aug 2026". Fixed month names so the output never depends on the build machine's locale data. */
export function formatDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
