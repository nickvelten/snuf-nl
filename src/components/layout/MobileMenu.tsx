"use client";

import { useState } from "react";
import Link from "next/link";
import { categories } from "@/lib/categories";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-snuf-brown-dark"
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
        <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-snuf-brown-light z-50">
          <nav className="py-4 px-6">
            <ul className="space-y-3">
              <li>
                <Link
                  href="/quiz"
                  className="flex items-center gap-3 py-2 text-snuf-orange font-bold transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <span>🎯</span>
                  <span>Rassenwijzer</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/marktplaats"
                  className="flex items-center gap-3 py-2 text-snuf-brown-dark font-bold hover:text-snuf-orange transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <span>🐶</span>
                  <span>Marktplaats</span>
                  <span className="ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-snuf-orange text-white">Soon</span>
                </Link>
              </li>
              <li className="pt-2 border-t border-snuf-brown-light" />
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="flex items-center gap-3 py-2 text-snuf-brown-dark hover:text-snuf-orange transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{cat.icon}</span>
                    <span className="font-medium">{cat.name}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-snuf-brown-light">
                <Link
                  href="/blog"
                  className="flex items-center gap-3 py-2 text-snuf-brown-dark hover:text-snuf-orange transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <span>📝</span>
                  <span className="font-medium">Blog</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
