import Link from "next/link";
import Image from "next/image";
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
    <article
      className={`group bg-white rounded-2xl overflow-hidden card-hover border border-snuf-border ${
        featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""
      }`}
    >
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-snuf-brown-light to-snuf-cream ${
            featured ? "h-48 md:h-full" : "h-48"
          }`}
        >
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl opacity-30">
              {category?.icon || "🐕"}
            </div>
          )}
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-snuf-brown-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>

      <div className="p-6">
        {category && (
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-snuf-orange/10 text-snuf-orange mb-3">
            {category.name}
          </span>
        )}
        <Link href={`/${article.category}/${article.slug}`}>
          <h3
            className={`font-heading font-bold text-snuf-brown-dark group-hover:text-snuf-orange transition-colors duration-200 mb-2 leading-snug ${
              featured ? "text-xl" : "text-lg"
            }`}
          >
            {title}
          </h3>
        </Link>
        <p className="text-sm text-snuf-brown-dark/50 line-clamp-2 mb-4 leading-relaxed">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-snuf-brown/40 font-medium">
            {article.readingTime} min leestijd
          </span>
          <span className="text-xs text-snuf-orange font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            Lees meer →
          </span>
        </div>
      </div>
    </article>
  );
}
