import Link from "next/link";
import { categories } from "@/lib/categories";

export function CategoryCards() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-serif font-bold text-snuf-brown-dark text-center mb-10">Ontdek Snuf</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat) => (
          <Link key={cat.slug} href={`/${cat.slug}`} className="group bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
            <span className="text-3xl mb-3 block">{cat.icon}</span>
            <h3 className="font-serif font-bold text-snuf-brown-dark group-hover:text-snuf-orange transition-colors text-sm">{cat.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
