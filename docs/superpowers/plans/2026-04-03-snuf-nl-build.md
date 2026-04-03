# Snuf.nl Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build snuf.nl — a modern, SEO-optimized Dutch dog magazine website with 13 articles across 5 content pillars.

**Architecture:** Next.js 16 App Router with MDX content files. Static generation for all pages. Tailwind CSS for styling with a warm brown/cream color palette. No CMS, no database — content lives as MDX files in the repo.

**Tech Stack:** Next.js 16, TypeScript, Tailwind CSS 4, MDX (@next/mdx + gray-matter + next-mdx-remote), Vercel hosting

---

## File Structure

```
snuf-nl/
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Root layout: fonts, header, footer
│   │   ├── page.tsx                      # Homepage
│   │   ├── globals.css                   # Tailwind + custom styles
│   │   ├── over/page.tsx                 # Over Snuf
│   │   ├── contact/page.tsx              # Contact
│   │   ├── privacy/page.tsx              # Privacy
│   │   ├── blog/page.tsx                 # Alle artikelen
│   │   ├── [category]/
│   │   │   ├── page.tsx                  # Categorie-overzicht
│   │   │   └── [slug]/page.tsx           # Artikel
│   │   ├── sitemap.ts                    # Auto-generated sitemap
│   │   └── robots.ts                     # Robots.txt
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── CategoryCards.tsx
│   │   │   ├── FeaturedArticles.tsx
│   │   │   ├── DidYouKnow.tsx
│   │   │   ├── LatestArticles.tsx
│   │   │   └── NewsletterCTA.tsx
│   │   ├── articles/
│   │   │   ├── ArticleCard.tsx
│   │   │   ├── ArticleGrid.tsx
│   │   │   └── MDXComponents.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Tag.tsx
│   │       ├── Breadcrumbs.tsx
│   │       ├── PawDivider.tsx
│   │       ├── CalloutBox.tsx
│   │       └── TableOfContents.tsx
│   ├── lib/
│   │   ├── content.ts                    # MDX loading, parsing, sorting
│   │   ├── metadata.ts                   # SEO helpers
│   │   └── categories.ts                 # Category definitions + metadata
│   └── content/
│       ├── hondenrassen/
│       │   ├── populairste-hondenrassen-nederland.mdx
│       │   ├── kleine-hondenrassen.mdx
│       │   └── hypoallergene-honden.mdx
│       ├── training/
│       │   ├── puppy-opvoeden-complete-gids.mdx
│       │   ├── hond-blaffen-afleren.mdx
│       │   └── hond-alleen-thuis-laten.mdx
│       ├── gezondheid/
│       │   ├── beste-hondenvoer.mdx
│       │   ├── vaccinaties-hond.mdx
│       │   └── veelvoorkomende-ziektes-honden.mdx
│       ├── hondenleven/
│       │   ├── vakantie-met-hond-nederland.mdx
│       │   └── kosten-hond-per-maand.mdx
│       └── puppys/
│           ├── puppy-kopen-waar-op-letten.mdx
│           └── puppy-checklist.mdx
├── public/
│   └── images/ (placeholder structure)
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
├── package.json
└── .gitignore
```

---

### Task 1: Project Setup & Configuration

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `src/app/globals.css`, `.gitignore`

- [ ] **Step 1: Initialize Next.js project**

```bash
cd /Users/nickvelten/Projects/snuf-nl
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes
```

Expected: Next.js project created with App Router, TypeScript, Tailwind.

- [ ] **Step 2: Install MDX dependencies**

```bash
cd /Users/nickvelten/Projects/snuf-nl
npm install gray-matter next-mdx-remote reading-time
```

- [ ] **Step 3: Configure next.config.ts**

Replace `next.config.ts` with:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
```

- [ ] **Step 4: Configure Tailwind with Snuf theme**

Replace `tailwind.config.ts` with:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        snuf: {
          brown: "#8B5E3C",
          "brown-dark": "#3D2B1F",
          "brown-light": "#F5E6D3",
          cream: "#FFF8F0",
          orange: "#E8883C",
          green: "#5A7247",
        },
      },
      fontFamily: {
        serif: ["Fraunces", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 5: Set up global styles**

Replace `src/app/globals.css` with:

```css
@import "tailwindcss";

@theme {
  --color-snuf-brown: #8B5E3C;
  --color-snuf-brown-dark: #3D2B1F;
  --color-snuf-brown-light: #F5E6D3;
  --color-snuf-cream: #FFF8F0;
  --color-snuf-orange: #E8883C;
  --color-snuf-green: #5A7247;

  --font-serif: "Fraunces", Georgia, serif;
  --font-sans: "DM Sans", system-ui, sans-serif;
}

body {
  background-color: var(--color-snuf-cream);
  color: var(--color-snuf-brown-dark);
  font-family: var(--font-sans);
}

::selection {
  background-color: var(--color-snuf-brown-light);
  color: var(--color-snuf-brown-dark);
}

/* Smooth scroll */
html {
  scroll-behavior: smooth;
}

/* MDX content styling */
.prose h2 {
  color: var(--color-snuf-brown);
  font-family: var(--font-serif);
  margin-top: 2em;
  margin-bottom: 0.75em;
}

.prose h3 {
  color: var(--color-snuf-brown-dark);
  font-family: var(--font-serif);
  margin-top: 1.5em;
  margin-bottom: 0.5em;
}

