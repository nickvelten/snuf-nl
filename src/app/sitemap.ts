import { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";
import { categories } from "@/lib/categories";
import { getAllPuppies } from "@/lib/puppies";

const BASE_URL = "https://snuf.nl";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const puppies = getAllPuppies();

  const articleUrls = articles.map((article) => ({
    url: `${BASE_URL}/${article.category}/${article.slug}`,
    lastModified: new Date(article.frontmatter.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryUrls = categories.map((cat) => ({
    url: `${BASE_URL}/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const puppyUrls = puppies.map((puppy) => ({
    url: `${BASE_URL}/marktplaats/${puppy.id}`,
    lastModified: new Date(puppy.createdAt),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/marktplaats`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.6 },
    { url: `${BASE_URL}/over`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.1 },
    ...puppyUrls,
    ...categoryUrls,
    ...articleUrls,
  ];
}
