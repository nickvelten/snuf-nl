"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { popularBreeds } from "@/lib/puppies/breeds";
import Link from "next/link";
import Image from "next/image";

export function MarketplaceHero() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const match = popularBreeds.find(
      (b) => b.name.toLowerCase().includes(search.toLowerCase())
    );
    if (match) {
      router.push(`/marktplaats?breed=${match.slug}`);
    } else {
      router.push("/marktplaats");
    }
  };

  return (
    <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 overflow-hidden">
      {/* Fancy gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50/80 to-teal-50/60" />
      <div className="absolute top-0 right-[20%] w-[500px] h-[500px] bg-snuf-orange/15 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-[10%] w-[400px] h-[400px] bg-teal-400/10 rounded-full blur-[100px]" />
      <div className="absolute top-[30%] left-[50%] w-[300px] h-[300px] bg-amber-300/10 rounded-full blur-[80px]" />

      {/* Floating paw prints */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="absolute top-[12%] left-[8%] text-4xl opacity-[0.07] rotate-[-15deg] animate-float">🐾</span>
        <span className="absolute top-[60%] left-[5%] text-3xl opacity-[0.05] rotate-[20deg] animate-float" style={{ animationDelay: "1s" }}>🐾</span>
        <span className="absolute top-[15%] right-[12%] text-5xl opacity-[0.06] rotate-[25deg] animate-float" style={{ animationDelay: "0.5s" }}>🐾</span>
        <span className="absolute bottom-[20%] right-[8%] text-3xl opacity-[0.05] rotate-[-10deg] animate-float" style={{ animationDelay: "1.5s" }}>🐾</span>
        <span className="absolute top-[45%] right-[30%] text-2xl opacity-[0.04] rotate-[35deg] animate-float" style={{ animationDelay: "2s" }}>🐾</span>
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #111827 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 text-center">
        <div className="animate-fade-in">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm text-snuf-teal text-sm font-semibold mb-8 border border-snuf-teal/20 shadow-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Alleen geverifieerde fokkers
          </span>
        </div>

        <h1 className="animate-fade-in-delay-1 text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-snuf-text leading-[1.05] mb-6">
          Vind jouw{" "}
          <span className="gradient-text">droomhond</span>
        </h1>

        <p className="animate-fade-in-delay-2 text-lg md:text-xl text-snuf-text-muted mb-12 max-w-2xl mx-auto leading-relaxed">
          De veiligste puppy marktplaats van Nederland. Geverifieerde fokkers, gezondheidsgaranties en transparante informatie.
        </p>

        {/* Search bar */}
        <form
          onSubmit={handleSearch}
          className="animate-fade-in-delay-3 max-w-xl mx-auto mb-10"
        >
          <div className="flex items-center bg-white border-2 border-white rounded-2xl p-1.5 shadow-xl shadow-black/[0.08] focus-within:border-snuf-orange focus-within:shadow-snuf-orange/10 transition-all">
            <svg className="w-5 h-5 text-snuf-text-light ml-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Zoek op ras, bijv. Golden Retriever..."
              className="flex-1 px-3 py-3.5 text-base bg-transparent focus:outline-none placeholder:text-snuf-text-light"
            />
            <button
              type="submit"
              className="px-7 py-3.5 bg-snuf-orange hover:bg-snuf-orange/90 text-white font-bold rounded-xl transition-colors text-sm shrink-0"
            >
              Zoeken
            </button>
          </div>
        </form>

        {/* Popular breed chips */}
        <div className="animate-fade-in-delay-3 flex flex-wrap justify-center gap-2 mb-12">
          <span className="text-sm text-snuf-text-muted mr-1">Populair:</span>
          {popularBreeds.slice(0, 6).map((breed) => (
            <Link
              key={breed.slug}
              href={`/marktplaats?breed=${breed.slug}`}
              className="px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-white text-sm text-snuf-text-muted hover:border-snuf-orange hover:text-snuf-orange transition-colors shadow-sm"
            >
              {breed.emoji} {breed.name}
            </Link>
          ))}
        </div>

        {/* Social proof — recent puppies */}
        <Link
          href="/marktplaats"
          className="animate-fade-in-delay-3 group inline-flex items-center gap-4 px-5 py-3 rounded-2xl bg-white/70 backdrop-blur-sm border border-white shadow-sm hover:shadow-md transition-all"
        >
          <span className="flex -space-x-3">
            {["luna", "pip", "rosie", "finn", "bo"].map((slug) => (
              <Image
                key={slug}
                src={`/puppies/${slug}.jpg`}
                alt=""
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white"
              />
            ))}
          </span>
          <span className="text-left">
            <span className="block text-sm font-bold text-snuf-text group-hover:text-snuf-orange transition-colors">
              22 puppy&apos;s beschikbaar
            </span>
            <span className="block text-xs text-snuf-text-muted">
              bij 11 geverifieerde fokkers door heel Nederland
            </span>
          </span>
          <svg className="w-4 h-4 text-snuf-text-light group-hover:text-snuf-orange group-hover:translate-x-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
