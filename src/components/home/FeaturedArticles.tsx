import { getFeaturedArticles, getAllArticles } from "@/lib/content";
import { ArticleCard } from "@/components/articles/ArticleCard";

export function FeaturedArticles() {
  let articles = getFeaturedArticles();
  if (articles.length === 0) {
    articles = getAllArticles().slice(0, 3);
  }
  if (articles.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-snuf-brown-dark mb-8">Populaire artikelen</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.slice(0, 3).map((article) => (
          <ArticleCard key={`${article.category}/${article.slug}`} article={article} />
        ))}
      </div>
    </section>
  );
}
