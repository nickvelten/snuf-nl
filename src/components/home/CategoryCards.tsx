import Link from "next/link";
import { categories } from "@/lib/categories";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function CategoryCards() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <ScrollReveal>
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-snuf-orange uppercase tracking-wider">Categorieën</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark mt-2">
            Ontdek Snuf
          </h2>
          <p className="text-snuf-brown-dark/50 mt-3 max-w-md mx-auto">
            Van rassengidsen tot trainingsadvies — alles op één plek.
          </p>
        </div>
      </ScrollReveal>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat, i) => (
          <ScrollReveal key={cat.slug} delay={i * 100}>
            <Link
              href={`/${cat.slug}`}
              className="group bg-white rounded-2xl p-6 text-center card-hover block border border-snuf-brown/5"
            >
              <div className="w-14 h-14 rounded-2xl bg-snuf-orange/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-snuf-orange/20 transition-colors duration-300">
                <span className="text-2xl">{cat.icon}</span>
              </div>
              <h3 className="font-heading font-bold text-snuf-brown-dark group-hover:text-snuf-orange transition-colors duration-200 text-sm">
                {cat.name}
              </h3>
              <p className="text-xs text-snuf-brown-dark/40 mt-2 line-clamp-2">
                {cat.description}
              </p>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
