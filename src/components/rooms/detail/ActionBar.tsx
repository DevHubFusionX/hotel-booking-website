"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Room } from "@/types";

interface ActionBarProps {
  room: Room;
}

export default function ActionBar({ room }: ActionBarProps) {
  return (
    <div className="sticky top-0 z-40 bg-stone-950/80 backdrop-blur-2xl border-b border-stone-900/60 shadow-lg shadow-black/20">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="flex items-center justify-between py-4">
          
          {/* Left: Room name + price */}
          <div className="flex items-center gap-6">
            <h2
              className="text-stone-200 text-[15px] font-medium tracking-tight hidden md:block"
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              {room.name}
            </h2>
            <div className="flex items-baseline gap-1.5">
              <span className="text-amber-400 text-[19px] font-semibold">
                {formatPrice(room.price)}
              </span>
              <span className="text-stone-400 text-[11px] font-light uppercase tracking-wider">
                / night
              </span>
            </div>
          </div>

          {/* Right: Quick actions */}
          <div className="flex items-center gap-3.5">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full border border-stone-800 text-stone-300 text-[12.5px] font-medium hover:bg-stone-900/40 hover:text-white transition-all duration-300 hidden sm:inline-flex"
            >
              Ask Concierge
            </Link>
            <Link
              href={`/booking?hotelId=${room.id}&roomName=${encodeURIComponent(room.name)}&price=${room.price}&checkIn=${new Date().toISOString().split("T")[0]}&checkOut=${new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0]}&guests=2`}
              className="px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-stone-950 text-[12.5px] font-semibold tracking-wide shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 hover:scale-102 transition-all duration-300"
            >
              Reserve Now
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
