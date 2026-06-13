import { TESTIMONIALS } from "@/lib/constants";
import SectionHeader from "@/components/ui/SectionHeader";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-stone-50 border-b border-stone-100">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="Guest Stories"
          title="Moments That Last a Lifetime"
          subtitle="Our guests don't just stay — they experience something extraordinary. Here's what they say."
          align="left"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mt-10 md:mt-16">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              id={`testimonial-${t.id}`}
              className="flex flex-col group cursor-pointer"
            >
              {/* Minimalist Quote Mark */}
              <div className="mb-4 text-stone-300 md:text-stone-200 text-6xl font-serif leading-none h-8 md:group-hover:text-stone-400 transition-colors duration-500">
                "
              </div>
              
              {/* Review */}
              <blockquote className="text-stone-700 md:text-stone-600 text-[17px] font-light leading-relaxed mb-10 flex-1 md:group-hover:text-stone-900 transition-colors duration-500" style={{ fontFamily: "var(--font-sans), sans-serif" }}>
                {t.review}
              </blockquote>
              
              {/* Author Info */}
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-stone-200">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-stone-200 shrink-0">
                  <img 
                    src={t.avatar || "/images/hero/hero-bg.jpg"} 
                    alt={t.name} 
                    className="w-full h-full object-cover grayscale-0 opacity-100 md:grayscale md:opacity-80 md:group-hover:grayscale-0 md:group-hover:opacity-100 transition-all duration-500" 
                  />
                </div>
                <div>
                  <p className="text-stone-900 text-[15px] font-normal tracking-wide" style={{ fontFamily: "var(--font-sans), sans-serif" }}>
                    {t.name}
                  </p>
                  <p className="text-stone-500 text-[13px] font-light mt-0.5 tracking-wide">
                    {t.country} · {t.roomStayed}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
