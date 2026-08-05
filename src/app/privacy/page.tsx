import Link from "next/link";
import { createMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createMetadata({ title: "Privacy & Disclaimer", description: "Privacybeleid en disclaimer van Snuf.nl.", path: "/privacy" });

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy & Disclaimer" }]} />
      <article className="mt-8 prose prose-lg">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark">Privacy &amp; Disclaimer</h1>
        <h2>Privacybeleid</h2>
        <p>Snuf.nl respecteert de privacy van alle bezoekers van de website. We verzamelen alleen gegevens die je vrijwillig aan ons verstrekt, zoals via het contactformulier of de nieuwsbrief.</p>
        <h3>Welke gegevens verzamelen we?</h3>
        <ul>
          <li>Naam en e-mailadres (bij contact of nieuwsbrief aanmelding)</li>
          <li>Anonieme gebruiksstatistieken via analytics</li>
        </ul>
        <h3>Waarvoor gebruiken we je gegevens?</h3>
        <ul>
          <li>Om je vraag te beantwoorden</li>
          <li>Om je de nieuwsbrief te sturen (alleen als je je aanmeldt)</li>
          <li>Om de website te verbeteren</li>
        </ul>
        <h2>Cookies</h2>
        <p>Snuf.nl kan gebruik maken van cookies om de website goed te laten functioneren en om anonieme statistieken bij te houden.</p>
        <h2>Disclaimer</h2>
        <p>De informatie op Snuf.nl is met zorg samengesteld, maar vervangt nooit het advies van een dierenarts of gediplomeerd hondentrainer. Bij gezondheidsproblemen of gedragsproblemen raden we altijd aan om een professional te raadplegen.</p>
        <p>Snuf.nl is niet aansprakelijk voor schade die voortvloeit uit het gebruik van de informatie op deze website.</p>
        <h2>Contact</h2>
        <p>Heb je vragen over ons privacybeleid? Neem dan <Link href="/contact">contact</Link> met ons op.</p>
      </article>
    </div>
  );
}
