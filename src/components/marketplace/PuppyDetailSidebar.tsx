"use client";

import type { Puppy } from "@/lib/puppies";
import { showDemoNotice } from "@/components/ui/DemoToast";

interface PuppyDetailSidebarProps {
  puppy: Puppy;
}

export function PuppyDetailSidebar({ puppy }: PuppyDetailSidebarProps) {
  return (
    <div className="sticky top-24 bg-white border border-snuf-border rounded-2xl p-6 space-y-5">
      {/* Price */}
      <div>
        <p className="text-sm text-snuf-text-muted mb-1">Vraagprijs</p>
        <p className="text-3xl font-heading font-bold text-snuf-text">
          &euro;{puppy.price.toLocaleString("nl-NL")}
        </p>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-snuf-surface rounded-xl p-3">
          <p className="text-xs text-snuf-text-muted">Geslacht</p>
          <p className="text-sm font-semibold text-snuf-text">{puppy.gender}</p>
        </div>
        <div className="bg-snuf-surface rounded-xl p-3">
          <p className="text-xs text-snuf-text-muted">Leeftijd</p>
          <p className="text-sm font-semibold text-snuf-text">{puppy.age}</p>
        </div>
        <div className="bg-snuf-surface rounded-xl p-3">
          <p className="text-xs text-snuf-text-muted">Kleur</p>
          <p className="text-sm font-semibold text-snuf-text">{puppy.color}</p>
        </div>
        <div className="bg-snuf-surface rounded-xl p-3">
          <p className="text-xs text-snuf-text-muted">Locatie</p>
          <p className="text-sm font-semibold text-snuf-text">{puppy.province}</p>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={() => showDemoNotice("Veilig contact met de fokker verloopt straks via Snuf.nl.")}
        className="w-full py-3.5 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-bold rounded-xl transition-colors text-sm cursor-pointer"
      >
        Neem contact op met fokker
      </button>

      <button
        onClick={() => showDemoNotice("Favorieten bewaren kan in de volledige versie.")}
        className="w-full py-3 bg-white border border-snuf-border hover:border-snuf-text-muted text-snuf-text font-medium rounded-xl transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
        Bewaren
      </button>

      {/* Trust signals */}
      <div className="border-t border-snuf-border pt-5 space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <svg className="w-5 h-5 text-snuf-teal shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span className="text-snuf-text-muted">Geverifieerde fokker</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <svg className="w-5 h-5 text-snuf-teal shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
          </svg>
          <span className="text-snuf-text-muted">Gezondheidsgarantie</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <svg className="w-5 h-5 text-snuf-teal shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
          </svg>
          <span className="text-snuf-text-muted">Veilig contact via Snuf</span>
        </div>
      </div>
    </div>
  );
}
