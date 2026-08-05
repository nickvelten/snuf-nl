import Link from "next/link";
import { categories } from "@/lib/categories";
import { DemoButton } from "@/components/ui/DemoButton";

export function Footer() {
  return (
    <footer className="bg-snuf-text text-white/80 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-xl font-heading font-bold text-white">
                snuf<span className="text-snuf-orange">.nl</span>
              </span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed">
              De veiligste puppy marktplaats van Nederland. Geverifieerde fokkers, gezondheidsgaranties en transparante informatie.
            </p>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Marktplaats</h4>
            <ul className="space-y-2">
              <li><Link href="/marktplaats" className="text-sm text-white/50 hover:text-snuf-orange transition-colors">Puppy zoeken</Link></li>
              <li><DemoButton message="Adverteren als fokker kan zodra Snuf.nl live gaat." className="text-sm text-white/50 hover:text-snuf-orange transition-colors cursor-pointer">Puppy plaatsen</DemoButton></li>
              <li><Link href="/quiz" className="text-sm text-white/50 hover:text-snuf-orange transition-colors">Rassenwijzer</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Artikelen</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/${cat.slug}`} className="text-sm text-white/50 hover:text-snuf-orange transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Over Snuf</h4>
            <ul className="space-y-2">
              <li><Link href="/over" className="text-sm text-white/50 hover:text-snuf-orange transition-colors">Over ons</Link></li>
              <li><Link href="/contact" className="text-sm text-white/50 hover:text-snuf-orange transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="text-sm text-white/50 hover:text-snuf-orange transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 text-center text-sm text-white/30">
          &copy; {new Date().getFullYear()} Snuf.nl
        </div>
      </div>
    </footer>
  );
}
