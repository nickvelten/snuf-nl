import { createMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = createMetadata({ title: "Contact", description: "Neem contact op met Snuf.nl.", path: "/contact" });

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <div className="mt-8">
        <h1 className="text-3xl md:text-4xl font-heading font-bold text-snuf-text mb-4">Contact</h1>
        <p className="text-lg text-snuf-text-muted mb-8">Heb je een vraag, suggestie of wil je samenwerken? Neem gerust contact met ons op.</p>
        <ContactForm />
      </div>
    </div>
  );
}
