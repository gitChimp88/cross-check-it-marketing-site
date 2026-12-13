import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const DIR = path.join(process.cwd(), "content", "blog");

// Posts with `draft: true` are hidden on the live site. They show in `npm run dev`,
// or in a build when SHOW_DRAFTS=1 is set.
const showDrafts = process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  cover?: string;
  author: string;
  readingMinutes: number;
  draft: boolean;
};

function toDate(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return v ? String(v) : "";
}

function toTags(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String);
  if (typeof v === "string" && v.trim()) return v.split(",").map((t) => t.trim());
  return [];
}

function parseFile(file: string) {
  const slug = file.replace(/\.md$/, "");
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const words = content.trim().split(/\s+/).length;
  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    date: toDate(data.date),
    description: String(data.description ?? ""),
    tags: toTags(data.tags),
    cover: data.cover ? String(data.cover) : undefined,
    author: String(data.author ?? "The Cross Check It team"),
    readingMinutes: Math.max(1, Math.round(words / 220)),
    draft: data.draft === true,
  };
  return { meta, content };
}

export function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d);
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => parseFile(f).meta)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPost(slug: string) {
  const file = `${slug}.md`;
  if (slug.startsWith("_") || !fs.existsSync(path.join(DIR, file))) return null;
  const { meta, content } = parseFile(file);
  if (meta.draft && !showDrafts) return null;
  const { html, faq } = wrapFaq(await marked.parse(content));
  return { ...meta, html, faq };
}

export type FaqItem = { question: string; answer: string };

const stripTags = (s: string) =>
  s.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

// A post section headed "## FAQ" (or "## Frequently asked questions") is put in its own box,
// and its "### question" + answer pairs are returned for FAQPage structured data.
function wrapFaq(html: string): { html: string; faq: FaqItem[] } {
  const start = html.search(/<h2[^>]*>\s*(FAQ|FAQs|Frequently asked questions)\s*<\/h2>/i);
  if (start === -1) return { html, faq: [] };
  const rest = html.slice(start);
  const next = rest.slice(1).search(/<h2[\s>]/);
  const end = next === -1 ? html.length : start + 1 + next;
  const section = html.slice(start, end);
  const faq: FaqItem[] = [];
  for (const part of section.split(/<h3[^>]*>/).slice(1)) {
    const [q, a = ""] = part.split(/<\/h3>/);
    if (stripTags(q) && stripTags(a)) faq.push({ question: stripTags(q), answer: stripTags(a) });
  }
  return { html: `${html.slice(0, start)}<section class="faq-box">${section}</section>${html.slice(end)}`, faq };
}
