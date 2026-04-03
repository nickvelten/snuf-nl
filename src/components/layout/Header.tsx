import Link from "next/link";
import { categories } from "@/lib/categories";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-snuf-brown-light">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl" aria-hidden="true">🐾</span>
          <span className="text-2xl font-serif font-bold text-snuf-brown-dark group-hover:text-snuf-brown transition-colors">
            Snuf
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Hoofdnavigatie">
          <ul className="flex items-center gap-6">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/${cat.slug}`}
                  className="text-sm font-medium text-snuf-brown-dark/70 hover:text-snuf-orange transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                className="text-sm font-medium text-snuf-brown-dark/70 hover:text-snuf-orange transition-colors"
              >
                Blog
              </Link>
            </li>
          </ul>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
