import { PawLogo } from "@/components/ui/PawLogo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const facts = [
  "Een hond heeft 300 miljoen geurreceptoren. Mensen hebben er maar 6 miljoen.",
  "Honden kunnen tot 250 woorden en gebaren leren begrijpen.",
  "De neus van elke hond is uniek, net als een menselijke vingerafdruk.",
  "Honden dromen net als mensen — je ziet ze soms bewegen in hun slaap.",
  "Een jaar in hondenjaren is niet altijd 7 mensenjaren. Het hangt af van het ras.",
  "Honden kunnen emoties van mensen herkennen aan gezichtsuitdrukkingen.",
  "De Basenji is het enige hondenras dat niet blaft, maar jodelt.",
  "Greyhounds kunnen snelheden tot 72 km/u bereiken.",
  "Honden hebben drie oogleden: een bovenste, een onderste en een derde dat het oog vochtig houdt.",
  "De oudste hond ooit werd 31 jaar en 165 dagen oud.",
];

export function DidYouKnow() {
  const dayIndex = new Date().getDate() % facts.length;
  const fact = facts[dayIndex];

  return (
    <ScrollReveal>
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-snuf-brown-dark to-snuf-brown rounded-3xl p-10 text-center relative overflow-hidden">
          {/* Floating paws */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <PawLogo size={40} className="absolute top-4 left-8 text-white/5 animate-float" style={{ "--rotate": "12deg" } as React.CSSProperties} />
            <PawLogo size={25} className="absolute bottom-6 right-12 text-white/5 animate-float" style={{ "--rotate": "-6deg", animationDelay: "1s" } as React.CSSProperties} />
            <PawLogo size={30} className="absolute top-10 right-20 text-white/5 animate-float" style={{ "--rotate": "45deg", animationDelay: "2s" } as React.CSSProperties} />
          </div>

          <div className="relative">
            <PawLogo size={36} className="text-snuf-orange mx-auto mb-4" />
            <h3 className="font-heading font-bold text-white text-xl mb-4">
              Wist je dat...
            </h3>
            <p className="text-white/70 max-w-lg mx-auto leading-relaxed text-lg">
              {fact}
            </p>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
