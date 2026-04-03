import { Button } from "@/components/ui/Button";
import { PawLogo } from "@/components/ui/PawLogo";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-snuf-brown-dark via-snuf-brown to-snuf-orange min-h-[600px] flex items-center">
      {/* Animated floating paws background */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <PawLogo size={60} className="absolute top-[10%] left-[5%] text-white/5 animate-float" style={{ "--rotate": "15deg" } as React.CSSProperties} />
        <PawLogo size={40} className="absolute top-[60%] left-[15%] text-white/5 animate-float" style={{ "--rotate": "-10deg", animationDelay: "1s" } as React.CSSProperties} />
        <PawLogo size={80} className="absolute top-[20%] right-[10%] text-white/5 animate-float" style={{ "--rotate": "25deg", animationDelay: "0.5s" } as React.CSSProperties} />
        <PawLogo size={50} className="absolute bottom-[15%] right-[25%] text-white/5 animate-float" style={{ "--rotate": "-15deg", animationDelay: "1.5s" } as React.CSSProperties} />
        <PawLogo size={35} className="absolute top-[45%] right-[45%] text-white/5 animate-float" style={{ "--rotate": "30deg", animationDelay: "2s" } as React.CSSProperties} />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-snuf-brown-dark/50 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 w-full">
        <div className="max-w-2xl">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-sm font-medium mb-6 border border-white/10">
              <PawLogo size={14} className="text-snuf-orange" />
              Dé hondenwebsite van Nederland
            </span>
          </div>

          <h1 className="animate-fade-in-delay-1 text-3xl md:text-4xl lg:text-[3.25rem] font-serif font-bold text-white leading-[1.15] mb-6">
            Alles wat je wilt weten over{" "}
            <span className="text-snuf-orange">honden</span>
          </h1>

          <p className="animate-fade-in-delay-2 text-lg md:text-xl text-white/70 mb-10 leading-relaxed max-w-xl">
            Van het kiezen van het perfecte ras tot het opvoeden van je puppy.
            Betrouwbaar advies voor elke hondenliefhebber.
          </p>

          <div className="animate-fade-in-delay-3 flex flex-wrap gap-4">
            <Button href="/hondenrassen" className="!bg-white !text-snuf-brown-dark hover:!bg-snuf-cream !px-8 !py-4 !text-base shadow-lg">
              Ontdek hondenrassen
            </Button>
            <Button href="/puppys" variant="ghost" className="!text-white hover:!text-snuf-orange !px-8 !py-4 !text-base border border-white/20 hover:border-snuf-orange/50 !rounded-xl backdrop-blur-sm">
              Puppy gids →
            </Button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="animate-fade-in-delay-3 mt-16 grid grid-cols-3 gap-8 max-w-lg">
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-serif font-bold text-white">50+</div>
            <div className="text-xs text-white/50 mt-1">Hondenrassen</div>
          </div>
          <div className="text-center border-x border-white/10">
            <div className="text-2xl md:text-3xl font-serif font-bold text-white">100+</div>
            <div className="text-xs text-white/50 mt-1">Artikelen</div>
          </div>
          <div className="text-center">
            <div className="text-2xl md:text-3xl font-serif font-bold text-white">NL #1</div>
            <div className="text-xs text-white/50 mt-1">Hondengids</div>
          </div>
        </div>
      </div>
    </section>
  );
}
