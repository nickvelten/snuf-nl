import Link from "next/link";
import { Article } from "@/lib/content";
import { getCategoryBySlug } from "@/lib/categories";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const category = getCategoryBySlug(article.category);
  const { title, description, image } = article.frontmatter;

  return (
    <article className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ${featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""}`}>
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <div className={`relative overflow-hidden bg-snuf-brown-light ${featured ? "h-48 md:h-full" : "h-48"}`}>
          {image ? (
            <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">{category?.icon || "🐕"}</div>
          )}
        </div>
      </Link>
      <div className="p-5">
        {category && (
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-snuf-orange/10 text-snuf-orange mb-3">{category.name}</span>
        )}
        <Link href={`/${article.category}/${article.slug}`}>
          <h3 className={`font-serif font-bold text-snuf-brown-dark group-hover:text-snuf-orange transition-colors mb-2 ${featured ? "text-xl" : "text-lg"}`}>{title}</h3>
        </Link>
        <p className="text-sm text-snuf-brown-dark/60 line-clamp-2 mb-3">{description}</p>
        <span className="text-xs text-snuf-brown/40">{article.readingTime} min leestijd</span>
      </div>
    </article>
  );
}
