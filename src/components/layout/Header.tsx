import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { DemoButton } from "@/components/ui/DemoButton";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-snuf-border">
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="group">
          <span className="text-2xl font-heading font-bold text-snuf-text tracking-tight">
            snuf<span className="text-snuf-orange">.nl</span>
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Hoofdnavigatie">
          <ul className="flex items-center gap-2">
            <li>
              <Link
                href="/marktplaats"
                className="px-4 py-2 rounded-lg text-base font-bold text-snuf-text hover:text-snuf-orange hover:bg-snuf-surface transition-all duration-200"
              >
                Marktplaats
              </Link>
            </li>
            <li>
              <Link
                href="/quiz"
                className="px-4 py-2 rounded-lg text-base font-medium text-snuf-text-muted hover:text-snuf-orange hover:bg-snuf-surface transition-all duration-200"
              >
                Rassenwijzer
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="px-4 py-2 rounded-lg text-base font-medium text-snuf-text-muted hover:text-snuf-orange hover:bg-snuf-surface transition-all duration-200"
              >
                Artikelen
              </Link>
            </li>
          </ul>
        </nav>

        <div className="hidden lg:block">
          <DemoButton
            message="Adverteren als fokker kan zodra Snuf.nl live gaat."
            className="px-6 py-3 bg-snuf-orange hover:bg-snuf-orange/90 text-white text-base font-bold rounded-xl transition-colors cursor-pointer"
          >
            Puppy plaatsen
          </DemoButton>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
