import Link from "next/link";
import { categories } from "@/lib/categories";

export function Footer() {
  return (
    <footer className="bg-snuf-brown-dark text-white/80 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🐾</span>
              <span className="text-2xl font-serif font-bold text-white">Snuf</span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              Dé hondenwebsite van Nederland. Alles over hondenrassen, training,
              gezondheid en het leven met een hond.
            </p>
          </div>
          <div>
            <h4 className="font-serif font-bold text-white mb-4">Categorieën</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/${cat.slug}`} className="text-sm text-white/60 hover:text-snuf-orange transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-serif font-bold text-white mb-4">Snuf</h4>
            <ul className="space-y-2">
              <li><Link href="/over" className="text-sm text-white/60 hover:text-snuf-orange transition-colors">Over Snuf</Link></li>
              <li><Link href="/contact" className="text-sm text-white/60 hover:text-snuf-orange transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="text-sm text-white/60 hover:text-snuf-orange transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 text-center text-sm text-white/40">
          © {new Date().getFullYear()} Snuf.nl — Met ❤️ gemaakt voor hondenliefhebbers
        </div>
      </div>
    </footer>
  );
}
