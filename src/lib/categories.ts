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
    description: "Ontdek alles over de populairste hondenrassen. Van karakter tot verzorging.",
    icon: "🐕",
    color: "snuf-brown",
  },
  {
    slug: "training",
    name: "Training & Opvoeding",
    description: "Praktische tips en stap-voor-stap gidsen om je hond op te voeden.",
    icon: "🎓",
    color: "snuf-orange",
  },
  {
    slug: "gezondheid",
    name: "Gezondheid & Voeding",
    description: "Betrouwbaar advies over gezondheid, voeding en verzorging van je hond.",
    icon: "❤️",
    color: "snuf-green",
  },
  {
    slug: "hondenleven",
    name: "Hondenleven",
    description: "Inspiratie, lifestyle en alles wat het leven met een hond leuker maakt.",
    icon: "🏡",
    color: "snuf-brown",
  },
  {
    slug: "puppys",
    name: "Puppy's",
    description: "Alles wat je moet weten als je een puppy wilt kopen of net hebt.",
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
