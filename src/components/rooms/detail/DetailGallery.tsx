"use client";

import Link from "next/link";

interface DetailGalleryProps {
  images: string[];
  roomName: string;
  category: string;
  city: string;
  rating?: number;
  reviewCount?: number;
  available?: boolean;
  languagesList: any[];
  currentLang: string;
}

export default function DetailGallery({
  images,
  roomName,
  category,
  city,
  rating = 0,
  reviewCount = 0,
  available = true,
}: DetailGalleryProps) {
  const defaultImages = [
    "/images/rooms/presidential-1.jpg",
    "/images/rooms/presidential-2.jpg",
    "/images/rooms/ocean-1.jpg",
  ];

  const galleryImages = images && images.length > 0 ? images : defaultImages;
  const headerImage = galleryImages[0];

  return (
    <div className="relative w-full h-[55vh] min-h-[400px] bg-stone-900 overflow-hidden select-none">
      
      {/* Static Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${headerImage}')` }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/40" />
      </div>

      {/* Breadcrumbs - offset below fixed navbar */}
      <div className="absolute top-0 left-0 right-0 z-20 pt-28">
        <div className="container mx-auto px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-[11px] text-white/70 font-medium uppercase tracking-[0.15em]">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link href="/rooms" className="hover:text-white transition-colors">
              Stays
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white">{roomName}</span>
          </nav>
        </div>
      </div>

      {/* Title Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end pb-12">
        <div className="container mx-auto px-8 lg:px-12">
          <div className="max-w-3xl">
            {/* Badges */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white text-[10px] font-semibold tracking-[0.12em] uppercase">
                {category}
              </span>
              {available && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 text-[10px] font-semibold tracking-[0.12em] uppercase">
                  Available
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-[56px] font-light text-white tracking-tight leading-[1.1] mb-4"
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              {roomName}
            </h1>

            {/* Location & Rating */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/80 text-[13px] font-light">
              <span className="flex items-center gap-1">
                📍 {city || "Luxury Destination"}
              </span>
              {rating > 0 && (
                <>
                  <span className="text-white/30">•</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-amber-400">★</span>
                    <span className="font-medium text-white">{rating.toFixed(1)}</span>
                    <span className="text-white/60">({reviewCount} reviews)</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
