import Link from "next/link";
import { PawLogo } from "@/components/ui/PawLogo";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const steps = [
  { icon: "🏠", label: "Woonsituatie" },
  { icon: "🏃", label: "Activiteit" },
  { icon: "👨‍👩‍👧", label: "Gezin" },
  { icon: "🐕", label: "Voorkeur" },
];

export function QuizTeaser() {
  return (
    <ScrollReveal>
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-snuf-brown-dark to-snuf-brown p-8 md:p-14">
          {/* Decorative paws */}
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <PawLogo size={100} className="absolute -top-4 -right-4 text-white/5 rotate-12" />
            <PawLogo size={50} className="absolute bottom-8 left-8 text-white/5 -rotate-12 animate-float" style={{ animationDelay: "1s" } as React.CSSProperties} />
          </div>

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            {/* Left */}
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-snuf-orange/20 text-snuf-orange text-xs font-bold uppercase tracking-wider mb-4">
                Rassenwijzer
              </span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-white leading-snug mb-4">
                Welk hondenras past bij jou?
              </h2>
              <p className="text-white/60 leading-relaxed mb-8">
                Beantwoord 8 simpele vragen over je levensstijl en ontdek welke rassen het beste bij je passen. Duurt maar 2 minuten.
              </p>
              <Link
                href="/quiz"
                className="inline-flex items-center gap-3 px-8 py-4 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <span>Start de quiz</span>
                <span className="text-lg">→</span>
              </Link>
            </div>

            {/* Right — step preview */}
            <div className="hidden md:block">
              <div className="grid grid-cols-2 gap-3">
                {steps.map((step, i) => (
                  <div
                    key={i}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:bg-white/15 transition-colors"
                  >
                    <div className="text-2xl mb-2">{step.icon}</div>
                    <div className="text-white/80 text-sm font-medium">{step.label}</div>
                    <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-snuf-orange"
                        style={{ width: `${(i + 1) * 25}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-white/30 text-xs text-center mt-3">8 vragen · 2 minuten · gratis</p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
