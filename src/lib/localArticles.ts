import fs from "fs";
import path from "path";
import type { LocalArticle } from "./articleTypes";

const articlesDirectory = path.join(process.cwd(), "src", "articles");

function parseFrontmatter(file: string) {
  const match = file.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!match) return { data: {} as Record<string, string>, body: file };

  const data = match[1].split("\n").reduce<Record<string, string>>((acc, line) => {
    const separator = line.indexOf(":");
    if (separator === -1) return acc;
    const key = line.slice(0, separator).trim();
    const rawValue = line.slice(separator + 1).trim();
    acc[key] = rawValue.replace(/^["']|["']$/g, "");
    return acc;
  }, {});

  return { data, body: match[2].trim() };
}

function slugFromFilename(filename: string) {
  return filename.replace(/\.md$/, "");
}

function timestampFromDate(value?: string) {
  if (!value) return 0;
  const normalized = value.replace(/\b(\d+)(st|nd|rd|th)\b/gi, "$1");
  const parsed = Date.parse(normalized);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function escapeHtml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inlineMarkdown(value: string) {
  return escapeHtml(value)
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

export function markdownToHtml(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  const html: string[] = [];
  let paragraph: string[] = [];
  let listType: "ul" | "ol" | null = null;

  function flushParagraph() {
    if (!paragraph.length) return;
    html.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
    paragraph = [];
  }

  function closeList() {
    if (!listType) return;
    html.push(`</${listType}>`);
    listType = null;
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      closeList();
      continue;
    }

    const heading = line.match(/^(#{2,4})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      closeList();
      const level = heading[1].length;
      html.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      continue;
    }

    if (line.startsWith(">")) {
      flushParagraph();
      closeList();
      html.push(`<blockquote>${inlineMarkdown(line.replace(/^>\s?/, ""))}</blockquote>`);
      continue;
    }

    const unordered = line.match(/^[-*]\s+(.+)$/);
    const ordered = line.match(/^\d+\.\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      const nextType = unordered ? "ul" : "ol";
      if (listType !== nextType) {
        closeList();
        listType = nextType;
        html.push(`<${listType}>`);
      }
      html.push(`<li>${inlineMarkdown((unordered || ordered)![1])}</li>`);
      continue;
    }

    closeList();
    paragraph.push(line);
  }

  flushParagraph();
  closeList();
  return html.join("\n");
}

export function getLocalArticles(): LocalArticle[] {
  if (!fs.existsSync(articlesDirectory)) return [];

  return fs
    .readdirSync(articlesDirectory)
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) => {
      const filePath = path.join(articlesDirectory, filename);
      const file = fs.readFileSync(filePath, "utf8");
      const { data, body } = parseFrontmatter(file);
      const slug = data.slug || slugFromFilename(filename);

      return {
        source: "local" as const,
        title: data.title || slug,
        slug,
        excerpt: data.excerpt || "",
        date: data.date || "",
        category: data.category,
        author: data.author,
        image: data.image,
        body,
        html: markdownToHtml(body),
        timestamp: timestampFromDate(data.date)
      };
    })
    .sort((a, b) => b.timestamp - a.timestamp);
}

export function getLocalArticleBySlug(slug: string) {
  return getLocalArticles().find((article) => article.slug === slug);
}
