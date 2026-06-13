import { AMENITIES } from "@/lib/constants";
import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import type { Amenity } from "@/types";

export default async function AmenitiesSection() {
  // Use a local copy so we don't mutate the constant directly
  let dynamicAmenities: Amenity[] = [...AMENITIES];

  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (apiKey) {
      // Fetch 6 hotels to act as our "Amenities" background photos
      const res = await fetch(
        "https://api.liteapi.travel/v3.0/data/hotels?countryCode=US&cityName=Miami&limit=6",
        {
          headers: {
            "accept": "application/json",
            "X-API-Key": apiKey,
          },
          next: { revalidate: 3600 },
        }
      );
      
      if (res.ok) {
        const data = await res.json();
        if (data && data.data && data.data.length >= 6) {
          // Map external LiteAPI hotel photos to our Amenities array
          dynamicAmenities = dynamicAmenities.map((amenity, index) => ({
            ...amenity,
            image: data.data[index]?.main_photo || amenity.image,
          }));
        }
      }
    }
  } catch (error) {
    console.error("Failed to fetch amenities images from LiteAPI:", error);
  }

  return (
    <section id="amenities" className="py-16 md:py-24 bg-white border-b border-stone-100">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="A World Within Our Walls"
          title="Every Desire, Curated"
          subtitle="From the moment you arrive, every detail has been thoughtfully designed to delight, relax, and inspire you."
          align="left"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[280px] gap-4 mt-8">
          {dynamicAmenities.map((amenity, index) => {
            // Creative spans for Bento layout
            const isLarge = index === 0 || index === 3; 
            return (
              <div
                key={amenity.id}
                id={`amenity-${amenity.id}`}
                className={cn(
                  "group relative flex flex-col justify-end p-6 md:p-8 bg-stone-100 rounded-2xl overflow-hidden cursor-pointer",
                  isLarge ? "md:col-span-2" : "col-span-1"
                )}
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat group-hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ backgroundImage: `url('${amenity.image || "/images/hero/hero-bg.jpg"}')` }}
                />
                
                {/* Gradient Overlay that darkens slightly on hover to make text readable */}
                <div className="absolute inset-0 bg-black/35 group-hover:bg-black/60 transition-colors duration-500 ease-out" />
                
                {/* Icon (optional, positioned at top) */}
                <div className="absolute top-6 left-6 md:top-8 md:left-8 w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 z-10 opacity-100 md:group-hover:opacity-0 transition-opacity duration-500">
                  <span className="text-lg leading-none">{amenity.icon}</span>
                </div>

                {/* Content */}
                <div className="relative z-10 mt-auto">
                  <h3 className="text-2xl font-normal text-white tracking-tight transition-all duration-500" style={{ fontFamily: "var(--font-sans), sans-serif" }}>
                    {amenity.title}
                  </h3>
                  <div className="grid grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out mt-1">
                    <div className="overflow-hidden">
                      <p className="text-[14.5px] font-light text-white/90 leading-relaxed max-w-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        {amenity.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
