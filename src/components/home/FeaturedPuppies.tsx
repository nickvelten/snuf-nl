import Link from "next/link";
import { getFeaturedPuppies } from "@/lib/puppies";
import { PuppyGrid } from "@/components/marketplace/PuppyGrid";

export function FeaturedPuppies() {
  const puppies = getFeaturedPuppies().slice(0, 9);

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 md:py-20">
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-sm font-semibold text-snuf-orange mb-1">Beschikbaar nu</p>
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-snuf-text">
            Puppy&apos;s die op je wachten
          </h2>
        </div>
        <Link
          href="/marktplaats"
          className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-snuf-orange hover:text-snuf-text transition-colors"
        >
          Bekijk alles
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>

      <PuppyGrid puppies={puppies} />

      <div className="sm:hidden text-center mt-8">
        <Link
          href="/marktplaats"
          className="inline-flex items-center gap-2 px-6 py-3 bg-snuf-text text-white font-bold rounded-xl text-sm"
        >
          Bekijk alle puppy&apos;s
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
