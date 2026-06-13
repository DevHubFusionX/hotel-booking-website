"use client";

import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import Link from "next/link";
import type { Room } from "@/types";

interface RoomListCardProps {
  room: Room & {
    stars?: number;
    city?: string;
    rating?: number;
    reviewCount?: number;
  };
  queryParams?: string;
}

export default function RoomListCard({ room, queryParams = "" }: RoomListCardProps) {
  const starsCount = room.stars || 4;
  const ratingScore = room.rating || 0;
  const reviewCount = room.reviewCount || 0;
  const locationName = room.city || "Monte Vista";

  return (
    <Link
      href={`/rooms/${room.slug}${queryParams}`}
      id={`room-list-${room.slug}`}
      className="group flex flex-col md:flex-row items-stretch gap-0 bg-white rounded-3xl overflow-hidden border border-stone-100 hover:border-stone-200 hover:shadow-xl hover:shadow-stone-200/40 transition-all duration-500"
    >
      {/* Image */}
      <div className="relative w-full md:w-80 lg:w-96 aspect-video md:aspect-auto shrink-0 bg-stone-200 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
          style={{ backgroundImage: `url('${room.images[0] || "/images/rooms/deluxe-king-1.jpg"}')` }}
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          <Badge
            variant="dark"
            className="px-3.5 py-1.5 font-sans text-[10px] uppercase font-semibold tracking-wider bg-stone-950/85 text-white backdrop-blur-md border border-white/10 rounded-full"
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

        {/* Rating overlay bottom-left */}
        {ratingScore > 0 && (
          <div className="absolute bottom-4 left-4 z-10 px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-full border border-stone-200/50 shadow-xs flex items-center gap-1.5 text-[11px] font-medium text-stone-850">
            <span className="text-amber-500">★</span>
            <span>{ratingScore.toFixed(1)}</span>
            <span className="text-stone-400">({reviewCount} reviews)</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between p-6 lg:p-8">
        <div>
          {/* Location details */}
          <p className="text-stone-400 text-[11px] font-semibold tracking-widest uppercase mb-1.5 flex items-center gap-1">
            <span>📍</span> {locationName}
          </p>

          <h3
            className="text-xl lg:text-2xl font-normal text-stone-900 leading-tight tracking-tight mb-2 group-hover:text-stone-600 transition-colors"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            {room.name}
          </h3>
          <p className="text-[14px] text-stone-500 font-light leading-relaxed mb-4 line-clamp-2">
            {room.shortDescription || room.description}
          </p>
          
          <div className="flex items-center gap-4 text-[13px] text-stone-400 font-light">
            <span>{room.size} sq ft</span>
            <span>·</span>
            <span>{room.bedType}</span>
            <span>·</span>
            <span>Max {room.capacity} guests</span>
          </div>
        </div>

        {/* Bottom: Price + Action */}
        <div className="flex items-end justify-between mt-6 pt-6 border-t border-stone-100">
          <div>
            <p 
              className="text-2xl font-semibold text-stone-900 tracking-tight"
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              {formatPrice(room.price)}
            </p>
            <p className="text-xs text-stone-400 font-light">per night</p>
          </div>
          <span className="px-6 py-2.5 rounded-full bg-stone-950 text-white text-[14px] font-light group-hover:bg-stone-800 transition-colors">
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
}
