import { Hero } from "@/components/home/Hero";
import { QuizTeaser } from "@/components/home/QuizTeaser";
import { PuppyMarketplaceCTA } from "@/components/home/PuppyMarketplaceCTA";
import { CategoryCards } from "@/components/home/CategoryCards";
import { FeaturedArticles } from "@/components/home/FeaturedArticles";
import { DidYouKnow } from "@/components/home/DidYouKnow";
import { LatestArticles } from "@/components/home/LatestArticles";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";
import { PawDivider } from "@/components/ui/PawDivider";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuizTeaser />
      <PuppyMarketplaceCTA />
      <PawDivider />
      <CategoryCards />
      <FeaturedArticles />
      <DidYouKnow />
      <LatestArticles />
      <NewsletterCTA />
    </>
  );
}
