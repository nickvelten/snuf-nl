import { createMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createMetadata({ title: "Contact", description: "Neem contact op met Snuf.nl.", path: "/contact" });

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <div className="mt-8">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark mb-4">Contact</h1>
        <p className="text-lg text-snuf-brown-dark/60 mb-8">Heb je een vraag, suggestie of wil je samenwerken? Neem gerust contact met ons op.</p>
        <form className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-snuf-brown-dark mb-2">Naam</label>
            <input type="text" id="name" name="name" required className="w-full px-4 py-3 rounded-xl border border-snuf-brown-light bg-white focus:outline-none focus:ring-2 focus:ring-snuf-orange focus:border-transparent" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-snuf-brown-dark mb-2">E-mailadres</label>
            <input type="email" id="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-snuf-brown-light bg-white focus:outline-none focus:ring-2 focus:ring-snuf-orange focus:border-transparent" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-snuf-brown-dark mb-2">Bericht</label>
            <textarea id="message" name="message" rows={5} required className="w-full px-4 py-3 rounded-xl border border-snuf-brown-light bg-white focus:outline-none focus:ring-2 focus:ring-snuf-orange focus:border-transparent resize-none" />
          </div>
          <button type="submit" className="px-6 py-3 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-semibold rounded-xl transition-colors">Verstuur bericht</button>
        </form>
      </div>
    </div>
  );
}
