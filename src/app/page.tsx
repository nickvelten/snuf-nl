import { Hero } from "@/components/home/Hero";
import { CategoryCards } from "@/components/home/CategoryCards";
import { FeaturedArticles } from "@/components/home/FeaturedArticles";
import { DidYouKnow } from "@/components/home/DidYouKnow";
import { LatestArticles } from "@/components/home/LatestArticles";
import { PuppyMarketplaceCTA } from "@/components/home/PuppyMarketplaceCTA";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";
import { PawDivider } from "@/components/ui/PawDivider";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryCards />
      <PawDivider />
      <FeaturedArticles />
      <DidYouKnow />
      <PuppyMarketplaceCTA />
      <LatestArticles />
      <NewsletterCTA />
    </>
  );
}
