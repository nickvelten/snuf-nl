import type { Breeder } from "@/lib/puppies";

interface BreederProfileProps {
  breeder: Breeder;
}

export function BreederProfile({ breeder }: BreederProfileProps) {
  return (
    <div className="bg-snuf-surface rounded-2xl p-6">
      <div className="flex items-start gap-4">
        {/* Avatar placeholder */}
        <div className="w-14 h-14 rounded-full bg-snuf-orange/10 flex items-center justify-center shrink-0">
          <span className="text-2xl font-heading font-bold text-snuf-orange">
            {breeder.name.charAt(0)}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-heading font-bold text-snuf-text truncate">{breeder.name}</h3>
            {breeder.verified && (
              <svg className="w-5 h-5 text-snuf-teal shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            )}
          </div>
          <p className="text-sm text-snuf-text-muted">{breeder.province}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-snuf-border">
        <div>
          <p className="text-xs text-snuf-text-muted mb-0.5">Beoordeling</p>
          <p className="text-sm font-semibold text-snuf-text flex items-center gap-1">
            <svg className="w-4 h-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {breeder.rating}
          </p>
        </div>
        <div>
          <p className="text-xs text-snuf-text-muted mb-0.5">Lid sinds</p>
          <p className="text-sm font-semibold text-snuf-text">
            {new Date(breeder.memberSince).toLocaleDateString("nl-NL", { month: "short", year: "numeric" })}
          </p>
        </div>
        <div>
          <p className="text-xs text-snuf-text-muted mb-0.5">Puppy&apos;s</p>
          <p className="text-sm font-semibold text-snuf-text">{breeder.totalPuppies}</p>
        </div>
      </div>
    </div>
  );
}
