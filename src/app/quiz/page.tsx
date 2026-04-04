import type { Metadata } from "next";
import { BreedQuiz } from "@/components/quiz/BreedQuiz";
import { PawLogo } from "@/components/ui/PawLogo";

export const metadata: Metadata = {
  title: "Welk hondenras past bij mij? — De quiz",
  description:
    "Ontdek welk hondenras het beste bij jou past met onze interactieve quiz. Beantwoord 8 vragen en krijg een persoonlijk advies.",
  openGraph: {
    title: "Welk hondenras past bij mij? — Doe de quiz!",
    description:
      "Ontdek in 8 vragen welk hondenras het beste bij jou past. Gratis en leuk!",
  },
};

export default function QuizPage() {
  return (
    <section className="relative min-h-screen">
      {/* Hero header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-snuf-brown-dark via-snuf-brown to-snuf-orange py-16 md:py-20">
        {/* Decorative paws */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <PawLogo
            size={60}
            className="absolute top-[15%] left-[8%] text-white/5 animate-float"
            style={{ "--rotate": "15deg" } as React.CSSProperties}
          />
          <PawLogo
            size={45}
            className="absolute top-[60%] right-[12%] text-white/5 animate-float"
            style={
              { "--rotate": "-10deg", animationDelay: "1s" } as React.CSSProperties
            }
          />
          <PawLogo
            size={70}
            className="absolute bottom-[10%] left-[25%] text-white/5 animate-float"
            style={
              { "--rotate": "25deg", animationDelay: "0.5s" } as React.CSSProperties
            }
          />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-sm font-medium mb-6 border border-white/10">
              <PawLogo size={14} className="text-snuf-orange" />
              Interactieve quiz
            </span>
          </div>

          <h1 className="animate-fade-in-delay-1 text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight mb-4">
            Welk hondenras past bij{" "}
            <span className="text-snuf-orange">mij</span>?
          </h1>

          <p className="animate-fade-in-delay-2 text-lg text-white/70 max-w-xl mx-auto">
            Beantwoord 8 korte vragen en ontdek welke hondenrassen het beste bij
            jouw levensstijl passen.
          </p>
        </div>
      </div>

      {/* Quiz section */}
      <div className="relative -mt-8 px-4 pb-20">
        <div className="max-w-3xl mx-auto bg-snuf-cream rounded-3xl shadow-xl border border-snuf-brown-light/50 p-6 md:p-10">
          <BreedQuiz />
        </div>
      </div>
    </section>
  );
}
