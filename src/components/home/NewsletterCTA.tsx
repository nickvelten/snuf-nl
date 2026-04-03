"use client";

export function NewsletterCTA() {
  return (
    <section className="bg-snuf-brown text-white py-16 mt-16">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <span className="text-3xl mb-4 block">📬</span>
        <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">Blijf op de hoogte!</h2>
        <p className="text-white/70 mb-8">Ontvang het laatste hondennieuws, tips en artikelen direct in je inbox. Geen spam, beloofd.</p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="jouw@email.nl" className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-snuf-orange" required />
          <button type="submit" className="px-6 py-3 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-semibold rounded-xl transition-colors">Aanmelden</button>
        </form>
        <p className="text-xs text-white/40 mt-4">Je kunt je altijd weer uitschrijven.</p>
      </div>
    </section>
  );
}
