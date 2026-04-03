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
    <section className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-snuf-brown-light rounded-2xl p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" aria-hidden="true">
          <div className="absolute top-2 left-8 text-3xl rotate-12">🐾</div>
          <div className="absolute bottom-4 right-12 text-2xl -rotate-6">🐾</div>
          <div className="absolute top-8 right-24 text-xl rotate-45">🐾</div>
        </div>
        <span className="text-3xl mb-4 block">🐾</span>
        <h3 className="font-serif font-bold text-snuf-brown-dark text-lg mb-3">Wist je dat...</h3>
        <p className="text-snuf-brown-dark/70 max-w-lg mx-auto leading-relaxed">{fact}</p>
      </div>
    </section>
  );
}
