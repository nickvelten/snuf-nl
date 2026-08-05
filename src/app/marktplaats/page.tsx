import type { Metadata } from "next";
import { Suspense } from "react";
import { filterPuppies, getAllPuppies } from "@/lib/puppies";
import type { PuppyFilters } from "@/lib/puppies";
import { PuppyGrid } from "@/components/marketplace/PuppyGrid";
import { FilterBar } from "@/components/marketplace/FilterBar";
import { BreedChips } from "@/components/marketplace/BreedChips";

export const metadata: Metadata = {
  title: "Puppy Marktplaats — Vind jouw droomhond",
  description:
    "Bekijk alle beschikbare puppy's van geverifieerde fokkers. Filter op ras, locatie, geslacht en prijs.",
};

interface MarktplaatsPageProps {
  searchParams: Promise<Record<string, string | undefined>>;
}

export default async function MarktplaatsPage({ searchParams }: MarktplaatsPageProps) {
  const params = await searchParams;

  const filters: PuppyFilters = {
    breed: params.breed ?? undefined,
    province: params.province ?? undefined,
    gender: params.gender === "Reu" || params.gender === "Teef" ? params.gender : undefined,
    sort: (params.sort as PuppyFilters["sort"]) ?? "newest",
  };

  const puppies = filterPuppies(filters);
  const total = getAllPuppies().length;

  return (
    <main>
      {/* Header */}
      <div className="relative overflow-hidden border-b border-snuf-border bg-gradient-to-br from-amber-50 via-orange-50/60 to-white">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle, #111827 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 py-8 md:py-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-snuf-teal-light text-snuf-teal text-xs font-semibold mb-3">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            100% geverifieerde fokkers
          </span>
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-snuf-text mb-2">
            Puppy Marktplaats
          </h1>
          <p className="text-snuf-text-muted">
            {puppies.length === total
              ? `${total} puppy's beschikbaar`
              : `${puppies.length} van ${total} puppy's`}
          </p>
        </div>
      </div>

      {/* Breed chips */}
      <div className="max-w-6xl mx-auto px-4 pt-6">
        <BreedChips activeBreed={filters.breed} />
      </div>

      {/* Filters + Grid */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Suspense>
          <FilterBar />
        </Suspense>

        <div className="mt-6">
          <PuppyGrid puppies={puppies} />
        </div>
      </div>
    </main>
  );
}
