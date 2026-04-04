import { MarketplaceHero } from "@/components/home/MarketplaceHero";
import { TrustBar } from "@/components/home/TrustBar";
import { FeaturedPuppies } from "@/components/home/FeaturedPuppies";
import { HowItWorks } from "@/components/home/HowItWorks";
import { QuizTeaser } from "@/components/home/QuizTeaser";
import { FeaturedArticles } from "@/components/home/FeaturedArticles";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";

export default function HomePage() {
  return (
    <>
      <MarketplaceHero />
      <TrustBar />
      <FeaturedPuppies />
      <HowItWorks />
      <QuizTeaser />
      <FeaturedArticles />
      <NewsletterCTA />
    </>
  );
}
