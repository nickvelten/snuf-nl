"use client";

import { useState } from "react";
import Link from "next/link";
import { showDemoNotice } from "@/components/ui/DemoToast";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-snuf-text"
        aria-label={isOpen ? "Menu sluiten" : "Menu openen"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-snuf-border z-50">
          <nav className="py-4 px-6">
            <ul className="space-y-1">
              <li>
                <Link
                  href="/marktplaats"
                  className="flex items-center gap-3 py-3 text-snuf-text font-bold hover:text-snuf-orange transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Puppy Marktplaats
                </Link>
              </li>
              <li>
                <Link
                  href="/quiz"
                  className="flex items-center gap-3 py-3 text-snuf-text font-medium hover:text-snuf-orange transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Rassenwijzer
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="flex items-center gap-3 py-3 text-snuf-text font-medium hover:text-snuf-orange transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Artikelen
                </Link>
              </li>
              <li className="pt-3">
                <button
                  type="button"
                  className="block w-full text-center py-3 bg-snuf-orange text-white font-bold rounded-xl text-sm"
                  onClick={() => {
                    setIsOpen(false);
                    showDemoNotice("Adverteren als fokker kan zodra Snuf.nl live gaat.");
                  }}
                >
                  Puppy plaatsen
                </button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
