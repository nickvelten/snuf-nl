import Link from "next/link";
import { categories } from "@/lib/categories";
import { MobileMenu } from "./MobileMenu";
import { SnufBrandLogo } from "@/components/ui/PawLogo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-snuf-brown/10 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <SnufBrandLogo
            size={30}
            className="text-snuf-orange group-hover:text-snuf-brown transition-colors duration-300"
          />
          <span className="text-lg font-serif font-bold text-snuf-brown-dark tracking-tight group-hover:text-snuf-brown transition-colors duration-300">
            snuf<span className="text-snuf-orange">.nl</span>
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Hoofdnavigatie">
          <ul className="flex items-center gap-1">
            <li>
              <Link
                href="/quiz"
                className="px-3 py-2 rounded-lg text-sm font-bold text-snuf-orange hover:bg-snuf-orange/5 transition-all duration-200"
              >
                Rassenwijzer
              </Link>
            </li>
            <li>
              <Link
                href="/marktplaats"
                className="px-3 py-2 rounded-lg text-sm font-bold text-snuf-brown-dark hover:text-snuf-orange hover:bg-snuf-orange/5 transition-all duration-200 flex items-center"
              >
                Marktplaats
                <span className="ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-snuf-orange text-white">Soon</span>
              </Link>
            </li>
            <li className="mx-1 h-4 w-px bg-snuf-brown/15" aria-hidden="true" />
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/${cat.slug}`}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-snuf-brown-dark/70 hover:text-snuf-orange hover:bg-snuf-orange/5 transition-all duration-200"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                className="px-3 py-2 rounded-lg text-sm font-medium text-snuf-brown-dark/70 hover:text-snuf-orange hover:bg-snuf-orange/5 transition-all duration-200"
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
