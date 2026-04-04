import type { Puppy } from "@/lib/puppies";
import { PuppyCard } from "./PuppyCard";

interface PuppyGridProps {
  puppies: Puppy[];
}

export function PuppyGrid({ puppies }: PuppyGridProps) {
  if (puppies.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-5xl mb-4">🐾</p>
        <h3 className="font-heading font-bold text-xl text-snuf-text mb-2">
          Geen puppy&apos;s gevonden
        </h3>
        <p className="text-snuf-text-muted">
          Probeer je filters aan te passen om meer resultaten te zien.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {puppies.map((puppy) => (
        <PuppyCard key={puppy.id} puppy={puppy} />
      ))}
    </div>
  );
}
