import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import type { Room } from "@/types";

interface RoomCardProps {
  room: Room & {
    stars?: number;
    city?: string;
    rating?: number;
    reviewCount?: number;
  };
  queryParams?: string;
}

export default function RoomCard({ room, queryParams = "" }: RoomCardProps) {
  // Safe extraction of rating/city defaults
  const starsCount = room.stars || 4;
  const ratingScore = room.rating || 0;
  const reviewCount = room.reviewCount || 0;
  const locationName = room.city || "Monte Vista";

  return (
    <Link
      href={`/rooms/${room.slug}${queryParams}`}
      id={`room-${room.slug}`}
      className="group flex flex-col gap-4 bg-white rounded-3xl overflow-hidden border border-stone-100 hover:border-stone-200 hover:shadow-xl hover:shadow-stone-200/40 transition-all duration-500 cursor-pointer"
    >
      {/* Immersive Image Block */}
      <div className="relative w-full aspect-4/3 bg-stone-250 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
          style={{ backgroundImage: `url('${room.images[0] || "/images/rooms/deluxe-king-1.jpg"}')` }}
        />
        
        {/* Dynamic Badges Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          <Badge 
            variant="dark" 
            className="px-3.5 py-1.5 font-sans text-[10px] uppercase font-semibold tracking-wider bg-stone-950/80 text-white backdrop-blur-md border border-white/10 rounded-full"
          >
            {starsCount}-Star {room.category}
          </Badge>
          {!room.available && (
            <Badge 
              variant="gold" 
              className="px-3 py-1 font-sans text-xs tracking-wide border-0 rounded-full"
            >
              Fully Booked
            </Badge>
          )}
        </div>

        {/* Rating Pill overlay (bottom-left) */}
        {ratingScore > 0 && (
          <div className="absolute bottom-4 left-4 z-10 px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-full border border-stone-200/50 shadow-xs flex items-center gap-1.5 text-[11px] font-medium text-stone-850">
            <span className="text-amber-500">★</span>
            <span>{ratingScore.toFixed(1)}</span>
            <span className="text-stone-400">({reviewCount} reviews)</span>
          </div>
        )}

        <div className="absolute inset-0 bg-linear-to-t from-stone-950/20 via-transparent to-transparent opacity-80" />
      </div>

      {/* Info Block */}
      <div className="p-6 pt-2 w-full flex flex-col gap-3.5">
        <div>
          {/* Location details */}
          <p className="text-stone-400 text-[11px] font-semibold tracking-widest uppercase mb-1.5 flex items-center gap-1">
            <span>📍</span> {locationName}
          </p>
          
          <div className="flex items-start justify-between gap-4">
            <h3 
              className="text-stone-900 text-[19px] font-normal leading-snug tracking-tight group-hover:text-stone-600 transition-colors" 
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              {room.name}
            </h3>
            
            {/* Rates */}
            <div className="text-right shrink-0">
              <p 
                className="text-[17px] font-semibold text-stone-950"
                style={{ fontFamily: "var(--font-sans), sans-serif" }}
              >
                {formatPrice(room.price)}
              </p>
              <p className="text-[11px] text-stone-400 font-light">/ night</p>
            </div>
          </div>
        </div>

        {/* Short details line */}
        <p className="text-[14px] text-stone-500 font-light leading-relaxed line-clamp-2">
          {room.shortDescription}
        </p>

        {/* Amenities Icons / Details */}
        <div className="flex items-center justify-between border-t border-stone-100 pt-4 mt-1 text-[12px] text-stone-450 font-light">
          <div className="flex items-center gap-4">
            <span>{room.size} sq ft</span>
            <span>•</span>
            <span>{room.bedType}</span>
          </div>
          <span className="text-stone-900 font-normal">Max {room.capacity} Guests</span>
        </div>
      </div>
    </Link>
  );
}
