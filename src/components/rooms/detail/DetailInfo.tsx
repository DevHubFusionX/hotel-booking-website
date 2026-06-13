"use client";

import { useState } from "react";
import type { Room } from "@/types";

interface DetailInfoProps {
  room: Room;
}

export default function DetailInfo({ room }: DetailInfoProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const descriptionLimit = 300;
  const isLongDescription = room.description.length > descriptionLimit;
  
  const displayDescription = isLongDescription && !isExpanded
    ? room.description.substring(0, descriptionLimit).trim() + "..."
    : room.description;

  return (
    <div className="space-y-10 animate-fade-in">
      
      {/* Description */}
      <div>
        <h2 className="text-stone-900 text-[22px] font-medium tracking-tight mb-4"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          About This Property
        </h2>
        <div className="text-stone-600 text-[15px] font-light leading-[1.8] max-w-3xl">
          <p className="whitespace-pre-line">
            {displayDescription}
          </p>
          {isLongDescription && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="ml-1 text-stone-900 font-medium underline text-[13.5px] cursor-pointer hover:text-stone-700 transition-colors"
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          )}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <h2 className="text-stone-900 text-[22px] font-medium tracking-tight mb-5"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          Amenities
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3.5 gap-x-8">
          {room.amenities.map((amenity) => (
            <div
              key={amenity}
              className="flex items-center gap-3 py-1 group"
            >
              <span className="text-stone-400 text-xs shrink-0">✓</span>
              <span className="text-stone-700 text-[14px] font-light leading-none">
                {amenity}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Key Details */}
      <div>
        <h2 className="text-stone-900 text-[22px] font-medium tracking-tight mb-5"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          Key Details
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Check-in", value: "3:00 PM", icon: "→" },
            { label: "Check-out", value: "11:00 AM", icon: "←" },
            { label: "Cancellation", value: "Free (48h)", icon: "✓" },
            { label: "Max Guests", value: `${room.capacity || 2} Guests`, icon: "👤" },
          ].map((rule) => (
            <div
              key={rule.label}
              className="flex items-center gap-3.5 py-4 px-4 bg-stone-50 border border-stone-150 rounded-2xl"
            >
              <span className="w-8 h-8 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-500 text-xs shrink-0">
                {rule.icon}
              </span>
              <div>
                <p className="text-stone-400 text-[9px] font-semibold uppercase tracking-wider">
                  {rule.label}
                </p>
                <p
                  className="text-stone-900 text-[13px] font-medium mt-0.5"
                  style={{ fontFamily: "var(--font-sans), sans-serif" }}
                >
                  {rule.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
