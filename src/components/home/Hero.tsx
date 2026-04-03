import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-snuf-brown-light via-snuf-cream to-snuf-cream">
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-snuf-brown-dark leading-tight mb-6">
            Alles over honden.{" "}
            <span className="text-snuf-orange">Van ras tot opvoeding.</span>
          </h1>
          <p className="text-lg md:text-xl text-snuf-brown-dark/70 mb-8">
            Dé hondenwebsite van Nederland. Ontdek hondenrassen, leer je hond opvoeden en vind alles over gezondheid, voeding en het leven met een hond.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="/hondenrassen">Ontdek hondenrassen</Button>
            <Button href="/puppys" variant="secondary">Puppy gids</Button>
          </div>
        </div>
      </div>
      <div className="absolute top-10 right-10 text-6xl opacity-10 rotate-12 hidden md:block" aria-hidden="true">🐾</div>
      <div className="absolute bottom-10 right-32 text-4xl opacity-10 -rotate-12 hidden md:block" aria-hidden="true">🐾</div>
      <div className="absolute top-32 right-48 text-3xl opacity-5 rotate-45 hidden lg:block" aria-hidden="true">🐾</div>
    </section>
  );
}
