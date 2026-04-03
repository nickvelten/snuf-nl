import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { CategorySlug } from "./categories";

const contentDir = path.join(process.cwd(), "src/content");

export interface ArticleFrontmatter {
  title: string;
  description: string;
  category: CategorySlug;
  tags: string[];
  image: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  featured: boolean;
}

export interface Article {
  slug: string;
  category: CategorySlug;
  frontmatter: ArticleFrontmatter;
  content: string;
  readingTime: number;
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  const categoryDir = path.join(contentDir, category);
  if (!fs.existsSync(categoryDir)) return [];

  const files = fs.readdirSync(categoryDir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(categoryDir, file), "utf-8");
      const { data, content } = matter(raw);
      const rt = readingTime(content);

      return {
        slug: file.replace(/\.mdx$/, ""),
        category,
        frontmatter: data as ArticleFrontmatter,
        content,
        readingTime: Math.ceil(rt.minutes),
      };
    })
    .sort(
      (a, b) =>
        new Date(b.frontmatter.publishedAt).getTime() -
        new Date(a.frontmatter.publishedAt).getTime()
    );
}

export function getAllArticles(): Article[] {
  const categoryDirs = fs.readdirSync(contentDir);
  const articles: Article[] = [];

  for (const dir of categoryDirs) {
    const fullPath = path.join(contentDir, dir);
    if (!fs.statSync(fullPath).isDirectory()) continue;
    const categoryArticles = getArticlesByCategory(dir as CategorySlug);
    articles.push(...categoryArticles);
  }

  return articles.sort(
    (a, b) =>
      new Date(b.frontmatter.publishedAt).getTime() -
      new Date(a.frontmatter.publishedAt).getTime()
  );
}

export function getArticle(category: CategorySlug, slug: string): Article | undefined {
  const filePath = path.join(contentDir, category, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return undefined;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const rt = readingTime(content);

  return {
    slug,
    category,
    frontmatter: data as ArticleFrontmatter,
    content,
    readingTime: Math.ceil(rt.minutes),
  };
}

export function getFeaturedArticles(): Article[] {
  return getAllArticles().filter((a) => a.frontmatter.featured);
}
