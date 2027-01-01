import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { articles as articleData } from "@/content/articles";

const insightsDir = path.join(process.cwd(), "src", "content", "insights");

export interface InsightFrontmatter {
  title: string;
  description: string;
  category: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  published: boolean;
}

export interface Insight {
  slug: string;
  frontmatter: InsightFrontmatter;
  content: string;
}

export function getAllInsights(): Insight[] {
  if (!fs.existsSync(insightsDir)) return [];

  const files = fs.readdirSync(insightsDir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(insightsDir, file), "utf-8");
      const { data, content } = matter(raw);
      return {
        slug,
        frontmatter: data as InsightFrontmatter,
        content,
      };
    })
    .filter((i) => i.frontmatter.published)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.publishedAt).getTime() -
        new Date(a.frontmatter.publishedAt).getTime()
    );
}

export function getInsightBySlug(slug: string): Insight | null {
  const filePath = path.join(insightsDir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    frontmatter: data as InsightFrontmatter,
    content,
  };
}
