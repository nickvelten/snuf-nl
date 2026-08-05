import { Metadata } from "next";

const SITE_NAME = "Snuf.nl";
const SITE_URL = "https://snuf.nl";
const SITE_DESCRIPTION = "De veiligste puppy marktplaats van Nederland. Vind jouw droomhond bij geverifieerde fokkers met gezondheidsgaranties.";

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
    // Kale titel: de layout-template ("%s | Snuf.nl") voegt de site-naam al toe
    title: title || SITE_NAME,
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
