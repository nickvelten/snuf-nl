import type { PuppyHealth } from "@/lib/puppies";

interface PuppyHealthBadgesProps {
  health: PuppyHealth;
  compact?: boolean;
}

const badges = [
  { key: "chipped" as const, label: "Gechipt" },
  { key: "vaccinated" as const, label: "Gevaccineerd" },
  { key: "dewormed" as const, label: "Ontwormd" },
  { key: "parentsTested" as const, label: "Ouders getest" },
  { key: "pedigree" as const, label: "Stamboom" },
];

export function PuppyHealthBadges({ health, compact = false }: PuppyHealthBadgesProps) {
  const activeBadges = badges.filter((b) => health[b.key]);

  if (compact) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {activeBadges.map((badge) => (
          <span
            key={badge.key}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-snuf-teal-light text-snuf-teal text-[11px] font-medium"
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            {badge.label}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {badges.map((badge) => (
        <div key={badge.key} className="flex items-center gap-3">
          {health[badge.key] ? (
            <svg className="w-5 h-5 text-snuf-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-snuf-text-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          <span className={`text-sm ${health[badge.key] ? "text-snuf-text" : "text-snuf-text-light"}`}>
            {badge.label}
          </span>
        </div>
      ))}
    </div>
  );
}
