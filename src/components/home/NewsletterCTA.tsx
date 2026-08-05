"use client";

import { PawLogo } from "@/components/ui/PawLogo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { showDemoNotice } from "@/components/ui/DemoToast";

export function NewsletterCTA() {
  return (
    <ScrollReveal>
      <section className="relative overflow-hidden bg-gradient-to-br from-snuf-orange via-snuf-orange to-snuf-brown text-white py-20 mt-20">
        {/* Decorative paws */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <PawLogo size={100} className="absolute -top-6 -right-6 text-white/5 rotate-12" />
          <PawLogo size={60} className="absolute bottom-8 left-12 text-white/5 -rotate-12" />
        </div>

        <div className="relative max-w-2xl mx-auto px-4 text-center">
          <PawLogo size={40} className="text-white/30 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Blijf op de hoogte!
          </h2>
          <p className="text-white/80 mb-10 text-lg max-w-md mx-auto">
            Ontvang het laatste hondennieuws, tips en artikelen direct in je inbox.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => {
              e.preventDefault();
              showDemoNotice("De nieuwsbrief start zodra Snuf.nl live gaat.");
            }}
          >
            <input
              type="email"
              placeholder="jouw@email.nl"
              className="flex-1 px-5 py-3.5 rounded-xl bg-white/15 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/40 focus:bg-white/20 transition-all"
              required
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-white text-snuf-brown-dark font-bold rounded-xl hover:bg-snuf-cream transition-colors shadow-lg hover:shadow-xl"
            >
              Aanmelden
            </button>
          </form>
          <p className="text-xs text-white/40 mt-4">
            Geen spam. Je kunt je altijd uitschrijven.
          </p>
        </div>
      </section>
    </ScrollReveal>
  );
}
