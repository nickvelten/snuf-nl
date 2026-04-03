import { Article } from "@/lib/content";
import { ArticleCard } from "./ArticleCard";

interface ArticleGridProps {
  articles: Article[];
  columns?: 2 | 3;
}

export function ArticleGrid({ articles, columns = 3 }: ArticleGridProps) {
  return (
    <div className={`grid gap-6 ${columns === 3 ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 md:grid-cols-2"}`}>
      {articles.map((article) => (
        <ArticleCard key={`${article.category}/${article.slug}`} article={article} />
      ))}
    </div>
  );
}
