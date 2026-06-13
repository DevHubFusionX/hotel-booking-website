"use client";

import { useState, useEffect, useRef } from "react";
import type { Room } from "@/types";
import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

interface Destination {
  cityName: string;
  placeId: string;
  countryName: string;
}

interface RoomSelectorProps {
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  onSelectRoom: (room: Room, checkIn: string, checkOut: string, guests: number) => void;
}

export default function RoomSelector({
  initialCheckIn = "",
  initialCheckOut = "",
  initialGuests = 2,
  onSelectRoom,
}: RoomSelectorProps) {
  const todayStr = new Date().toISOString().split("T")[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [checkIn, setCheckIn] = useState(initialCheckIn || todayStr);
  const [checkOut, setCheckOut] = useState(initialCheckOut || tomorrowStr);
  const [guests, setGuests] = useState(initialGuests);
  const [destination, setDestination] = useState("New York");
  const [placeId, setPlaceId] = useState("");
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(false);

  // Destination Autocomplete State
  const [destInput, setDestInput] = useState("New York");
  const [suggestions, setSuggestions] = useState<Destination[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fetch hotels for destination
  const fetchStays = async (city: string, pId: string) => {
    setLoading(true);
    try {
      const url = `/api/hotels?cityName=${encodeURIComponent(city)}&placeId=${encodeURIComponent(pId)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setRooms(data.hotels || []);
      }
    } catch (err) {
      console.error("Failed to fetch hotels for selector", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch initial hotels on mount
  useEffect(() => {
    fetchStays(destination, placeId);
  }, []);

  // Fetch autocomplete suggestions
  useEffect(() => {
    if (!destInput.trim()) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoadingSuggestions(true);
      try {
        const res = await fetch(`/api/destinations?query=${encodeURIComponent(destInput)}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.destinations || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingSuggestions(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [destInput]);

  // Click outside suggestions close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectDestination = (dest: Destination) => {
    setDestInput(dest.cityName);
    setDestination(dest.cityName);
    setPlaceId(dest.placeId);
    setShowSuggestions(false);
    fetchStays(dest.cityName, dest.placeId);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchStays(destination, placeId);
  };

  // Handle min check-out date update when check-in changes
  const handleCheckInChange = (newVal: string) => {
    setCheckIn(newVal);
    if (newVal >= checkOut) {
      const nextDay = new Date(new Date(newVal).getTime() + 86400000).toISOString().split("T")[0];
      setCheckOut(nextDay);
    }
  };

  return (
    <div className="w-full flex flex-col gap-10">
      {/* Search Header Bar */}
      <div className="bg-stone-50 border border-stone-200 p-6 lg:p-8 rounded-3xl shadow-sm">
        <h3
          className="text-stone-900 text-lg font-normal mb-5 flex items-center gap-2"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          <span>🗓</span> Find Available Sanctuaries
        </h3>

        <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          {/* Destination */}
          <div className="relative flex flex-col gap-1.5" ref={dropdownRef}>
            <label className="text-[10px] font-semibold tracking-widest uppercase text-stone-400">
              Destination / City
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-xs">📍</span>
              <input
                type="text"
                placeholder="e.g. New York, Paris"
                value={destInput}
                onChange={(e) => {
                  setDestInput(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full bg-white border border-stone-200 rounded-xl py-3 pl-9 pr-4 text-[13px] font-light text-stone-900 focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-100 transition-all h-11"
              />
            </div>

            {showSuggestions && (destInput.trim() !== "" || suggestions.length > 0) && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-stone-200 rounded-2xl shadow-xl z-50 overflow-hidden max-h-60 overflow-y-auto">
                {loadingSuggestions && (
                  <div className="px-4 py-3 text-stone-400 text-xs font-light">Searching...</div>
                )}
                {!loadingSuggestions && suggestions.length === 0 && (
                  <div className="px-4 py-3 text-stone-450 text-xs font-light">No destinations found.</div>
                )}
                {suggestions.map((dest) => (
                  <button
                    key={`${dest.cityName}-${dest.placeId}`}
                    type="button"
                    onClick={() => handleSelectDestination(dest)}
                    className="w-full text-left px-4 py-3 hover:bg-stone-50 text-[12.5px] font-light text-stone-800 transition-colors border-b border-stone-100 last:border-0 cursor-pointer"
                  >
                    <span className="font-medium text-stone-900">{dest.cityName}</span>, {dest.countryName}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Check-In */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold tracking-widest uppercase text-stone-400">
              Arrival Date
            </label>
            <input
              type="date"
              min={todayStr}
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="w-full bg-white border border-stone-200 rounded-xl py-3 px-4 text-[13px] font-light text-stone-700 focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-100 transition-all h-11 cursor-pointer"
            />
          </div>

          {/* Check-Out */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold tracking-widest uppercase text-stone-400">
              Departure Date
            </label>
            <input
              type="date"
              min={checkIn || todayStr}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-white border border-stone-200 rounded-xl py-3 px-4 text-[13px] font-light text-stone-700 focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-100 transition-all h-11 cursor-pointer"
            />
          </div>

          {/* Guests */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="text-[10px] font-semibold tracking-widest uppercase text-stone-400">
              Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full bg-white border border-stone-200 rounded-xl py-3 px-4 text-[13px] font-light text-stone-700 focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-100 transition-all h-11 appearance-none cursor-pointer"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "Guest" : "Guests"}
                </option>
              ))}
            </select>
            <span className="absolute right-4 bottom-3.5 pointer-events-none text-stone-400 text-[9px]">▼</span>
          </div>
        </form>
      </div>

      {/* Available Stays Selection Grid */}
      <div>
        <h4 className="text-stone-900 text-xl font-normal mb-8 pb-3 border-b border-stone-100">
          Select Your Sanctuary Suite
        </h4>

        {loading ? (
          /* Premium loading shimmer state */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse border border-stone-100 rounded-3xl p-5 flex flex-col gap-4">
                <div className="w-full aspect-16/10 bg-stone-200 rounded-2xl" />
                <div className="h-6 bg-stone-200 rounded-sm w-3/4" />
                <div className="h-4 bg-stone-200 rounded-sm w-1/3" />
                <div className="h-10 bg-stone-200 rounded-full w-full mt-2" />
              </div>
            ))}
          </div>
        ) : rooms.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-stone-200 rounded-3xl">
            <p className="text-stone-400 text-[15px] font-light">No luxury rooms found for the selected destination.</p>
            <button
              onClick={() => {
                setDestInput("New York");
                setDestination("New York");
                fetchStays("New York", "");
              }}
              className="mt-4 text-[13px] text-stone-900 hover:text-stone-600 underline font-medium"
            >
              Reset to New York
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
            {rooms.map((room) => {
              const starsCount = (room as any).stars || 4;
              return (
                <div
                  key={room.id}
                  className="group flex flex-col bg-white border border-stone-150 rounded-3xl overflow-hidden shadow-xs hover:shadow-xl hover:shadow-stone-200/30 transition-all duration-500"
                >
                  {/* Room Image with overlay */}
                  <div className="relative w-full aspect-16/10 bg-stone-100 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-103 transition-transform duration-700"
                      style={{ backgroundImage: `url('${room.images[0] || "/images/rooms/deluxe-king-1.jpg"}')` }}
                    />
                    <div className="absolute top-4 left-4 z-10">
                      <Badge variant="dark" className="bg-stone-950/80 text-white backdrop-blur-md px-3 py-1">
                        {starsCount}-Star {room.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Room details */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h5
                          className="text-stone-900 text-[18px] font-normal leading-snug group-hover:text-stone-600 transition-colors"
                          style={{ fontFamily: "var(--font-sans), sans-serif" }}
                        >
                          {room.name}
                        </h5>
                        <div className="text-right shrink-0">
                          <span className="text-[17px] font-semibold text-stone-950">{formatPrice(room.price)}</span>
                          <span className="text-[10px] text-stone-400 block font-light">/ night</span>
                        </div>
                      </div>

                      <p className="text-stone-450 text-[13.5px] font-light leading-relaxed line-clamp-2 mb-4">
                        {room.shortDescription}
                      </p>

                      {/* Info Icons bar */}
                      <div className="flex items-center gap-4 text-stone-400 text-[11px] font-light">
                        <span>📏 {room.size} sq ft</span>
                        <span>•</span>
                        <span>🛏 {room.bedType}</span>
                        <span>•</span>
                        <span>👥 Max {room.capacity}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectRoom(room, checkIn, checkOut, guests)}
                      className="w-full py-3 bg-stone-950 text-white text-[13px] font-medium rounded-xl hover:bg-stone-850 hover:shadow-md transition-all duration-300 cursor-pointer"
                    >
                      Select Room & Continue
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
