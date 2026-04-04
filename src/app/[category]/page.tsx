import { notFound } from "next/navigation";
import { categories, getCategoryBySlug, isValidCategory } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return {};
  return createMetadata({ title: cat.name, description: cat.description, path: `/${cat.slug}` });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!isValidCategory(category)) notFound();

  const cat = getCategoryBySlug(category)!;
  const articles = getArticlesByCategory(category);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: cat.name }]} />
      <div className="mt-8 mb-12">
        <span className="text-4xl mb-4 block">{cat.icon}</span>
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark mb-4">{cat.name}</h1>
        <p className="text-lg text-snuf-brown-dark/60 max-w-2xl">{cat.description}</p>
      </div>
      {articles.length > 0 ? (
        <ArticleGrid articles={articles} />
      ) : (
        <p className="text-snuf-brown-dark/40 text-center py-12">Hier komen binnenkort artikelen over {cat.name.toLowerCase()}.</p>
      )}
    </div>
  );
}
