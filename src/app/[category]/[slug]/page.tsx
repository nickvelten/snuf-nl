import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getArticle, getArticlesByCategory, getAllArticles } from "@/lib/content";
import { getCategoryBySlug, isValidCategory } from "@/lib/categories";
import { createArticleMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TableOfContents } from "@/components/ui/TableOfContents";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { mdxComponents } from "@/components/articles/MDXComponents";
import { PawDivider } from "@/components/ui/PawDivider";
import { PawLogo } from "@/components/ui/PawLogo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ category: a.category, slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { category, slug } = await params;
  if (!isValidCategory(category)) return {};
  const article = getArticle(category, slug);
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
  if (!isValidCategory(category)) notFound();
  const article = getArticle(category, slug);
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

      {/* Article hero banner */}
      <div className="relative bg-gradient-to-br from-snuf-brown-dark via-snuf-brown to-snuf-orange overflow-hidden">
        {/* Floating paws */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <PawLogo size={80} className="absolute top-[10%] right-[8%] text-white/5 animate-float" style={{ "--rotate": "15deg" } as React.CSSProperties} />
          <PawLogo size={40} className="absolute bottom-[20%] left-[5%] text-white/5 animate-float" style={{ "--rotate": "-10deg", animationDelay: "1.5s" } as React.CSSProperties} />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 pt-8 pb-16 md:pt-12 md:pb-24">
          <Breadcrumbs
            variant="dark"
            items={[
              { label: "Home", href: "/" },
              { label: cat?.name || category, href: `/${category}` },
              { label: frontmatter.title },
            ]}
          />

          <div className="mt-8 animate-fade-in">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-white/80 border border-white/10 backdrop-blur-sm mb-5">
              <span>{cat?.icon}</span>
              {cat?.name}
            </span>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-white leading-snug mb-5">
              {frontmatter.title}
            </h1>

            <p className="text-base md:text-lg text-white/60 max-w-2xl mb-6 leading-relaxed">
              {frontmatter.description}
            </p>

            {/* Author strip */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <PawLogo size={18} className="text-snuf-orange" />
              </div>
              <div>
                <div className="text-sm font-medium text-white/80">{frontmatter.author}</div>
                <div className="flex items-center gap-3 text-xs text-white/40">
                  <time dateTime={frontmatter.publishedAt}>
                    {new Date(frontmatter.publishedAt).toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}
                  </time>
                  <span>·</span>
                  <span>{readingTime} min leestijd</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Curved bottom edge */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" className="w-full" preserveAspectRatio="none">
            <path d="M0 40h1440V20C1200 0 960 0 720 10S240 40 0 20v20z" fill="var(--color-snuf-cream)" />
          </svg>
        </div>
      </div>

      {/* Article content */}
      <div className="max-w-6xl mx-auto px-4 -mt-2">
        <article>
          <div className="flex gap-12">
            {/* Main content */}
            <div className="flex-1 max-w-3xl">
              {/* Content card */}
              <div className="bg-white rounded-2xl shadow-sm border border-snuf-brown/5 p-8 md:p-12">
                <div className="prose prose-lg max-w-none prose-headings:font-heading prose-p:text-snuf-brown-dark/75 prose-p:leading-relaxed prose-li:text-snuf-brown-dark/75">
                  <MDXRemote source={content} components={mdxComponents} />
                </div>
              </div>

              {/* Tags */}
              {frontmatter.tags && frontmatter.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {frontmatter.tags.map((tag: string) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs bg-snuf-brown-light text-snuf-brown/60 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Share / info bar */}
              <div className="mt-6 p-5 bg-snuf-brown-light/50 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-snuf-orange/10 flex items-center justify-center">
                    <PawLogo size={14} className="text-snuf-orange" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-snuf-brown-dark">Vond je dit artikel nuttig?</div>
                    <div className="text-xs text-snuf-brown-dark/40">Deel het met andere hondenliefhebbers</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="sticky top-24 space-y-6">
                <TableOfContents />

                {/* Newsletter mini CTA */}
                <div className="bg-snuf-brown-dark rounded-2xl p-5 text-center">
                  <PawLogo size={24} className="text-snuf-orange mx-auto mb-3" />
                  <p className="text-white text-sm font-heading font-bold mb-2">Snuf Nieuwsbrief</p>
                  <p className="text-white/50 text-xs mb-3">Wekelijks tips in je inbox</p>
                  <form action="#">
                    <input
                      type="email"
                      placeholder="jouw@email.nl"
                      className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-snuf-orange mb-2"
                    />
                    <button type="submit" className="w-full px-3 py-2 bg-snuf-orange text-white text-xs font-semibold rounded-lg hover:bg-snuf-orange/90 transition-colors">
                      Aanmelden
                    </button>
                  </form>
                </div>
              </div>
            </aside>
          </div>
        </article>

        {/* Related articles */}
        {related.length > 0 && (
          <>
            <PawDivider />
            <ScrollReveal>
              <section className="py-8">
                <div className="mb-6">
                  <span className="text-sm font-semibold text-snuf-orange uppercase tracking-wider">Verder lezen</span>
                  <h2 className="text-2xl font-heading font-bold text-snuf-brown-dark mt-1">
                    Meer over {cat?.name?.toLowerCase()}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {related.map((a) => (
                    <ArticleCard key={`${a.category}/${a.slug}`} article={a} />
                  ))}
                </div>
              </section>
            </ScrollReveal>
          </>
        )}
      </div>
    </>
  );
}
