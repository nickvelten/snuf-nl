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
      <div className="bg-white border-b border-snuf-border">
        <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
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
