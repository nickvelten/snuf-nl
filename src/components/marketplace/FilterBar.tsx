"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { popularBreeds } from "@/lib/puppies/breeds";
import { provinces } from "@/lib/puppies/breeds";

export function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);

  const currentBreed = searchParams.get("breed") ?? "";
  const currentProvince = searchParams.get("province") ?? "";
  const currentGender = searchParams.get("gender") ?? "";
  const currentSort = searchParams.get("sort") ?? "newest";

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/marktplaats?${params.toString()}`);
    },
    [router, searchParams]
  );

  const activeFilterCount = [currentBreed, currentProvince, currentGender].filter(Boolean).length;

  return (
    <div className="space-y-3">
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden w-full flex items-center justify-between px-4 py-3 bg-white border border-snuf-border rounded-xl text-sm font-medium"
      >
        <span className="flex items-center gap-2">
          <svg className="w-5 h-5 text-snuf-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
          </svg>
          Filters
          {activeFilterCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-snuf-orange text-white text-xs font-bold">
              {activeFilterCount}
            </span>
          )}
        </span>
        <svg className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {/* Filter controls */}
      <div className={`${isOpen ? "block" : "hidden"} lg:block`}>
        <div className="flex flex-wrap gap-3">
          <select
            value={currentBreed}
            onChange={(e) => updateFilter("breed", e.target.value)}
            className="px-4 py-2.5 bg-white border border-snuf-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-snuf-orange/30 focus:border-snuf-orange"
          >
            <option value="">Alle rassen</option>
            {popularBreeds.map((breed) => (
              <option key={breed.slug} value={breed.slug}>
                {breed.name}
              </option>
            ))}
          </select>

          <select
            value={currentProvince}
            onChange={(e) => updateFilter("province", e.target.value)}
            className="px-4 py-2.5 bg-white border border-snuf-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-snuf-orange/30 focus:border-snuf-orange"
          >
            <option value="">Alle provincies</option>
            {provinces.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </select>

          <select
            value={currentGender}
            onChange={(e) => updateFilter("gender", e.target.value)}
            className="px-4 py-2.5 bg-white border border-snuf-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-snuf-orange/30 focus:border-snuf-orange"
          >
            <option value="">Reu & Teef</option>
            <option value="Reu">Reu</option>
            <option value="Teef">Teef</option>
          </select>

          <select
            value={currentSort}
            onChange={(e) => updateFilter("sort", e.target.value)}
            className="px-4 py-2.5 bg-white border border-snuf-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-snuf-orange/30 focus:border-snuf-orange ml-auto"
          >
            <option value="newest">Nieuwste eerst</option>
            <option value="price-asc">Prijs laag → hoog</option>
            <option value="price-desc">Prijs hoog → laag</option>
          </select>
        </div>
      </div>
    </div>
  );
}
