import { getAllArticles } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createMetadata({
  title: "Blog",
  description: "Alle artikelen over honden, rassen, training, gezondheid en meer.",
  path: "/blog",
});

export default function BlogPage() {
  const articles = getAllArticles();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <div className="mt-8 mb-12">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark mb-4">Alle artikelen</h1>
        <p className="text-lg text-snuf-brown-dark/60">Het laatste hondennieuws, tips en gidsen.</p>
      </div>
      <ArticleGrid articles={articles} />
    </div>
  );
}
