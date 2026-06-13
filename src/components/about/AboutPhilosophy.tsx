export default function AboutPhilosophy() {
  const pillars = [
    {
      num: "I",
      title: "Artisanal Detail",
      desc: "Every cushion, choice of material, and lighting accent is curated by master designers to create a seamless ambiance of quiet luxury."
    },
    {
      num: "II",
      title: "Bespoke Service",
      desc: "We believe in service that anticipates rather than responds. Your personal butler crafts a tailored itinerary before you even land."
    },
    {
      num: "III",
      title: "Sustainable Legacy",
      desc: "Operating with profound respect for our surroundings, combining local organic cuisine with zero-footprint solar grids and eco-initiatives."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Block */}
          <div className="lg:col-span-5">
            <p className="text-stone-400 text-[13px] tracking-[0.3em] uppercase mb-4">
              Our Creed
            </p>
            <h2 
              className="text-stone-900 text-3xl md:text-4xl lg:text-[44px] font-normal leading-[1.15] tracking-tight mb-8"
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              Quiet Luxury, <br />Crafted Individually.
            </h2>
            <p className="text-stone-500 text-[16px] font-light leading-relaxed mb-6">
              Lumière Grand Hotel at DevHubFusionX is not just a destination; it is an architectural narrative built upon heritage, sensory harmony, and absolute peace.
            </p>
            <p className="text-stone-500 text-[16px] font-light leading-relaxed">
              We stand apart by rejecting ostentation, focusing instead on the texture of the stone walls, the sound of water flowing through the gardens, and private spaces where the world outside completely fades.
            </p>
          </div>

          {/* Right Block - Pillars Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {pillars.map((pillar) => (
              <div 
                key={pillar.title} 
                className="flex flex-col border-t border-stone-200 pt-8 group hover:border-stone-900 transition-colors duration-500"
              >
                <span className="text-[12px] font-light text-stone-400 tracking-wider mb-4">
                  PILLAR {pillar.num}
                </span>
                <h3 
                  className="text-stone-900 text-xl font-normal mb-3"
                  style={{ fontFamily: "var(--font-sans), sans-serif" }}
                >
                  {pillar.title}
                </h3>
                <p className="text-stone-500 text-[14px] font-light leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
