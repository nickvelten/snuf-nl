import type { Metadata } from "next";
import Link from "next/link";
import { PawLogo } from "@/components/ui/PawLogo";

export const metadata: Metadata = {
  title: "Snuf Marktplaats — De veiligste plek om een puppy te vinden",
  description:
    "Binnenkort beschikbaar: de Snuf Puppy Marktplaats. Alleen geverifieerde fokkers, gezondheidsgaranties en transparante informatie.",
};

const mockListings = [
  { breed: "Golden Retriever", province: "Gelderland", age: "8 weken", price: 1200, emoji: "🐕" },
  { breed: "Labrador Retriever", province: "Noord-Holland", age: "9 weken", price: 1100, emoji: "🦮" },
  { breed: "Cavalier King Charles", province: "Utrecht", age: "10 weken", price: 950, emoji: "🐶" },
  { breed: "Franse Bulldog", province: "Zuid-Holland", age: "8 weken", price: 1800, emoji: "🐾" },
  { breed: "Border Collie", province: "Friesland", age: "9 weken", price: 1000, emoji: "🐕‍🦺" },
  { breed: "Berner Sennenhond", province: "Limburg", age: "8 weken", price: 1500, emoji: "🐕" },
];

const usps = [
  {
    icon: "🛡️",
    title: "Geverifieerde fokkers",
    description: "ID-verificatie, registratie en fokbeleid — elke fokker wordt gecontroleerd voordat ze op het platform mogen.",
  },
  {
    icon: "❤️",
    title: "Gezondheidsgarantie",
    description: "Ouderdieren getest op erfelijke aandoeningen, vaccinaties en chipnummer altijd zichtbaar.",
  },
  {
    icon: "🚫",
    title: "Geen broodfokkers",
    description: "Alleen erkende, kleinschalige fokkers die het welzijn van hun dieren voorop stellen.",
  },
  {
    icon: "🎯",
    title: "Slim matchen",
    description: "Vind het ras dat echt bij je leefstijl past, niet alleen de eerste de beste pup.",
  },
];

export default function MarktplaatsPage() {
  return (
    <main>
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-snuf-brown-dark via-snuf-brown to-snuf-orange py-20 md:py-28">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <PawLogo size={200} className="absolute -bottom-12 -right-12 text-white/5 rotate-12" />
          <PawLogo size={80} className="absolute top-12 left-[15%] text-white/5 -rotate-12" />
          <PawLogo size={50} className="absolute bottom-20 left-[60%] text-white/5 rotate-45" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-snuf-brown-dark/30 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white text-sm font-semibold mb-6 backdrop-blur-sm border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-snuf-orange opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-snuf-orange"></span>
            </span>
            Binnenkort beschikbaar
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-4">
            Snuf Marktplaats
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10">
            De veiligste plek om een puppy te vinden
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-white">0</div>
              <div className="text-sm text-white/50 mt-1">Fokkers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-white">0</div>
              <div className="text-sm text-white/50 mt-1">Pups</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-serif font-bold text-white">100%</div>
              <div className="text-sm text-white/50 mt-1">Geverifieerd</div>
            </div>
          </div>
        </div>
      </div>

      {/* USP Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-snuf-brown-dark text-center mb-4">
          Waarom Snuf Marktplaats?
        </h2>
        <p className="text-snuf-brown-dark/50 text-center max-w-2xl mx-auto mb-12">
          Wij geloven dat elke puppy een veilige start verdient. Daarom bouwen we het eerste platform waar kwaliteit en transparantie de standaard zijn.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {usps.map((usp) => (
            <div
              key={usp.title}
              className="bg-white rounded-2xl p-6 border border-snuf-brown/10 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-snuf-orange/10 flex items-center justify-center text-2xl mb-4">
                {usp.icon}
              </div>
              <h3 className="font-serif font-bold text-snuf-brown-dark mb-2">{usp.title}</h3>
              <p className="text-sm text-snuf-brown-dark/50 leading-relaxed">{usp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mock Listings */}
      <section className="max-w-6xl mx-auto px-4 pb-16 md:pb-20">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-snuf-brown-dark text-center mb-4">
          Een voorproefje
        </h2>
        <p className="text-snuf-brown-dark/50 text-center max-w-xl mx-auto mb-12">
          Zo ziet het eruit als de marktplaats live gaat. Dit zijn voorbeeldadvertenties.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockListings.map((listing) => (
            <div
              key={listing.breed}
              className="relative bg-white rounded-2xl overflow-hidden border border-snuf-brown/10 shadow-sm group"
            >
              {/* Coming Soon ribbon */}
              <div className="absolute top-3 right-3 z-10 px-3 py-1 bg-snuf-orange text-white text-xs font-bold rounded-full shadow-md">
                Coming Soon
              </div>

              {/* Placeholder image */}
              <div className="h-44 bg-gradient-to-br from-snuf-brown-light to-snuf-cream flex items-center justify-center relative">
                <span className="text-5xl opacity-30">{listing.emoji}</span>
                <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]" />
              </div>

              {/* Content */}
              <div className="p-5 relative">
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[0.5px] pointer-events-none z-[1]" />
                <div className="relative z-[2]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif font-bold text-snuf-brown-dark">{listing.breed}</span>
                    <span className="flex items-center gap-1 text-xs text-snuf-green font-semibold">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      Geverifieerd
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-snuf-brown-dark/40 mb-3">
                    <span>{listing.province}</span>
                    <span>·</span>
                    <span>{listing.age}</span>
                    <span>·</span>
                    <span>3 pups</span>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-2 py-0.5 rounded-full bg-snuf-green/10 text-snuf-green text-[11px] font-medium">
                      Gechipt
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-snuf-green/10 text-snuf-green text-[11px] font-medium">
                      Gevaccineerd
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-snuf-green/10 text-snuf-green text-[11px] font-medium">
                      Getest
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-snuf-brown-dark">
                      &euro;{listing.price.toLocaleString("nl-NL")}
                    </span>
                    <span className="text-xs text-snuf-brown-dark/30 font-medium">Voorbeeld</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Waitlist CTA */}
      <section className="max-w-3xl mx-auto px-4 pb-20">
        <div className="bg-snuf-brown-dark rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <PawLogo size={100} className="absolute -bottom-6 -right-6 text-white/5 rotate-12" />
          </div>

          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">
              Als eerste weten wanneer we live gaan?
            </h2>
            <p className="text-white/50 mb-6 max-w-lg mx-auto">
              Schrijf je in voor de wachtlijst en ontvang als eerste toegang tot de Snuf Marktplaats.
            </p>

            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={undefined} action="#">
              <input
                type="email"
                placeholder="jouw@email.nl"
                className="flex-1 px-5 py-3 rounded-xl bg-white/10 border border-white/15 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-snuf-orange"
                required
              />
              <button
                type="submit"
                className="px-6 py-3 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-semibold rounded-xl transition-colors text-sm whitespace-nowrap"
              >
                Inschrijven
              </button>
            </form>

            <p className="text-white/30 text-xs mt-4">
              Geen spam, beloofd. We sturen je maximaal 1 e-mail.
            </p>
          </div>
        </div>
      </section>

      {/* Back link */}
      <div className="max-w-6xl mx-auto px-4 pb-12 text-center">
        <Link
          href="/"
          className="text-sm text-snuf-brown-dark/40 hover:text-snuf-orange transition-colors"
        >
          &larr; Terug naar snuf.nl
        </Link>
      </div>
    </main>
  );
}
