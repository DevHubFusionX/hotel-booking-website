export default function AboutBento() {
  const cards = [
    {
      title: "The Architecture",
      subtitle: "Monolithic & Organic",
      desc: "Constructed using local volcanic stone and cedar wood, designed to mimic the natural geological rise of the cliffs.",
      img: "/images/dining/fine-dining.jpg", // fallback
      size: "col-span-2 row-span-2"
    },
    {
      title: "The Wellness Spa",
      subtitle: "Thermal Rituals",
      desc: "Hydro-pools fed directly from warm mineral springs located deep below the valley bed.",
      img: "/images/spa/thermal-pool.jpg",
      size: "col-span-2 row-span-1"
    },
    {
      title: "Sourcing Philosophy",
      subtitle: "Zero-Kilometer Dining",
      desc: "Ingredients are harvested daily from our organic greenhouses and micro-farms.",
      img: "/images/dining/local-cuisine.jpg",
      size: "col-span-1 row-span-1"
    },
    {
      title: "The Soundscape",
      subtitle: "Natural Resonance",
      desc: "Specially designed acoustical open halls channeling wind currents to create gentle musical hums.",
      img: "/images/hero/hero-bg.jpg",
      size: "col-span-1 row-span-1"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="max-w-xl mb-16">
          <p className="text-stone-400 text-[13px] tracking-[0.3em] uppercase mb-4">
            Curated Experiences
          </p>
          <h2 
            className="text-stone-900 text-3xl md:text-4xl font-normal tracking-tight"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            Built Into The Walls
          </h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
          {cards.map((card) => (
            <div 
              key={card.title}
              className={`group relative overflow-hidden rounded-3xl bg-stone-100 p-8 flex flex-col justify-end border border-stone-100 hover:shadow-lg transition-all duration-700 ${card.size}`}
            >
              {/* Back Image Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
                style={{ backgroundImage: `url('${card.img}')` }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-950 via-stone-950/40 to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
              
              {/* Content overlay */}
              <div className="relative z-10">
                <span className="text-[12px] font-light text-stone-400 tracking-wider block mb-1">
                  {card.subtitle}
                </span>
                <h3 
                  className="text-stone-900 text-xl font-normal mb-2"
                  style={{ fontFamily: "var(--font-sans), sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-stone-500 text-[14px] font-light leading-relaxed max-w-sm">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
