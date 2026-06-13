"use client";

interface RoomsPageHeroProps {
  totalCount: number;
}

export default function RoomsPageHero({ totalCount }: RoomsPageHeroProps) {
  return (
    <section className="relative pt-36 pb-20 bg-stone-950 text-white overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/images/hero/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-stone-950/60 to-stone-950" />

      <div className="relative z-10 container mx-auto px-8 lg:px-12">
        <p className="text-white/40 text-[13px] tracking-[0.3em] uppercase mb-4">
          Rooms & Suites
        </p>
        <h1
          className="text-4xl md:text-5xl lg:text-[64px] font-normal leading-[1.1] tracking-tight mb-6 max-w-3xl"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          Find Your <br />Perfect Sanctuary
        </h1>
        <p className="text-white/60 text-[16px] font-light leading-relaxed max-w-xl mb-8">
          Browse {totalCount} curated stays from around the world. Filter by city, category, or price to find your ideal retreat.
        </p>
      </div>
    </section>
  );
}
