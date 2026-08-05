"use client";

import { showDemoNotice } from "@/components/ui/DemoToast";

const inputClasses =
  "w-full px-4 py-3 rounded-xl border border-snuf-border bg-white focus:outline-none focus:ring-2 focus:ring-snuf-orange focus:border-transparent transition-shadow";

export function ContactForm() {
  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        showDemoNotice("Het contactformulier wordt gekoppeld zodra Snuf.nl live gaat.");
      }}
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-snuf-text mb-2">Naam</label>
        <input type="text" id="name" name="name" required className={inputClasses} />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-snuf-text mb-2">E-mailadres</label>
        <input type="email" id="email" name="email" required className={inputClasses} />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-snuf-text mb-2">Bericht</label>
        <textarea id="message" name="message" rows={5} required className={`${inputClasses} resize-none`} />
      </div>
      <button
        type="submit"
        className="px-6 py-3 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-semibold rounded-xl transition-colors cursor-pointer"
      >
        Verstuur bericht
      </button>
    </form>
  );
}
