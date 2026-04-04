"use client";

import Link from "next/link";
import { popularBreeds } from "@/lib/puppies/breeds";

interface BreedChipsProps {
  activeBreed?: string;
}

export function BreedChips({ activeBreed }: BreedChipsProps) {
  return (
    <div className="relative">
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        <Link
          href="/marktplaats"
          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            !activeBreed
              ? "bg-snuf-text text-white border-snuf-text"
              : "bg-white text-snuf-text-muted border-snuf-border hover:border-snuf-text-muted"
          }`}
        >
          Alle rassen
        </Link>
        {popularBreeds.map((breed) => (
          <Link
            key={breed.slug}
            href={`/marktplaats?breed=${breed.slug}`}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all flex items-center gap-1.5 ${
              activeBreed === breed.slug
                ? "bg-snuf-text text-white border-snuf-text"
                : "bg-white text-snuf-text-muted border-snuf-border hover:border-snuf-text-muted"
            }`}
          >
            <span>{breed.emoji}</span>
            {breed.name}
            <span className="text-xs opacity-60">({breed.count})</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
