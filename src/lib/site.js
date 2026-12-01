// Shared helpers and data for every page.
import { load as loadYaml } from "js-yaml";
import agendaRaw from "../data/agenda.yaml?raw";
import recordingsRaw from "../data/recordings.yaml?raw";

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (p = "/") => BASE + p;

export const EMAIL = "tundomatteo@gmail.com";
export const PAYPAL = "https://www.paypal.com/donate/?hosted_button_id=MVEVPQXLRNYC6";
export const CATEGORIES = ["Solo", "Chamber", "Ensemble/Orchestra", "Acousmatic", "Audiovisual", "Installation", "Live performance"];

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Plain text with [words](link) turned into links; line breaks kept.
export const md = (s) =>
  esc(s).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>').replace(/\n/g, "<br>");

// "2022-26" -> 2026, "2019-20" -> 2020, "2021" -> 2021
export const endYear = (y) => {
  const m = y && String(y).match(/^(\d{4})(?:-(\d{2,4}))?/);
  if (!m) return null;
  if (!m[2]) return +m[1];
  return m[2].length === 2 ? +(m[1].slice(0, 2) + m[2]) : +m[2];
};

// ---- works: one Markdown file per work in src/works ----
const modules = import.meta.glob("../works/*.md", { eager: true });
export const works = Object.entries(modules).map(([path, mod]) => ({
  slug: path.split("/").pop().replace(/\.md$/, ""),
  ...mod.frontmatter,
  Content: mod.Content,
  hasNotes: typeof mod.rawContent === "function" ? mod.rawContent().trim().length > 0 : true,
}));
export const workBySlug = Object.fromEntries(works.map((w) => [w.slug, w]));

// Catalogue lines, in the order of each category
export const catalogueEntries = () =>
  works
    .flatMap((w) => (w.catalogue || []).map((e) => ({ work: w, category: e.category, text: e.text || "", order: e.order ?? 999, year: e.year ?? w.year ?? null })))
    .sort((a, b) => CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) || a.order - b.order);

export const titleLink = (w) =>
  w.page ? `<a href="${url("/" + w.slug)}">${esc(w.title)}</a>` : w.link ? `<a href="${esc(w.link)}">${esc(w.title)}</a>` : esc(w.title);

// ---- agenda and recordings ----
export const agenda = loadYaml(agendaRaw).map((e, i) => ({ ...e, i }));
export const recordings = loadYaml(recordingsRaw);

// height of each mark on the agenda time line
export const weight = (t) =>
  /participation at|^Lecture|^Workshop/.test(t) ? 0.34 : /^Residency|^Recording/.test(t) ? 0.55 : /Concert/.test(t) ? 0.74 : 1;
