// Typed access to the editable content in /content. Pages import from here at
// build time, so every value ends up in the static HTML. The JSON is edited
// through Pages CMS (see .pages.yml), and the field names are deliberately
// design-neutral so a future redesign can read the same files.
import siteJson from "@/content/site.json";
import metricsJson from "@/content/metrics.json";
import modulesJson from "@/content/gsp-modules.json";
import caseStudyJson from "@/content/gsp-case-study.json";
import projectsJson from "@/content/projects.json";
import aiJson from "@/content/ai-work.json";
import writingJson from "@/content/writing.json";
import workWithMeJson from "@/content/work-with-me.json";

/** The fixed status vocabulary. Keep in step with the dropdown in .pages.yml. */
export const STATUSES = ["Live", "Launching", "Rolling out", "In delivery", "In build", "Specified", "Planned"] as const;
export type Status = (typeof STATUSES)[number];

export type Part = "Designed" | "Specified" | "Led" | "Implemented" | "Hired";

/** Every section can carry an optional date, shown only when switched on. */
export type Updated = { lastUpdated?: string; showLastUpdated?: boolean };
export type Item = { title: string; description: string };
export type Metric = { value: string; label: string };
export type Figure = { image: string; alt: string; caption: string; note?: string };

export type Module = {
  id: string;
  title: string;
  description: string;
  scope: string;
  status: Status;
  myPart: Part[];
  phase?: string;
  showOnHome: boolean;
  homeOrder?: number;
  homeTitle?: string;
  homeLine?: string;
  highlightOnHome?: boolean;
};

export type Project = {
  title: string;
  organisation?: string;
  status: Status[];
  statusLabel?: string;
  highlight?: boolean;
  image?: string;
  imageShape?: "landscape" | "portrait";
  description: string;
  stack: string[];
  link?: string;
};

export type AiItem = {
  title: string;
  organisation?: string;
  status: Status;
  highlight?: boolean;
  description: string;
  stack?: string[];
  link?: string;
  image?: string;
  imageShape?: "landscape" | "portrait";
};

export const site = siteJson;
export const metrics = metricsJson;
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

const rawProjects = projectsJson as Updated & { professional?: Project[]; independent?: Project[] };
const withLists = (p: Project): Project => ({ ...p, status: p.status ?? [], stack: p.stack ?? [] });
export const projects = {
  ...rawProjects,
  professional: (rawProjects.professional ?? []).map(withLists),
  independent: (rawProjects.independent ?? []).map(withLists),
};

const rawAi = aiJson as Omit<typeof aiJson, "items"> & { items?: AiItem[] };
export const aiWork = { ...rawAi, items: rawAi.items ?? [] };
export const writing = writingJson;
export const workWithMe = workWithMeJson;

export function moduleById(id: string): Module {
  const m = gspModules.modules.find((x) => x.id === id);
  if (!m) throw new Error(`content/gsp-modules.json has no module with id "${id}"`);
  return m;
}

/** Modules flagged for the home page schedule, in their home order. */
export function homeModules(): Module[] {
  return gspModules.modules.filter((m) => m.showOnHome).sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0));
}

/** The stamp text for a project: an explicit label, or its statuses joined. */
export function projectStamp(p: Project): string {
  return p.statusLabel || p.status.join(" · ");
}

/** The link shown as plain text after a description, without the scheme. */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-08-10" to "10 Aug 2026". Fixed month names so the output never depends on the build machine's locale data. */
export function formatDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, "0")} ${MONTHS[m - 1]} ${y}`;
}
