import Link from "next/link";
import type { Puppy } from "@/lib/puppies";
import { PuppyPlaceholderImage } from "./PuppyPlaceholderImage";
import { PuppyHealthBadges } from "./PuppyHealthBadges";
import { FavoriteButton } from "./FavoriteButton";

interface PuppyCardProps {
  puppy: Puppy;
}

export function PuppyCard({ puppy }: PuppyCardProps) {
  const isNew = isRecentListing(puppy.createdAt);

  return (
    <Link
      href={`/marktplaats/${puppy.id}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-snuf-border hover:shadow-lg hover:shadow-black/5 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative">
        <PuppyPlaceholderImage breed={puppy.breed} breedSlug={puppy.breedSlug} image={puppy.image} size="md" />

        {/* Badges overlay */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {isNew && (
            <span className="px-2.5 py-1 bg-snuf-orange text-white text-xs font-bold rounded-full shadow-sm">
              Nieuw
            </span>
          )}
          {puppy.breeder.verified && (
            <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-snuf-teal text-xs font-semibold rounded-full shadow-sm flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Geverifieerd
            </span>
          )}
        </div>

        <FavoriteButton />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-heading font-bold text-snuf-text group-hover:text-snuf-orange transition-colors">
            {puppy.name} — {puppy.breed}
          </h3>
        </div>

        <div className="flex items-center gap-2 text-sm text-snuf-text-muted mb-3">
          <span>{puppy.gender}</span>
          <span className="text-snuf-border">·</span>
          <span>{puppy.age}</span>
          <span className="text-snuf-border">·</span>
          <span>{puppy.province}</span>
        </div>

        <PuppyHealthBadges health={puppy.health} compact />

        <div className="mt-3 pt-3 border-t border-snuf-border flex items-center justify-between">
          <span className="text-lg font-heading font-bold text-snuf-text">
            &euro;{puppy.price.toLocaleString("nl-NL")}
          </span>
          <span className="text-xs text-snuf-text-muted">{puppy.color}</span>
        </div>
      </div>
    </Link>
  );
}

function isRecentListing(dateStr: string): boolean {
  const created = new Date(dateStr);
  const now = new Date();
  const diffDays = (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays <= 7;
}
