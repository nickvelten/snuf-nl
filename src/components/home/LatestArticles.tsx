import Link from "next/link";
import { getAllArticles } from "@/lib/content";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function LatestArticles() {
  const articles = getAllArticles().slice(0, 6);
  if (articles.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-sm font-semibold text-snuf-orange uppercase tracking-wider">Nieuw</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark mt-2">
              Nieuwste artikelen
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-snuf-orange hover:text-snuf-brown transition-colors group"
          >
            Bekijk alles
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </ScrollReveal>
      <ArticleGrid articles={articles} columns={2} />
    </section>
  );
}
