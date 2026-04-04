"use client";

import Link from "next/link";
import { PawLogo } from "@/components/ui/PawLogo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function PuppyMarketplaceCTA() {
  return (
    <ScrollReveal>
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-snuf-cream via-white to-snuf-brown-light border border-snuf-brown/10 p-10 md:p-16">
          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <PawLogo size={120} className="absolute -bottom-8 -right-8 text-snuf-orange/5 rotate-12" />
            <PawLogo size={60} className="absolute top-8 right-20 text-snuf-brown/5 -rotate-12 animate-float" style={{ animationDelay: "1s" } as React.CSSProperties} />
          </div>

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            {/* Left: Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-snuf-orange/10 text-snuf-orange text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-snuf-orange opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-snuf-orange"></span>
                </span>
                Binnenkort beschikbaar
              </div>

              <h2 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark leading-tight mb-4">
                Snuf Puppy Marktplaats
              </h2>

              <p className="text-snuf-brown-dark/60 text-lg leading-relaxed mb-8">
                De veiligste plek om een puppy te vinden. Alleen geverifieerde fokkers,
                gezondheidsgaranties en transparante informatie. Geen broodfokkers, geen tussenpersonen.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-snuf-green/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-snuf-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-snuf-brown-dark text-sm">Geverifieerde fokkers</h4>
                    <p className="text-sm text-snuf-brown-dark/50">Elke fokker wordt gecontroleerd op identiteit, registratie en fokbeleid.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-snuf-green/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-snuf-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-snuf-brown-dark text-sm">Gezondheid voorop</h4>
                    <p className="text-sm text-snuf-brown-dark/50">Gezondheidstest van ouderdieren, vaccinatiestatus en chipnummer altijd zichtbaar.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-snuf-green/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-snuf-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-snuf-brown-dark text-sm">Slim matchen</h4>
                    <p className="text-sm text-snuf-brown-dark/50">Vind het ras dat écht bij je past, niet alleen de eerste de beste pup.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Waitlist signup + preview card */}
            <div className="space-y-6">
              {/* Mock listing card preview */}
              <div className="bg-white rounded-2xl p-5 shadow-lg border border-snuf-brown/10 relative">
                <div className="absolute -top-3 -right-3 px-3 py-1 bg-snuf-orange text-white text-xs font-bold rounded-full shadow-md">
                  Preview
                </div>
                <div className="h-40 rounded-xl bg-gradient-to-br from-snuf-brown-light to-snuf-cream flex items-center justify-center mb-4">
                  <span className="text-5xl opacity-40">🐶</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-heading font-bold text-snuf-brown-dark">Golden Retriever</span>
                  <span className="flex items-center gap-1 text-xs text-snuf-green font-semibold">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    Geverifieerd
                  </span>
                </div>
                <div className="flex items-center gap-4 text-xs text-snuf-brown-dark/40">
                  <span>8 weken</span>
                  <span>·</span>
                  <span>Gelderland</span>
                  <span>·</span>
                  <span>3 pups beschikbaar</span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex -space-x-1">
                    <div className="w-5 h-5 rounded-full bg-snuf-green/20 border-2 border-white" />
                    <div className="w-5 h-5 rounded-full bg-snuf-orange/20 border-2 border-white" />
                    <div className="w-5 h-5 rounded-full bg-snuf-brown/20 border-2 border-white" />
                  </div>
                  <span className="text-xs text-snuf-brown-dark/30">Gezondheidscheck, Stamboom, Chip</span>
                </div>
              </div>

              {/* Waitlist form */}
              <div className="bg-snuf-brown-dark rounded-2xl p-6 text-center">
                <p className="text-white font-heading font-bold text-lg mb-2">
                  Als eerste weten wanneer we live gaan?
                </p>
                <p className="text-white/50 text-sm mb-4">
                  Schrijf je in voor de wachtlijst.
                </p>
                <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                  <input
                    type="email"
                    placeholder="jouw@email.nl"
                    className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-snuf-orange"
                    required
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-semibold rounded-xl transition-colors text-sm whitespace-nowrap"
                  >
                    Inschrijven
                  </button>
                </form>
                <Link
                  href="/marktplaats"
                  className="inline-block mt-3 text-sm text-white/50 hover:text-white transition-colors"
                >
                  Bekijk een preview &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
