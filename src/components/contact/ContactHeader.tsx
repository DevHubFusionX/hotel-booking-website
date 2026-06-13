export default function ContactHeader() {
  return (
    <section className="relative pt-40 pb-20 bg-stone-50 border-b border-stone-100 overflow-hidden">
      {/* Background geometric accents */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-stone-100/40 -skew-x-12 origin-top-right pointer-events-none hidden lg:block" />
      
      <div className="relative z-10 container mx-auto px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="lg:col-span-7">
            <p className="text-stone-400 text-[12px] font-medium tracking-[0.4em] uppercase mb-6 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
              Concierge & Communications
            </p>
            <h1
              className="text-4xl md:text-5xl lg:text-[60px] font-light leading-[1.1] tracking-tight mb-8 text-stone-900"
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              How May We <br />
              <span className="font-semibold italic text-stone-850">Curate Your Stay?</span>
            </h1>
            <p className="text-stone-500 text-[16px] font-light leading-relaxed max-w-xl">
              Our global reservations desks and on-property concierge teams operate around the clock to ensure every detail of your visit is flawlessly executed.
            </p>
          </div>

          {/* Right: Immersive Image Card */}
          <div className="lg:col-span-5 relative w-full aspect-16/10 lg:aspect-4/3 rounded-3xl overflow-hidden shadow-2xl bg-stone-200 group">
            <div 
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
              style={{ backgroundImage: "url('/images/hero/hero-bg.jpg')" }}
            />
            {/* Elegant vignette overlay */}
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-light tracking-wide uppercase border border-white/20">
                Reception Hall
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
