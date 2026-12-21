import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  author: string;
  tags: string[];
  readingTime: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.(mdx|md)$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    const stats = readingTime(content);

    return {
      slug,
      title: String(data.title ?? slug),
      excerpt: String(data.excerpt ?? ""),
      category: String(data.category ?? "Engineering"),
      publishedAt: String(data.publishedAt ?? "2026-12-01"),
      author: String(data.author ?? "CodeNestTech Engineering Team"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      readingTime: stats.text,
    } satisfies BlogPostMeta;
  });

  return posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPostBySlug(slug: string): BlogPost | null {
  const safeSlug = slug.replace(/[^a-zA-Z0-9-_]/g, "");
  const mdxPath = path.join(BLOG_DIR, `${safeSlug}.mdx`);
  const mdPath = path.join(BLOG_DIR, `${safeSlug}.md`);
  const targetPath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;

  if (!targetPath) return null;

  const raw = fs.readFileSync(targetPath, "utf-8");
  const { data, content } = matter(raw);
  const stats = readingTime(content);

  return {
    slug: safeSlug,
    title: String(data.title ?? safeSlug),
    excerpt: String(data.excerpt ?? ""),
    category: String(data.category ?? "Engineering"),
    publishedAt: String(data.publishedAt ?? "2026-12-01"),
    author: String(data.author ?? "CodeNestTech Engineering Team"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    readingTime: stats.text,
    content,
  };
}

export function getBlogCategories(): string[] {
  const posts = getAllPosts();
  return Array.from(new Set(posts.map((p) => p.category)));
}
