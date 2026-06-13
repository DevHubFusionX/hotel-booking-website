import type { Room } from "@/types";

interface ImageGalleryProps {
  room: Room;
}

export default function ImageGallery({ room }: ImageGalleryProps) {
  // Generate visual variety from the same image with different overlays
  const images = [
    { src: room.images[0], label: "Living Area" },
    { src: room.images[1] || room.images[0], label: "Bedroom" },
    { src: room.images[0], label: "Bathroom" },
    { src: room.images[1] || room.images[0], label: "Terrace View" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-8 lg:px-12">
        <p className="text-stone-400 text-[13px] tracking-[0.3em] uppercase mb-8">
          Gallery
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-stone-200 ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                style={{ backgroundImage: `url('${img.src}')` }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
              <div className="absolute bottom-4 left-4 z-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                <p className="text-white text-[14px] font-light tracking-wide">
                  {img.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
