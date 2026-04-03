import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { categories } from "@/lib/categories";
import { getArticle, getArticlesByCategory, getAllArticles } from "@/lib/content";
import { getCategoryBySlug } from "@/lib/categories";
import { createArticleMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TableOfContents } from "@/components/ui/TableOfContents";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { mdxComponents } from "@/components/articles/MDXComponents";
import { PawDivider } from "@/components/ui/PawDivider";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ category: a.category, slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticle(category as any, slug);
  if (!article) return {};
  const { frontmatter } = article;
  return createArticleMetadata({
    title: frontmatter.title,
    description: frontmatter.description,
    category, slug,
    image: frontmatter.image,
    publishedAt: frontmatter.publishedAt,
    updatedAt: frontmatter.updatedAt,
    author: frontmatter.author,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticle(category as any, slug);
  if (!article) notFound();

  const cat = getCategoryBySlug(category);
  const { frontmatter, content, readingTime } = article;
  const related = getArticlesByCategory(article.category).filter((a) => a.slug !== slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: frontmatter.title,
    description: frontmatter.description,
    datePublished: frontmatter.publishedAt,
    dateModified: frontmatter.updatedAt,
    author: { "@type": "Organization", name: "Snuf.nl" },
    publisher: { "@type": "Organization", name: "Snuf.nl", url: "https://snuf.nl" },
    inLanguage: "nl",
    mainEntityOfPage: `https://snuf.nl/${category}/${slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumbs items={[
          { label: "Home", href: "/" },
          { label: cat?.name || category, href: `/${category}` },
          { label: frontmatter.title },
        ]} />
        <article className="mt-8">
          <header className="max-w-3xl mb-10">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-snuf-orange/10 text-snuf-orange mb-4">{cat?.name}</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-snuf-brown-dark leading-tight mb-4">{frontmatter.title}</h1>
            <p className="text-lg text-snuf-brown-dark/60 mb-4">{frontmatter.description}</p>
            <div className="flex items-center gap-4 text-sm text-snuf-brown/50">
              <span>{frontmatter.author}</span>
              <span>·</span>
              <time dateTime={frontmatter.publishedAt}>
                {new Date(frontmatter.publishedAt).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}
              </time>
              <span>·</span>
              <span>{readingTime} min leestijd</span>
            </div>
          </header>
          <div className="flex gap-12">
            <div className="prose prose-lg max-w-3xl flex-1">
              <MDXRemote source={content} components={mdxComponents} />
            </div>
            <aside className="hidden lg:block w-64 shrink-0">
              <TableOfContents />
            </aside>
          </div>
        </article>
        {related.length > 0 && (
          <>
            <PawDivider />
            <section className="py-8">
              <h2 className="text-2xl font-serif font-bold text-snuf-brown-dark mb-6">Meer over {cat?.name?.toLowerCase()}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((a) => (
                  <ArticleCard key={`${a.category}/${a.slug}`} article={a} />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </>
  );
}
