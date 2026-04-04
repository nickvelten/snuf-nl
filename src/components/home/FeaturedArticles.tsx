import { getFeaturedArticles, getAllArticles } from "@/lib/content";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function FeaturedArticles() {
  let articles = getFeaturedArticles();
  if (articles.length === 0) {
    articles = getAllArticles().slice(0, 3);
  }
  if (articles.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="mb-10">
          <span className="text-sm font-semibold text-snuf-orange uppercase tracking-wider">Populair</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark mt-2">
            Meest gelezen artikelen
          </h2>
        </div>
      </ScrollReveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.slice(0, 3).map((article, i) => (
          <ScrollReveal key={`${article.category}/${article.slug}`} delay={i * 150}>
            <ArticleCard article={article} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
