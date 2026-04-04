import { createMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata = createMetadata({ title: "Over Snuf", description: "Leer meer over Snuf.nl — dé hondenwebsite van Nederland.", path: "/over" });

export default function OverPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Over Snuf" }]} />
      <article className="mt-8 prose prose-lg">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-snuf-brown-dark">Over Snuf</h1>
        <p>Welkom bij <strong>Snuf.nl</strong> — dé hondenwebsite van Nederland. Of je nu al jaren een trotse hondenbezitter bent, net een puppy hebt gehaald, of droomt over je eerste viervoeter: bij Snuf ben je aan het juiste adres.</p>
        <h2>Onze missie</h2>
        <p>We geloven dat elke hond een geweldig leven verdient en dat begint bij goed geïnformeerde baasjes. Daarom bieden we betrouwbare, toegankelijke informatie over alles wat met honden te maken heeft: van het kiezen van het juiste ras tot het opvoeden, voeden en gezond houden van je trouwe viervoeter.</p>
        <h2>Wat je bij ons vindt</h2>
        <ul>
          <li><strong>Hondenrassen</strong> — uitgebreide profielen van populaire en minder bekende rassen</li>
          <li><strong>Training &amp; Opvoeding</strong> — praktische tips en stap-voor-stap gidsen</li>
          <li><strong>Gezondheid &amp; Voeding</strong> — betrouwbaar advies over de gezondheid van je hond</li>
          <li><strong>Hondenleven</strong> — inspiratie en lifestyle voor jou en je hond</li>
          <li><strong>Puppy&apos;s</strong> — alles voor (toekomstige) puppybezitters</li>
        </ul>
        <h2>Waarom &quot;Snuf&quot;?</h2>
        <p>Snuffelen is wat honden het beste doen — de wereld ontdekken met hun neus. Net zoals honden nieuwsgierig hun omgeving verkennen, willen wij dat jij alles ontdekt wat je moet weten over het leven met een hond. Snuf staat voor nieuwsgierigheid, ontdekking en de pure vreugde van honden.</p>
      </article>
    </div>
  );
}
