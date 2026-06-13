interface AboutHeroProps {
  title: string;
  subtitle: string;
}

export default function AboutHero({ title, subtitle }: AboutHeroProps) {
  return (
    <section className="relative h-[60vh] min-h-[450px] bg-stone-950 flex items-center overflow-hidden">
      {/* Background with artistic overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 scale-105"
        style={{ backgroundImage: "url('/images/hero/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-linear-to-b from-stone-950/20 via-stone-950/60 to-stone-950" />

      <div className="relative z-10 container mx-auto px-8 lg:px-12 mt-16">
        <div className="max-w-3xl">
          <p className="text-white/40 text-[13px] tracking-[0.3em] uppercase mb-4">
            Our Heritage
          </p>
          <h1 
            className="text-white text-4xl md:text-5xl lg:text-[64px] font-normal leading-[1.1] tracking-tight mb-6"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            {title}
          </h1>
          <p className="text-white/60 text-[16px] md:text-[18px] font-light leading-relaxed max-w-xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
