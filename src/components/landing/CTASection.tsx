import Link from "next/link";

export default function CTASection() {
  return (
    <section id="cta" className="py-16 md:py-32 bg-stone-50/50 text-stone-900 overflow-hidden border-b border-stone-200/50">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left: Asymmetric Fable-inspired Visual Deck (6/12 columns) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Ambient gold glow behind the deck */}
            <div className="absolute -inset-10 bg-amber-500/5 rounded-full filter blur-3xl opacity-70" />

            <div className="relative w-full max-w-lg aspect-4/5 group select-none px-4 sm:px-0">
              {/* Primary Image Frame with dynamic drop-shadow and rounded borders */}
              <div className="relative w-full h-full rounded-[30px] md:rounded-[40px] overflow-hidden border border-stone-200 bg-stone-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] transition-all duration-700 ease-out group-hover:shadow-[0_48px_80px_-24px_rgba(0,0,0,0.18)]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] scale-100 group-hover:scale-[1.03]"
                  style={{ backgroundImage: "url('/images/hero/cta-bg.png')" }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-stone-950/85 via-stone-950/20 to-transparent" />
                
                {/* Bottom text embedded in image */}
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 z-10 text-white">
                  <span className="text-[9px] sm:text-[10px] text-amber-300 font-semibold tracking-[0.2em] uppercase block mb-2">
                    Lumière Grand Exclusive
                  </span>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-light leading-snug tracking-tight">
                    Stay 3+ Nights, Receive Complimentary Private Airport Transfer & Butler Services.
                  </h3>
                </div>
              </div>

              {/* Floating frosted-glass testimonial card (Bottom-right overlap) */}
              <div className="absolute -bottom-6 -right-1 sm:-right-6 md:-right-8 bg-white/80 backdrop-blur-xl border border-stone-200/60 rounded-3xl p-4 sm:p-5 max-w-[240px] xs:max-w-xs sm:max-w-xs shadow-2xl shadow-stone-900/10 flex flex-col gap-2.5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform group-hover:translate-x-1 group-hover:-translate-y-1">
                <div className="flex items-center gap-1 text-amber-500 text-xs">
                  {"★".repeat(5)}
                </div>
                <p className="text-[11px] sm:text-[12px] font-light text-stone-600 italic leading-relaxed">
                  "The Presidential Suite exceeded every expectation — the private butler was impeccable."
                </p>
                <div className="flex items-center gap-2 border-t border-stone-100 pt-2.5 mt-0.5">
                  <div className="w-6 h-6 rounded-full bg-stone-200 bg-cover bg-center" style={{ backgroundImage: "url('/images/avatars/isabelle.jpg')" }} />
                  <div>
                    <h5 className="text-[10px] sm:text-[11px] font-semibold text-stone-900">Isabelle Moreau</h5>
                    <p className="text-[8px] sm:text-[9px] text-stone-400">Paris, France</p>
                  </div>
                </div>
              </div>

              {/* Floating gold perk badge (Top-left overlap) */}
              <div className="absolute -top-6 -left-1 sm:-left-6 bg-stone-950 text-white border border-white/10 rounded-full px-4 sm:px-5 py-2.5 sm:py-3 shadow-2xl flex items-center gap-2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform group-hover:-translate-x-1 group-hover:translate-y-1">
                <span className="text-amber-300 text-xs">✦</span>
                <span className="text-[9.5px] sm:text-[10.5px] uppercase font-semibold tracking-wider font-sans">
                  Best Rate Match
                </span>
              </div>
            </div>
          </div>

          {/* Right: Elegant Structured Copy (6/12 columns) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Tag pill */}
            <div className="inline-flex items-center gap-2 border border-stone-200 bg-stone-50 rounded-full px-4 py-1.5 w-fit mb-6 md:mb-8 shadow-xs">
              <span className="text-amber-500 text-[10px]">✦</span>
              <span className="text-stone-500 text-[10.5px] font-medium tracking-widest uppercase">
                Curated Luxury Sanctuary
              </span>
            </div>

            <h2 
              className="text-4xl md:text-5xl lg:text-[52px] font-normal leading-[1.1] tracking-tight mb-6 md:mb-8 text-stone-900"
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              Your Perfect Stay Awaits You
            </h2>

            <p className="text-stone-500 text-[15.5px] font-light leading-relaxed mb-8 md:mb-10 max-w-xl">
              Step into a world where every detail is meticulously curated. From personalized concierge care to award-winning dining, DevHubFusionX Resort offers a sanctuary of refined elegance.
            </p>

            {/* Perks grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 md:mb-12 max-w-xl">
              {[
                {
                  icon: "✦",
                  title: "Personal Butler Service",
                  desc: "24/7 bespoke care tailored to your exact requests.",
                },
                {
                  icon: "◈",
                  title: "Fine Gastronomy",
                  desc: "Michelin-starred dining experiences included.",
                },
                {
                  icon: "◇",
                  title: "Private Wellness Spa",
                  desc: "Complementary access to thermal baths and sauna.",
                },
                {
                  icon: "❖",
                  title: "Elite Concierge",
                  desc: "Bespoke itineraries crafted by our travel specialists.",
                },
              ].map((perk, i) => (
                <div key={i} className="flex gap-3.5">
                  <span className="text-amber-500 text-sm shrink-0 mt-0.5">{perk.icon}</span>
                  <div>
                    <h4 className="text-[13.5px] font-semibold text-stone-900 mb-1">{perk.title}</h4>
                    <p className="text-stone-400 text-[12px] font-light leading-relaxed">{perk.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/rooms"
                className="px-8 py-4 bg-stone-950 text-white rounded-full text-[14px] font-medium hover:bg-stone-850 hover:shadow-lg transition-all duration-300 text-center"
              >
                Explore Sanctuary Stays
              </Link>
              <Link
                href="/booking"
                className="px-8 py-4 border border-stone-200 text-stone-700 bg-white/50 hover:bg-stone-50 rounded-full text-[14px] font-medium transition-all duration-300 text-center"
              >
                Instant Reservation
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
