import SectionHeader from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export default async function GallerySection() {
  let galleryItems = [
    { id: "g1", label: "The Grand Lobby", size: "large", src: "/images/hero/hero-bg.jpg" },
    { id: "g2", label: "Presidential Suite", size: "small", src: "/images/hero/cta-bg.jpg" },
    { id: "g3", label: "Rooftop Pool", size: "small", src: "/images/hero/hero-bg.jpg" },
    { id: "g4", label: "Le Jardine Restaurant", size: "small", src: "/images/hero/cta-bg.jpg" },
    { id: "g5", label: "Spa Ritual Suite", size: "small", src: "/images/hero/hero-bg.jpg" },
    { id: "g6", label: "Ocean Villa Terrace", size: "large", src: "/images/hero/cta-bg.jpg" },
  ];

  try {
    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    if (apiKey) {
      // Fetch 6 hotels to act as our "Gallery" photos
      const res = await fetch(
        "https://api.liteapi.travel/v3.0/data/hotels?countryCode=US&cityName=Los%20Angeles&limit=6",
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
          galleryItems = data.data.slice(0, 6).map((hotel: any, index: number) => ({
            id: hotel.id || `g${index}`,
            label: hotel.name || "Luxury Stay",
            size: index === 0 || index === 5 ? "large" : "small",
            src: hotel.main_photo || "/images/hero/hero-bg.jpg"
          }));
        }
      }
    }
  } catch (error) {
    console.error("Failed to fetch gallery from LiteAPI:", error);
  }

  return (
    <section id="gallery" className="py-16 md:py-24 bg-white border-b border-stone-100">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <SectionHeader
          eyebrow="A Visual Journey"
          title="Life at Lumière"
          subtitle="A glimpse into the world of refined beauty that awaits you."
          align="left"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[250px] gap-4 mt-8">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              id={`gallery-${item.id}`}
              className={cn(
                "group relative overflow-hidden rounded-2xl bg-stone-100 cursor-pointer",
                item.size === "large" ? "md:col-span-2 md:row-span-2" : "col-span-1 row-span-1"
              )}
            >
              {/* Image Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: `url('${item.src}')` }}
              />
              
              {/* Text Overlay */}
              <div className="absolute inset-0 flex items-end p-6 bg-linear-to-t from-black/70 via-black/20 to-transparent md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 z-10">
                <p className="text-white text-[15px] font-normal tracking-wide translate-y-0 md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500" style={{ fontFamily: "var(--font-sans), sans-serif" }}>
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
