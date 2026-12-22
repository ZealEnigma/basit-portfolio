// Typed access to the editable content in /content. Pages import from here at
// build time, so every value ends up in the static HTML. The JSON is edited
// through Pages CMS (see .pages.yml), and the field names are deliberately
// design-neutral so a future redesign can read the same files.
import siteJson from "@/content/site.json";
import homeJson from "@/content/home.json";
import caseStudiesJson from "@/content/case-studies.json";
import photosJson from "@/content/photos.json";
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

export type Photo = { id: string; image: string; alt: string; figure?: string; caption: string };

export type Module = {
  id: string;
  title: string;
  description: string;
  scope: string;
  status: Status;
  myPart: Part[];
};

export type CaseStudy = {
  ref: string;
  title: string;
  featured?: boolean;
  photo?: string;
  link?: string;
  problem: string;
  approach: string[];
  outcomeLabel?: string;
  outcome: string[];
  myPart?: string;
  status: string;
  stamp?: Status | "";
};

export const site = siteJson;
export const metrics = metricsJson;
export const notes = { ...notesJson, posts: notesJson.posts ?? [] };

const rawHome = homeJson as typeof homeJson;
export const home = {
  ...rawHome,
  intro: { ...rawHome.intro, actions: (rawHome.intro.actions ?? []) as ActionKey[] },
  atAGlance: { ...rawHome.atAGlance, nextStep: { ...rawHome.atAGlance.nextStep, actions: (rawHome.atAGlance.nextStep.actions ?? []) as ActionKey[] } },
  contact: { ...rawHome.contact, routes: rawHome.contact.routes as { title: string; description: string; action: ActionKey }[] },
};

const rawCaseStudies = caseStudiesJson as Updated & { labels: typeof caseStudiesJson.labels; items: CaseStudy[] };
export const caseStudies = {
  ...rawCaseStudies,
  items: rawCaseStudies.items.map((c) => ({ ...c, approach: c.approach ?? [], outcome: c.outcome ?? [] })),
};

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

export function moduleById(id: string): Module {
  const m = gspModules.modules.find((x) => x.id === id);
  if (!m) throw new Error(`content/gsp-modules.json has no module with id "${id}"`);
  return m;
}

export function photo(id: string): Photo {
  const p = (photosJson.photos as Photo[]).find((x) => x.id === id);
  if (!p) throw new Error(`content/photos.json has no photo with id "${id}"`);
  return p;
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
