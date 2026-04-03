import Link from "next/link";
import { getAllArticles } from "@/lib/content";
import { ArticleGrid } from "@/components/articles/ArticleGrid";

export function LatestArticles() {
  const articles = getAllArticles().slice(0, 6);
  if (articles.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-snuf-brown-dark">Nieuwste artikelen</h2>
        <Link href="/blog" className="text-sm font-medium text-snuf-orange hover:text-snuf-brown transition-colors">Bekijk alles →</Link>
      </div>
      <ArticleGrid articles={articles} columns={2} />
    </section>
  );
}
