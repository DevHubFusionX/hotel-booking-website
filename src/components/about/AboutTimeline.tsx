export default function AboutTimeline() {
  const milestones = [
    {
      year: "1924",
      title: "The Vision Born",
      desc: "Architect Jean-Louis Dubois commissions the building design in the quiet mountains, blending stone structures with natural water streams."
    },
    {
      year: "1958",
      title: "Royal Patronage",
      desc: "The resort hosts the historic summit, establishing its reputation as the ultimate sanctuary of discretion and peace for global leaders."
    },
    {
      year: "1992",
      title: "Modern Revitalization",
      desc: "Fully retrofitted with geothermal heating and a sprawling world-class spa facility while fully preserving the heritage facade."
    },
    {
      year: "2026",
      title: "The FusionX Era",
      desc: "Partnering with DevHubFusionX to integrate state-of-the-art sensory suites and clean energy systems for a new generation."
    }
  ];

  return (
    <section className="py-24 bg-stone-50 border-y border-stone-100">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="max-w-xl mb-16">
          <p className="text-stone-400 text-[13px] tracking-[0.3em] uppercase mb-4">
            Our Timeline
          </p>
          <h2 
            className="text-stone-900 text-3xl md:text-4xl font-normal tracking-tight"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            A Century of Elegance
          </h2>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {milestones.map((milestone, i) => (
            <div key={milestone.year} className="relative flex flex-col">
              {/* Year */}
              <div className="flex items-center gap-4 mb-6">
                <span 
                  className="text-stone-900 text-4xl lg:text-5xl font-light tracking-tight"
                  style={{ fontFamily: "var(--font-sans), sans-serif" }}
                >
                  {milestone.year}
                </span>
                <div className="h-px bg-stone-200 flex-1" />
              </div>

              {/* Title & Description */}
              <h3 
                className="text-stone-900 text-lg font-normal mb-2"
                style={{ fontFamily: "var(--font-sans), sans-serif" }}
              >
                {milestone.title}
              </h3>
              <p className="text-stone-500 text-[14px] font-light leading-relaxed">
                {milestone.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
