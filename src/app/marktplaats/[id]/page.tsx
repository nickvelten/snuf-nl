import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllPuppies, getPuppyById } from "@/lib/puppies";
import { PuppyPlaceholderImage } from "@/components/marketplace/PuppyPlaceholderImage";
import { PuppyHealthBadges } from "@/components/marketplace/PuppyHealthBadges";
import { PuppyDetailSidebar } from "@/components/marketplace/PuppyDetailSidebar";
import { BreederProfile } from "@/components/marketplace/BreederProfile";
import { DemoButton } from "@/components/ui/DemoButton";
import { SITE_URL } from "@/lib/metadata";

interface PuppyDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllPuppies().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PuppyDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const puppy = getPuppyById(id);
  if (!puppy) return {};

  return {
    title: `${puppy.name} — ${puppy.breed} puppy te koop`,
    description: `${puppy.breed} ${puppy.gender.toLowerCase()}, ${puppy.age} oud. ${puppy.province}. €${puppy.price.toLocaleString("nl-NL")}. ${puppy.breeder.verified ? "Geverifieerde fokker." : ""}`,
    openGraph: {
      title: `${puppy.name} — ${puppy.breed}`,
      description: puppy.description.slice(0, 160),
    },
  };
}

export default async function PuppyDetailPage({ params }: PuppyDetailPageProps) {
  const { id } = await params;
  const puppy = getPuppyById(id);

  if (!puppy) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${puppy.name} — ${puppy.breed}`,
    description: puppy.description,
    offers: {
      "@type": "Offer",
      price: puppy.price,
      priceCurrency: "EUR",
      availability: puppy.available
        ? "https://schema.org/InStock"
        : "https://schema.org/SoldOut",
    },
    url: `${SITE_URL}/marktplaats/${puppy.id}`,
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumbs */}
      <div className="bg-white border-b border-snuf-border">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-snuf-text-muted">
            <Link href="/" className="hover:text-snuf-orange transition-colors">Home</Link>
            <span>/</span>
            <Link href="/marktplaats" className="hover:text-snuf-orange transition-colors">Marktplaats</Link>
            <span>/</span>
            <span className="text-snuf-text font-medium">{puppy.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          {/* Left column */}
          <div className="space-y-8">
            {/* Image gallery */}
            <div className="rounded-2xl overflow-hidden border border-snuf-border">
              <PuppyPlaceholderImage breed={puppy.breed} breedSlug={puppy.breedSlug} image={puppy.image} size="lg" />
            </div>

            {/* Title (mobile only — desktop shows in sidebar) */}
            <div className="lg:hidden">
              <h1 className="text-2xl font-heading font-bold text-snuf-text mb-1">
                {puppy.name}
              </h1>
              <p className="text-snuf-text-muted">{puppy.breed} · {puppy.gender} · {puppy.age}</p>
              <p className="text-2xl font-heading font-bold text-snuf-text mt-3">
                &euro;{puppy.price.toLocaleString("nl-NL")}
              </p>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-lg font-heading font-bold text-snuf-text mb-3">Over {puppy.name}</h2>
              <p className="text-snuf-text-muted leading-relaxed">{puppy.description}</p>
            </div>

            {/* Health info */}
            <div>
              <h2 className="text-lg font-heading font-bold text-snuf-text mb-4">Gezondheid</h2>
              <PuppyHealthBadges health={puppy.health} />
            </div>

            {/* Details grid */}
            <div>
              <h2 className="text-lg font-heading font-bold text-snuf-text mb-4">Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Ras" value={puppy.breed} />
                <DetailItem label="Geslacht" value={puppy.gender} />
                <DetailItem label="Leeftijd" value={puppy.age} />
                <DetailItem label="Kleur" value={puppy.color} />
                <DetailItem label="Provincie" value={puppy.province} />
                <DetailItem label="Prijs" value={`€${puppy.price.toLocaleString("nl-NL")}`} />
              </div>
            </div>

            {/* Breeder */}
            <div>
              <h2 className="text-lg font-heading font-bold text-snuf-text mb-4">Over de fokker</h2>
              <BreederProfile breeder={puppy.breeder} />
            </div>
          </div>

          {/* Right column — sticky sidebar */}
          <div className="hidden lg:block">
            <div className="mb-4">
              <h1 className="text-2xl font-heading font-bold text-snuf-text mb-1">
                {puppy.name}
              </h1>
              <p className="text-snuf-text-muted">{puppy.breed} · {puppy.gender} · {puppy.age}</p>
            </div>
            <PuppyDetailSidebar puppy={puppy} />
          </div>

          {/* Mobile CTA */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-snuf-border p-4 z-40">
            <div className="flex items-center justify-between gap-4 max-w-6xl mx-auto">
              <div>
                <p className="text-lg font-heading font-bold text-snuf-text">
                  &euro;{puppy.price.toLocaleString("nl-NL")}
                </p>
                <p className="text-xs text-snuf-text-muted">{puppy.breed}</p>
              </div>
              <DemoButton
                message="Veilig contact met de fokker verloopt straks via Snuf.nl."
                className="px-6 py-3 bg-snuf-orange text-white font-bold rounded-xl text-sm cursor-pointer"
              >
                Neem contact op
              </DemoButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-snuf-surface rounded-xl p-4">
      <p className="text-xs text-snuf-text-muted mb-1">{label}</p>
      <p className="text-sm font-semibold text-snuf-text">{value}</p>
    </div>
  );
}