.prose a {
  color: var(--color-snuf-orange);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.prose a:hover {
  color: var(--color-snuf-brown);
}

.prose img {
  border-radius: 12px;
}

.prose blockquote {
  border-left-color: var(--color-snuf-orange);
  background-color: var(--color-snuf-brown-light);
  padding: 1rem 1.5rem;
  border-radius: 0 12px 12px 0;
}

.prose ul li::marker {
  color: var(--color-snuf-orange);
}

.prose ol li::marker {
  color: var(--color-snuf-orange);
}
```

- [ ] **Step 6: Initialize git repo and commit**

```bash
cd /Users/nickvelten/Projects/snuf-nl
git init
git add .
git commit -m "chore: initial Next.js 16 project setup with Tailwind and MDX deps"
```

---

### Task 2: Content Library (`src/lib/`)

**Files:**
- Create: `src/lib/categories.ts`, `src/lib/content.ts`, `src/lib/metadata.ts`

- [ ] **Step 1: Create categories definition**

Create `src/lib/categories.ts`:

```ts
export type CategorySlug =
  | "hondenrassen"
  | "training"
  | "gezondheid"
  | "hondenleven"
  | "puppys";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export const categories: Category[] = [
  {
    slug: "hondenrassen",
    name: "Hondenrassen",
    description:
      "Ontdek alles over de populairste hondenrassen. Van karakter tot verzorging.",
    icon: "🐕",
    color: "snuf-brown",
  },
  {
    slug: "training",
    name: "Training & Opvoeding",
    description:
      "Praktische tips en stap-voor-stap gidsen om je hond op te voeden.",
    icon: "🎓",
    color: "snuf-orange",
  },
  {
    slug: "gezondheid",
    name: "Gezondheid & Voeding",
    description:
      "Betrouwbaar advies over gezondheid, voeding en verzorging van je hond.",
    icon: "❤️",
    color: "snuf-green",
  },
  {
    slug: "hondenleven",
    name: "Hondenleven",
    description:
      "Inspiratie, lifestyle en alles wat het leven met een hond leuker maakt.",
    icon: "🏡",
    color: "snuf-brown",
  },
  {
    slug: "puppys",
    name: "Puppy's",
    description:
      "Alles wat je moet weten als je een puppy wilt kopen of net hebt.",
    icon: "🐶",
    color: "snuf-orange",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function isValidCategory(slug: string): slug is CategorySlug {
  return categories.some((c) => c.slug === slug);
}
```

- [ ] **Step 2: Create content loading library**

Create `src/lib/content.ts`:

```ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { CategorySlug } from "./categories";

const contentDir = path.join(process.cwd(), "src/content");

export interface ArticleFrontmatter {
  title: string;
  description: string;
  category: CategorySlug;
  tags: string[];
  image: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  featured: boolean;
}

export interface Article {
  slug: string;
  category: CategorySlug;
  frontmatter: ArticleFrontmatter;
  content: string;
  readingTime: number;
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  const categoryDir = path.join(contentDir, category);
  if (!fs.existsSync(categoryDir)) return [];

  const files = fs.readdirSync(categoryDir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(categoryDir, file), "utf-8");
      const { data, content } = matter(raw);
      const rt = readingTime(content);

      return {
        slug: file.replace(/\.mdx$/, ""),
        category,
        frontmatter: data as ArticleFrontmatter,
        content,
        readingTime: Math.ceil(rt.minutes),
      };
    })
    .sort(
      (a, b) =>
        new Date(b.frontmatter.publishedAt).getTime() -
        new Date(a.frontmatter.publishedAt).getTime()
    );
}

export function getAllArticles(): Article[] {
  const categoryDirs = fs.readdirSync(contentDir);
  const articles: Article[] = [];

  for (const dir of categoryDirs) {
    const fullPath = path.join(contentDir, dir);
    if (!fs.statSync(fullPath).isDirectory()) continue;

    const categoryArticles = getArticlesByCategory(dir as CategorySlug);
    articles.push(...categoryArticles);
  }

  return articles.sort(
    (a, b) =>
      new Date(b.frontmatter.publishedAt).getTime() -
      new Date(a.frontmatter.publishedAt).getTime()
  );
}

export function getArticle(
  category: CategorySlug,
  slug: string
): Article | undefined {
  const filePath = path.join(contentDir, category, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return undefined;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  const rt = readingTime(content);

  return {
    slug,
    category,
    frontmatter: data as ArticleFrontmatter,
    content,
    readingTime: Math.ceil(rt.minutes),
  };
}

export function getFeaturedArticles(): Article[] {
  return getAllArticles().filter((a) => a.frontmatter.featured);
}
```

- [ ] **Step 3: Create metadata helpers**

Create `src/lib/metadata.ts`:

```ts
import { Metadata } from "next";

const SITE_NAME = "Snuf.nl";
const SITE_URL = "https://snuf.nl";
const SITE_DESCRIPTION =
  "Dé hondenwebsite van Nederland. Alles over hondenrassen, training, gezondheid, voeding en het leven met een hond.";

export function createMetadata({
  title,
  description,
  path = "",
  image,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const fullDescription = description || SITE_DESCRIPTION;
  const url = `${SITE_URL}${path}`;

  return {
    title: fullTitle,
    description: fullDescription,
    openGraph: {
      title: fullTitle,
      description: fullDescription,
      url,
      siteName: SITE_NAME,
      locale: "nl_NL",
      type: "website",
      ...(image && { images: [{ url: image, width: 1200, height: 630 }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: fullDescription,
      ...(image && { images: [image] }),
    },
    alternates: {
      canonical: url,
    },
  };
}

export function createArticleMetadata({
  title,
  description,
  category,
  slug,
  image,
  publishedAt,
  updatedAt,
  author,
}: {
  title: string;
  description: string;
  category: string;
  slug: string;
  image?: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
}): Metadata {
  return {
    ...createMetadata({
      title,
      description,
      path: `/${category}/${slug}`,
      image,
    }),
    other: {
      "article:published_time": publishedAt,
      "article:modified_time": updatedAt,
      "article:author": author,
    },
  };
}

export { SITE_NAME, SITE_URL, SITE_DESCRIPTION };
```

- [ ] **Step 4: Commit**

```bash
git add src/lib/
git commit -m "feat: add content library, categories, and SEO metadata helpers"
```

---

### Task 3: UI Components

**Files:**
- Create: `src/components/ui/Button.tsx`, `Tag.tsx`, `Breadcrumbs.tsx`, `PawDivider.tsx`, `CalloutBox.tsx`, `TableOfContents.tsx`

- [ ] **Step 1: Create Button component**

Create `src/components/ui/Button.tsx`:

```tsx
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-snuf-orange text-white hover:bg-snuf-brown transition-colors",
  secondary:
    "border-2 border-snuf-brown text-snuf-brown hover:bg-snuf-brown hover:text-white transition-colors",
  ghost:
    "text-snuf-brown hover:text-snuf-orange transition-colors",
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const styles = `inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={styles}>
      {children}
    </button>
  );
}
```

- [ ] **Step 2: Create Tag component**

Create `src/components/ui/Tag.tsx`:

```tsx
import Link from "next/link";

interface TagProps {
  children: React.ReactNode;
  href?: string;
  color?: string;
}

export function Tag({ children, href, color = "snuf-orange" }: TagProps) {
  const styles = `inline-block px-3 py-1 rounded-full text-xs font-semibold bg-${color}/10 text-${color}`;

  if (href) {
    return (
      <Link href={href} className={`${styles} hover:bg-${color}/20 transition-colors`}>
        {children}
      </Link>
    );
  }

  return <span className={styles}>{children}</span>;
}
```

- [ ] **Step 3: Create Breadcrumbs component**

Create `src/components/ui/Breadcrumbs.tsx`:

```tsx
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      ...(item.href && { item: `https://snuf.nl${item.href}` }),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-snuf-brown/60">
        <ol className="flex items-center gap-2">
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-snuf-orange transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-snuf-brown-dark">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
```

- [ ] **Step 4: Create PawDivider component**

Create `src/components/ui/PawDivider.tsx`:

```tsx
export function PawDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-8" aria-hidden="true">
      <div className="h-px flex-1 bg-snuf-brown-light" />
      <span className="text-snuf-brown/30 text-xl">🐾</span>
      <div className="h-px flex-1 bg-snuf-brown-light" />
    </div>
  );
}
```

- [ ] **Step 5: Create CalloutBox component**

Create `src/components/ui/CalloutBox.tsx`:

```tsx
type CalloutType = "tip" | "warning" | "info";

interface CalloutBoxProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

const calloutStyles: Record<CalloutType, { bg: string; border: string; icon: string }> = {
  tip: { bg: "bg-snuf-green/5", border: "border-snuf-green", icon: "💡" },
  warning: { bg: "bg-snuf-orange/5", border: "border-snuf-orange", icon: "⚠️" },
  info: { bg: "bg-snuf-brown/5", border: "border-snuf-brown", icon: "ℹ️" },
};

export function CalloutBox({ type = "tip", title, children }: CalloutBoxProps) {
  const styles = calloutStyles[type];

  return (
    <div className={`${styles.bg} border-l-4 ${styles.border} rounded-r-xl p-4 my-6`}>
      {title && (
        <p className="font-semibold mb-1">
          <span className="mr-2">{styles.icon}</span>
          {title}
        </p>
      )}
      <div className="text-snuf-brown-dark/80">{children}</div>
    </div>
  );
}
```

- [ ] **Step 6: Create TableOfContents component**

Create `src/components/ui/TableOfContents.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";

interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const article = document.querySelector("article");
    if (!article) return;

    const elements = article.querySelectorAll("h2, h3");
    const items: TOCItem[] = Array.from(elements).map((el) => ({
      id: el.id,
      text: el.textContent || "",
      level: el.tagName === "H2" ? 2 : 3,
    }));
    setHeadings(items);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-80px 0px -80% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav className="hidden lg:block sticky top-24" aria-label="Inhoudsopgave">
      <h4 className="font-serif font-bold text-snuf-brown mb-3 text-sm uppercase tracking-wide">
        Inhoudsopgave
      </h4>
      <ul className="space-y-2 text-sm">
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? "ml-4" : ""}>
            <a
              href={`#${heading.id}`}
              className={`block py-0.5 transition-colors ${
                activeId === heading.id
                  ? "text-snuf-orange font-medium"
                  : "text-snuf-brown/60 hover:text-snuf-brown"
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add UI components — Button, Tag, Breadcrumbs, PawDivider, CalloutBox, ToC"
```

---

### Task 4: Layout Components (Header, Footer, MobileMenu)

**Files:**
- Create: `src/components/layout/Header.tsx`, `Footer.tsx`, `MobileMenu.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create MobileMenu component**

Create `src/components/layout/MobileMenu.tsx`:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { categories } from "@/lib/categories";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-snuf-brown-dark"
        aria-label={isOpen ? "Menu sluiten" : "Menu openen"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-snuf-brown-light z-50">
          <nav className="py-4 px-6">
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="flex items-center gap-3 py-2 text-snuf-brown-dark hover:text-snuf-orange transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{cat.icon}</span>
                    <span className="font-medium">{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-snuf-brown-light">
                <Link
                  href="/blog"
                  className="flex items-center gap-3 py-2 text-snuf-brown-dark hover:text-snuf-orange transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <span>📝</span>
                  <span className="font-medium">Blog</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create Header component**

Create `src/components/layout/Header.tsx`:

```tsx
import Link from "next/link";
import { categories } from "@/lib/categories";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-snuf-brown-light">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl" aria-hidden="true">🐾</span>
          <span className="text-2xl font-serif font-bold text-snuf-brown-dark group-hover:text-snuf-brown transition-colors">
            Snuf
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Hoofdnavigatie">
          <ul className="flex items-center gap-6">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/${cat.slug}`}
                  className="text-sm font-medium text-snuf-brown-dark/70 hover:text-snuf-orange transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                className="text-sm font-medium text-snuf-brown-dark/70 hover:text-snuf-orange transition-colors"
              >
                Blog
              </Link>
            </li>
          </ul>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
```

- [ ] **Step 3: Create Footer component**

Create `src/components/layout/Footer.tsx`:

```tsx
import Link from "next/link";
import { categories } from "@/lib/categories";

export function Footer() {
  return (
    <footer className="bg-snuf-brown-dark text-white/80 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🐾</span>
              <span className="text-2xl font-serif font-bold text-white">Snuf</span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              Dé hondenwebsite van Nederland. Alles over hondenrassen, training,
              gezondheid en het leven met een hond.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif font-bold text-white mb-4">Categorieën</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="text-sm text-white/60 hover:text-snuf-orange transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif font-bold text-white mb-4">Snuf</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/over" className="text-sm text-white/60 hover:text-snuf-orange transition-colors">
                  Over Snuf
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-white/60 hover:text-snuf-orange transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-white/60 hover:text-snuf-orange transition-colors">
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Snuf.nl — Met ❤️ gemaakt voor hondenliefhebbers
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Update root layout**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/lib/metadata";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Dé hondenwebsite van Nederland`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: SITE_NAME,
    locale: "nl_NL",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "nl",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/ src/app/layout.tsx
git commit -m "feat: add Header, Footer, MobileMenu and root layout with fonts"
```

---

### Task 5: Article Components

**Files:**
- Create: `src/components/articles/ArticleCard.tsx`, `ArticleGrid.tsx`, `MDXComponents.tsx`

- [ ] **Step 1: Create ArticleCard component**

Create `src/components/articles/ArticleCard.tsx`:

```tsx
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
    <article
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow ${
        featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""
      }`}
    >
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <div
          className={`relative overflow-hidden bg-snuf-brown-light ${
            featured ? "h-48 md:h-full" : "h-48"
          }`}
        >
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">
              {category?.icon || "🐕"}
            </div>
          )}
        </div>
      </Link>

      <div className="p-5">
        {category && (
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-snuf-orange/10 text-snuf-orange mb-3">
            {category.name}
          </span>
        )}
        <Link href={`/${article.category}/${article.slug}`}>
          <h3
            className={`font-serif font-bold text-snuf-brown-dark group-hover:text-snuf-orange transition-colors mb-2 ${
              featured ? "text-xl" : "text-lg"
            }`}
          >
            {title}
          </h3>
        </Link>
        <p className="text-sm text-snuf-brown-dark/60 line-clamp-2 mb-3">
          {description}
        </p>
        <span className="text-xs text-snuf-brown/40">
          {article.readingTime} min leestijd
        </span>
      </div>
    </article>
  );
}
```

- [ ] **Step 2: Create ArticleGrid component**

Create `src/components/articles/ArticleGrid.tsx`:

```tsx
import { Article } from "@/lib/content";
import { ArticleCard } from "./ArticleCard";

interface ArticleGridProps {
  articles: Article[];
  columns?: 2 | 3;
}

export function ArticleGrid({ articles, columns = 3 }: ArticleGridProps) {
  return (
    <div
      className={`grid gap-6 ${
        columns === 3
          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1 md:grid-cols-2"
      }`}
    >
      {articles.map((article) => (
        <ArticleCard key={`${article.category}/${article.slug}`} article={article} />
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Create MDXComponents for article rendering**

Create `src/components/articles/MDXComponents.tsx`:

```tsx
import { CalloutBox } from "@/components/ui/CalloutBox";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const mdxComponents = {
  h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 id={slugify(String(children))} {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 id={slugify(String(children))} {...props}>
      {children}
    </h3>
  ),
  CalloutBox,
};
```

- [ ] **Step 4: Commit**

```bash
git add src/components/articles/
git commit -m "feat: add ArticleCard, ArticleGrid, and MDX components"
```

---

### Task 6: Homepage Components & Page

**Files:**
- Create: `src/components/home/Hero.tsx`, `CategoryCards.tsx`, `FeaturedArticles.tsx`, `DidYouKnow.tsx`, `LatestArticles.tsx`, `NewsletterCTA.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create Hero component**

Create `src/components/home/Hero.tsx`:

```tsx
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-snuf-brown-light via-snuf-cream to-snuf-cream">
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-snuf-brown-dark leading-tight mb-6">
            Alles over honden.{" "}
            <span className="text-snuf-orange">Van ras tot opvoeding.</span>
          </h1>
          <p className="text-lg md:text-xl text-snuf-brown-dark/70 mb-8">
            Dé hondenwebsite van Nederland. Ontdek hondenrassen, leer je hond
            opvoeden en vind alles over gezondheid, voeding en het leven met een
            hond.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/hondenrassen">Ontdek hondenrassen</Button>
            <Button href="/puppys" variant="secondary">
              Puppy gids
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative paw prints */}
      <div className="absolute top-10 right-10 text-6xl opacity-10 rotate-12 hidden md:block" aria-hidden="true">
        🐾
      </div>
      <div className="absolute bottom-10 right-32 text-4xl opacity-10 -rotate-12 hidden md:block" aria-hidden="true">
        🐾
      </div>
      <div className="absolute top-32 right-48 text-3xl opacity-5 rotate-45 hidden lg:block" aria-hidden="true">
        🐾
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create CategoryCards component**

Create `src/components/home/CategoryCards.tsx`:

```tsx
import Link from "next/link";
import { categories } from "@/lib/categories";

export function CategoryCards() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-snuf-brown-dark text-center mb-10">
        Ontdek Snuf
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/${cat.slug}`}
            className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
          >
            <span className="text-3xl mb-3 block">{cat.icon}</span>
            <h3 className="font-serif font-bold text-snuf-brown-dark group-hover:text-snuf-orange transition-colors text-sm">
              {cat.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create FeaturedArticles component**

Create `src/components/home/FeaturedArticles.tsx`:

```tsx
import { getFeaturedArticles, getAllArticles } from "@/lib/content";
import { ArticleCard } from "@/components/articles/ArticleCard";

export function FeaturedArticles() {
  let articles = getFeaturedArticles();
  // Fall back to latest 3 if none are featured
  if (articles.length === 0) {
    articles = getAllArticles().slice(0, 3);
  }

  if (articles.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-snuf-brown-dark mb-8">
        Populaire artikelen
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.slice(0, 3).map((article) => (
          <ArticleCard key={`${article.category}/${article.slug}`} article={article} />
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create DidYouKnow component**

Create `src/components/home/DidYouKnow.tsx`:

```tsx
const facts = [
  "Een hond heeft 300 miljoen geurreceptoren. Mensen hebben er maar 6 miljoen.",
  "Honden kunnen tot 250 woorden en gebaren leren begrijpen.",
  "De neus van elke hond is uniek, net als een menselijke vingerafdruk.",
  "Honden dromen net als mensen — je ziet ze soms bewegen in hun slaap.",
  "Een jaar in hondenjaren is niet altijd 7 mensenjaren. Het hangt af van het ras.",
  "Honden kunnen emoties van mensen herkennen aan gezichtsuitdrukkingen.",
  "De Basenji is het enige hondenras dat niet blaft, maar jodelt.",
  "Greyhounds kunnen snelheden tot 72 km/u bereiken.",
  "Honden hebben drie oogleden: een bovenste, een onderste en een derde dat het oog vochtig houdt.",
  "De oudste hond ooit werd 31 jaar en 165 dagen oud.",
];

export function DidYouKnow() {
  // Pick a random fact based on the day
  const dayIndex = new Date().getDate() % facts.length;
  const fact = facts[dayIndex];

  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-snuf-brown-light rounded-2xl p-8 text-center relative overflow-hidden">
        {/* Decorative paw pattern */}
        <div className="absolute inset-0 opacity-5" aria-hidden="true">
          <div className="absolute top-2 left-8 text-3xl rotate-12">🐾</div>
          <div className="absolute bottom-4 right-12 text-2xl -rotate-6">🐾</div>
          <div className="absolute top-8 right-24 text-xl rotate-45">🐾</div>
        </div>

        <span className="text-3xl mb-4 block">🐾</span>
        <h3 className="font-serif font-bold text-snuf-brown-dark text-lg mb-3">
          Wist je dat...
        </h3>
        <p className="text-snuf-brown-dark/70 max-w-lg mx-auto leading-relaxed">
          {fact}
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Create LatestArticles component**

Create `src/components/home/LatestArticles.tsx`:

```tsx
import Link from "next/link";
import { getAllArticles } from "@/lib/content";
import { ArticleGrid } from "@/components/articles/ArticleGrid";

export function LatestArticles() {
  const articles = getAllArticles().slice(0, 6);

  if (articles.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-snuf-brown-dark">
          Nieuwste artikelen
        </h2>
        <Link
          href="/blog"
          className="text-sm font-medium text-snuf-orange hover:text-snuf-brown transition-colors"
        >
          Bekijk alles →
        </Link>
      </div>
      <ArticleGrid articles={articles} columns={2} />
    </section>
  );
}
```

- [ ] **Step 6: Create NewsletterCTA component**

Create `src/components/home/NewsletterCTA.tsx`:

```tsx
export function NewsletterCTA() {
  return (
    <section className="bg-snuf-brown text-white py-16 mt-16">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <span className="text-3xl mb-4 block">📬</span>
        <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">
          Blijf op de hoogte!
        </h2>
        <p className="text-white/70 mb-8">
          Ontvang het laatste hondennieuws, tips en artikelen direct in je
          inbox. Geen spam, beloofd.
        </p>
        <form
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="jouw@email.nl"
            className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-snuf-orange"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-semibold rounded-xl transition-colors"
          >
            Aanmelden
          </button>
        </form>
        <p className="text-xs text-white/40 mt-4">
          Je kunt je altijd weer uitschrijven.
        </p>
      </div>
    </section>
  );
}
```

- [ ] **Step 7: Build the homepage**

Replace `src/app/page.tsx` with:

```tsx
import { Hero } from "@/components/home/Hero";
import { CategoryCards } from "@/components/home/CategoryCards";
import { FeaturedArticles } from "@/components/home/FeaturedArticles";
import { DidYouKnow } from "@/components/home/DidYouKnow";
import { LatestArticles } from "@/components/home/LatestArticles";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";
import { PawDivider } from "@/components/ui/PawDivider";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryCards />
      <PawDivider />
      <FeaturedArticles />
      <DidYouKnow />
      <LatestArticles />
      <NewsletterCTA />
    </>
  );
}
```

- [ ] **Step 8: Commit**

```bash
git add src/components/home/ src/app/page.tsx
git commit -m "feat: build homepage with Hero, CategoryCards, FeaturedArticles, DidYouKnow, Newsletter"
```

---

### Task 7: Category & Article Pages

**Files:**
- Create: `src/app/[category]/page.tsx`, `src/app/[category]/[slug]/page.tsx`, `src/app/blog/page.tsx`

- [ ] **Step 1: Create category overview page**

Create `src/app/[category]/page.tsx`:

```tsx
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
  return createMetadata({
    title: cat.name,
    description: cat.description,
    path: `/${cat.slug}`,
  });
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
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-snuf-brown-dark mb-4">
          {cat.name}
        </h1>
        <p className="text-lg text-snuf-brown-dark/60 max-w-2xl">
          {cat.description}
        </p>
      </div>

      {articles.length > 0 ? (
        <ArticleGrid articles={articles} />
      ) : (
        <p className="text-snuf-brown-dark/40 text-center py-12">
          Hier komen binnenkort artikelen over {cat.name.toLowerCase()}.
        </p>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create article detail page**

Create `src/app/[category]/[slug]/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { categories } from "@/lib/categories";
import {
  getArticle,
  getArticlesByCategory,
  getAllArticles,
} from "@/lib/content";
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
  return articles.map((a) => ({
    category: a.category,
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticle(category as any, slug);
  if (!article) return {};
  const { frontmatter } = article;
  return createArticleMetadata({
    title: frontmatter.title,
    description: frontmatter.description,
    category,
    slug,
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

  // Get related articles (same category, excluding current)
  const related = getArticlesByCategory(article.category)
    .filter((a) => a.slug !== slug)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: frontmatter.title,
    description: frontmatter.description,
    datePublished: frontmatter.publishedAt,
    dateModified: frontmatter.updatedAt,
    author: { "@type": "Organization", name: "Snuf.nl" },
    publisher: {
      "@type": "Organization",
      name: "Snuf.nl",
      url: "https://snuf.nl",
    },
    inLanguage: "nl",
    mainEntityOfPage: `https://snuf.nl/${category}/${slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: cat?.name || category, href: `/${category}` },
            { label: frontmatter.title },
          ]}
        />

        <article className="mt-8">
          {/* Article header */}
          <header className="max-w-3xl mb-10">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-snuf-orange/10 text-snuf-orange mb-4">
              {cat?.name}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-snuf-brown-dark leading-tight mb-4">
              {frontmatter.title}
            </h1>
            <p className="text-lg text-snuf-brown-dark/60 mb-4">
              {frontmatter.description}
            </p>
            <div className="flex items-center gap-4 text-sm text-snuf-brown/50">
              <span>{frontmatter.author}</span>
              <span>·</span>
              <time dateTime={frontmatter.publishedAt}>
                {new Date(frontmatter.publishedAt).toLocaleDateString("nl-NL", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
              <span>·</span>
              <span>{readingTime} min leestijd</span>
            </div>
          </header>

          {/* Content + TOC */}
          <div className="flex gap-12">
            <div className="prose prose-lg max-w-3xl flex-1">
              <MDXRemote source={content} components={mdxComponents} />
            </div>
            <aside className="hidden lg:block w-64 shrink-0">
              <TableOfContents />
            </aside>
          </div>
        </article>

        {/* Related articles */}
        {related.length > 0 && (
          <>
            <PawDivider />
            <section className="py-8">
              <h2 className="text-2xl font-serif font-bold text-snuf-brown-dark mb-6">
                Meer over {cat?.name?.toLowerCase()}
              </h2>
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
```

- [ ] **Step 3: Create blog overview page**

Create `src/app/blog/page.tsx`:

```tsx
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
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-snuf-brown-dark mb-4">
          Alle artikelen
        </h1>
        <p className="text-lg text-snuf-brown-dark/60">
          Het laatste hondennieuws, tips en gidsen.
        </p>
      </div>

      <ArticleGrid articles={articles} />
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/app/\[category\]/ src/app/blog/
git commit -m "feat: add category overview, article detail, and blog pages"
```

---

### Task 8: Static Pages (Over, Contact, Privacy)

**Files:**
- Create: `src/app/over/page.tsx`, `src/app/contact/page.tsx`, `src/app/privacy/page.tsx`

- [ ] **Step 1: Create Over Snuf page**

Create `src/app/over/page.tsx`:

```tsx
import { createMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createMetadata({
  title: "Over Snuf",
  description: "Leer meer over Snuf.nl — dé hondenwebsite van Nederland.",
  path: "/over",
});

export default function OverPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Over Snuf" }]} />

      <article className="mt-8 prose prose-lg">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-snuf-brown-dark">
          Over Snuf
        </h1>

        <p>
          Welkom bij <strong>Snuf.nl</strong> — dé hondenwebsite van Nederland.
          Of je nu al jaren een trotse hondenbezitter bent, net een puppy hebt
          gehaald, of droomt over je eerste viervoeter: bij Snuf ben je aan het
          juiste adres.
        </p>

        <h2>Onze missie</h2>
        <p>
          We geloven dat elke hond een geweldig leven verdient en dat begint bij
          goed geïnformeerde baasjes. Daarom bieden we betrouwbare, toegankelijke
          informatie over alles wat met honden te maken heeft: van het kiezen van
          het juiste ras tot het opvoeden, voeden en gezond houden van je
          trouwe viervoeter.
        </p>

        <h2>Wat je bij ons vindt</h2>
        <ul>
          <li>
            <strong>Hondenrassen</strong> — uitgebreide profielen van populaire
            en minder bekende rassen
          </li>
          <li>
            <strong>Training &amp; Opvoeding</strong> — praktische tips en
            stap-voor-stap gidsen
          </li>
          <li>
            <strong>Gezondheid &amp; Voeding</strong> — betrouwbaar advies over
            de gezondheid van je hond
          </li>
          <li>
            <strong>Hondenleven</strong> — inspiratie en lifestyle voor jou en je
            hond
          </li>
          <li>
            <strong>Puppy&apos;s</strong> — alles voor (toekomstige)
            puppybezitters
          </li>
        </ul>

        <h2>Waarom &quot;Snuf&quot;?</h2>
        <p>
          Snuffelen is wat honden het beste doen — de wereld ontdekken met hun
          neus. Net zoals honden nieuwsgierig hun omgeving verkennen, willen wij
          dat jij alles ontdekt wat je moet weten over het leven met een hond.
          Snuf staat voor nieuwsgierigheid, ontdekking en de pure vreugde van
          honden.
        </p>
      </article>
    </div>
  );
}
```

- [ ] **Step 2: Create Contact page**

Create `src/app/contact/page.tsx`:

```tsx
import { createMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createMetadata({
  title: "Contact",
  description: "Neem contact op met Snuf.nl.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

      <div className="mt-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-snuf-brown-dark mb-4">
          Contact
        </h1>
        <p className="text-lg text-snuf-brown-dark/60 mb-8">
          Heb je een vraag, suggestie of wil je samenwerken? Neem gerust contact
          met ons op.
        </p>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-snuf-brown-dark mb-2">
              Naam
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full px-4 py-3 rounded-xl border border-snuf-brown-light bg-white focus:outline-none focus:ring-2 focus:ring-snuf-orange focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-snuf-brown-dark mb-2">
              E-mailadres
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 rounded-xl border border-snuf-brown-light bg-white focus:outline-none focus:ring-2 focus:ring-snuf-orange focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-snuf-brown-dark mb-2">
              Bericht
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full px-4 py-3 rounded-xl border border-snuf-brown-light bg-white focus:outline-none focus:ring-2 focus:ring-snuf-orange focus:border-transparent resize-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-semibold rounded-xl transition-colors"
          >
            Verstuur bericht
          </button>
        </form>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create Privacy page**

Create `src/app/privacy/page.tsx`:

```tsx
import { createMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createMetadata({
  title: "Privacy & Disclaimer",
  description: "Privacybeleid en disclaimer van Snuf.nl.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Privacy & Disclaimer" }]}
      />

      <article className="mt-8 prose prose-lg">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-snuf-brown-dark">
          Privacy &amp; Disclaimer
        </h1>

        <h2>Privacybeleid</h2>
        <p>
          Snuf.nl respecteert de privacy van alle bezoekers van de website. We
          verzamelen alleen gegevens die je vrijwillig aan ons verstrekt, zoals
          via het contactformulier of de nieuwsbrief.
        </p>

        <h3>Welke gegevens verzamelen we?</h3>
        <ul>
          <li>Naam en e-mailadres (bij contact of nieuwsbrief aanmelding)</li>
          <li>Anonieme gebruiksstatistieken via analytics</li>
        </ul>

        <h3>Waarvoor gebruiken we je gegevens?</h3>
        <ul>
          <li>Om je vraag te beantwoorden</li>
          <li>Om je de nieuwsbrief te sturen (alleen als je je aanmeldt)</li>
          <li>Om de website te verbeteren</li>
        </ul>

        <h2>Cookies</h2>
        <p>
          Snuf.nl kan gebruik maken van cookies om de website goed te laten
          functioneren en om anonieme statistieken bij te houden.
        </p>

        <h2>Disclaimer</h2>
        <p>
          De informatie op Snuf.nl is met zorg samengesteld, maar vervangt nooit
          het advies van een dierenarts of gediplomeerd hondentrainer. Bij
          gezondheidsproblemen of gedragsproblemen raden we altijd aan om een
          professional te raadplegen.
        </p>
        <p>
          Snuf.nl is niet aansprakelijk voor schade die voortvloeit uit het
          gebruik van de informatie op deze website.
        </p>

        <h2>Contact</h2>
        <p>
          Heb je vragen over ons privacybeleid? Neem dan{" "}
          <a href="/contact">contact</a> met ons op.
        </p>
      </article>
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/app/over/ src/app/contact/ src/app/privacy/
git commit -m "feat: add Over, Contact, and Privacy pages"
```

---

### Task 9: SEO — Sitemap & Robots

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`

- [ ] **Step 1: Create sitemap**

Create `src/app/sitemap.ts`:

```ts
import { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";
import { categories } from "@/lib/categories";

const BASE_URL = "https://snuf.nl";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();

  const articleUrls = articles.map((article) => ({
    url: `${BASE_URL}/${article.category}/${article.slug}`,
    lastModified: new Date(article.frontmatter.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryUrls = categories.map((cat) => ({
    url: `${BASE_URL}/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.6 },
    { url: `${BASE_URL}/over`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.3 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE_URL}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.1 },
    ...categoryUrls,
    ...articleUrls,
  ];
}
```

- [ ] **Step 2: Create robots.txt**

Create `src/app/robots.ts`:

```ts
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://snuf.nl/sitemap.xml",
  };
}
```

- [ ] **Step 3: Commit**

```bash
git add src/app/sitemap.ts src/app/robots.ts
git commit -m "feat: add auto-generated sitemap.xml and robots.txt"
```

---

### Task 10: Content — Hondenrassen (3 articles)

**Files:**
- Create: `src/content/hondenrassen/populairste-hondenrassen-nederland.mdx`, `kleine-hondenrassen.mdx`, `hypoallergene-honden.mdx`

Write three full-length, SEO-optimized MDX articles in Dutch. Each article must include:
- Complete frontmatter (title, description, category, tags, image, author, publishedAt, updatedAt, featured)
- H2 and H3 headings with target keywords
- 800-1500 words of well-structured content
- Internal links to other Snuf articles where relevant
- Natural keyword usage without stuffing
- Practical, actionable information

- [ ] **Step 1: Write "De 20 populairste hondenrassen in Nederland"** (~1200 words, featured: true)
- [ ] **Step 2: Write "Kleine hondenrassen: welke past bij jou?"** (~1000 words)
- [ ] **Step 3: Write "Hypoallergene honden: rassen die niet verharen"** (~900 words)
- [ ] **Step 4: Commit**

```bash
git add src/content/hondenrassen/
git commit -m "content: add 3 hondenrassen articles"
```

---

### Task 11: Content — Training & Opvoeding (3 articles)

**Files:**
- Create: `src/content/training/puppy-opvoeden-complete-gids.mdx`, `hond-blaffen-afleren.mdx`, `hond-alleen-thuis-laten.mdx`

Same requirements as Task 10.

- [ ] **Step 1: Write "Puppy opvoeden: de complete gids voor beginners"** (~1500 words, featured: true)
- [ ] **Step 2: Write "Hond blaffen afleren: 5 bewezen methodes"** (~1000 words)
- [ ] **Step 3: Write "Hond alleen thuis laten: zo train je het stap voor stap"** (~900 words)
- [ ] **Step 4: Commit**

```bash
git add src/content/training/
git commit -m "content: add 3 training articles"
```

---

### Task 12: Content — Gezondheid & Voeding (3 articles)

**Files:**
- Create: `src/content/gezondheid/beste-hondenvoer.mdx`, `vaccinaties-hond.mdx`, `veelvoorkomende-ziektes-honden.mdx`

Same requirements as Task 10. Health articles must include a disclaimer to consult a veterinarian.

- [ ] **Step 1: Write "Het beste hondenvoer: waar moet je op letten?"** (~1200 words, featured: true)
- [ ] **Step 2: Write "Vaccinaties voor je hond: welke, wanneer en waarom"** (~1000 words)
- [ ] **Step 3: Write "Veelvoorkomende ziektes bij honden en de symptomen"** (~1000 words)
- [ ] **Step 4: Commit**

```bash
git add src/content/gezondheid/
git commit -m "content: add 3 gezondheid articles"
```

---

### Task 13: Content — Hondenleven (2 articles)

**Files:**
- Create: `src/content/hondenleven/vakantie-met-hond-nederland.mdx`, `kosten-hond-per-maand.mdx`

- [ ] **Step 1: Write "Op vakantie met je hond: de complete gids voor Nederland"** (~1200 words)
- [ ] **Step 2: Write "Wat kost een hond per maand? Realistisch overzicht per ras"** (~1000 words)
- [ ] **Step 3: Commit**

```bash
git add src/content/hondenleven/
git commit -m "content: add 2 hondenleven articles"
```

---

### Task 14: Content — Puppy's (2 articles)

**Files:**
- Create: `src/content/puppys/puppy-kopen-waar-op-letten.mdx`, `puppy-checklist.mdx`

- [ ] **Step 1: Write "Puppy kopen: waar moet je op letten?"** (~1000 words)
- [ ] **Step 2: Write "Puppy checklist: alles wat je nodig hebt"** (~900 words)
- [ ] **Step 3: Commit**

```bash
git add src/content/puppys/
git commit -m "content: add 2 puppy articles"
```

---

### Task 15: GitHub Repository & Vercel Setup

**Files:**
- None (external setup)

- [ ] **Step 1: Create GitHub repository**

```bash
cd /Users/nickvelten/Projects/snuf-nl
gh repo create snuf-nl --public --source=. --remote=origin
```

- [ ] **Step 2: Push to GitHub**

```bash
git push -u origin main
```

- [ ] **Step 3: Deploy to Vercel**

```bash
cd /Users/nickvelten/Projects/snuf-nl
vercel --yes
```

- [ ] **Step 4: Verify dev server runs locally**

```bash
cd /Users/nickvelten/Projects/snuf-nl
npm run dev
```

Expected: Site running on `http://localhost:3000` with all pages accessible.

- [ ] **Step 5: Verify build succeeds**

```bash
npm run build
```

Expected: Build completes without errors.

---

### Task 16: Final Verification

- [ ] **Step 1: Verify all pages render correctly**

Check each page loads without errors:
- Homepage: `http://localhost:3000`
- Each category: `/hondenrassen`, `/training`, `/gezondheid`, `/hondenleven`, `/puppys`
- Each article within categories
- Blog: `/blog`
- Static pages: `/over`, `/contact`, `/privacy`

- [ ] **Step 2: Verify SEO elements**

- Check `<title>` and meta descriptions on homepage and an article page
- Verify JSON-LD structured data in page source
- Verify sitemap at `/sitemap.xml`
- Verify robots at `/robots.txt`
- Verify breadcrumbs render and have JSON-LD
- Verify `lang="nl"` on `<html>`

- [ ] **Step 3: Commit any remaining fixes and push**

```bash
git add -A
git commit -m "fix: final adjustments after verification"
git push
```
