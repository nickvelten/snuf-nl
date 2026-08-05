"use client";

import { showDemoNotice } from "@/components/ui/DemoToast";

export function FavoriteButton() {
  return (
    <button
      className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-colors cursor-pointer"
      onClick={(e) => {
        e.preventDefault();
        showDemoNotice("Favorieten bewaren kan in de volledige versie.");
      }}
      aria-label="Bewaren"
    >
      <svg className="w-5 h-5 text-snuf-text-muted hover:text-snuf-orange transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    </button>
  );
}
