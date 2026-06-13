"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Destination {
  cityName: string;
  placeId: string;
  countryName: string;
}

export default function HeroSection() {
  const router = useRouter();
  
  const todayStr = new Date().toISOString().split("T")[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const [destInput, setDestInput] = useState("New York");
  const [destination, setDestination] = useState("New York");
  const [placeId, setPlaceId] = useState("");
  const [checkIn, setCheckIn] = useState(todayStr);
  const [checkOut, setCheckOut] = useState(tomorrowStr);
  const [guests, setGuests] = useState(2);

  // Suggestions state
  const [suggestions, setSuggestions] = useState<Destination[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
  };

  const handleCheckInChange = (newVal: string) => {
    setCheckIn(newVal);
    if (newVal >= checkOut) {
      const nextDay = new Date(new Date(newVal).getTime() + 86400000).toISOString().split("T")[0];
      setCheckOut(nextDay);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams({
      destination,
      placeId,
      checkIn,
      checkOut,
      guests: guests.toString(),
    }).toString();
    
    router.push(`/rooms?${query}`);
  };

  return (
    <section id="hero" className="relative min-h-screen md:h-screen flex flex-col justify-center items-center overflow-hidden py-16 md:py-0">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[slow-zoom_20s_ease-in-out_infinite_alternate]"
        style={{ backgroundImage: "url('/images/hero/hero-bg.jpg')" }}
      />
      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Main Content Centered */}
      <div className="relative z-10 container mx-auto px-6 md:px-8 flex flex-col items-center text-center my-auto pt-16 md:pt-0">
        <p className="text-white text-[13px] font-light tracking-[0.3em] uppercase mb-8">
          let's make your stay unforgettable!
        </p>
        
        <h1 className="text-white text-5xl md:text-7xl lg:text-[90px] font-normal leading-[1.1] tracking-tighter max-w-5xl" style={{ fontFamily: "var(--font-sans), sans-serif" }}>
          Redefining the <br /> Art of Hospitality
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-12">
          <Link
            href="/rooms"
            className="px-8 py-3 rounded-full bg-white text-stone-950 text-[15px] font-semibold hover:bg-stone-200 transition-all duration-300 shadow-md"
          >
            Explore Stays
          </Link>
        </div>
      </div>

      {/* Search Bar Floating at Bottom / Inline on Mobile */}
      <div className="relative md:absolute md:bottom-12 md:left-1/2 md:-translate-x-1/2 z-20 w-full max-w-4xl px-6 mt-8 md:mt-0">
        <form
          onSubmit={handleSearchSubmit}
          className="relative w-full p-3 bg-white/15 backdrop-blur-xl rounded-2xl md:rounded-full border border-white/20 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-1 items-center shadow-2xl"
        >
          {/* Destination */}
          <div className="relative flex flex-col px-4 border-b md:border-b-0 md:border-r border-white/10 last:border-none pb-2 md:pb-0" ref={dropdownRef}>
            <label className="text-[9px] font-semibold tracking-wider text-white/60 uppercase mb-1">
              Destination
            </label>
            <div className="relative flex items-center">
              <span className="text-white/50 text-xs mr-2">📍</span>
              <input
                type="text"
                placeholder="Where to?"
                value={destInput}
                onChange={(e) => {
                  setDestInput(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full bg-transparent border-none text-white placeholder:text-white/60 focus:outline-none text-[13px] font-light"
              />
            </div>

            {/* Suggestions */}
            {showSuggestions && (destInput.trim() !== "" || suggestions.length > 0) && (
              <div className="absolute left-0 right-0 top-full mt-3 bg-stone-950 border border-stone-850 rounded-2xl shadow-2xl z-50 overflow-hidden max-h-60 overflow-y-auto">
                {loadingSuggestions && (
                  <div className="px-4 py-3 text-stone-400 text-xs font-light">Searching...</div>
                )}
                {!loadingSuggestions && suggestions.length === 0 && (
                  <div className="px-4 py-3 text-stone-500 text-xs font-light">No destinations found.</div>
                )}
                {suggestions.map((dest) => (
                  <button
                    key={`${dest.cityName}-${dest.placeId}`}
                    type="button"
                    onClick={() => handleSelectDestination(dest)}
                    className="w-full text-left px-4 py-3 hover:bg-stone-900 text-[12.5px] font-light text-stone-300 transition-colors border-b border-stone-850 last:border-0 cursor-pointer"
                  >
                    <span className="font-semibold text-white">{dest.cityName}</span>, {dest.countryName}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Check-In */}
          <div className="flex flex-col px-4 border-b md:border-b-0 md:border-r border-white/10 last:border-none pb-2 md:pb-0">
            <label className="text-[9px] font-semibold tracking-wider text-white/60 uppercase mb-1">
              Check-In
            </label>
            <input
              type="date"
              min={todayStr}
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="w-full bg-transparent border-none text-white focus:outline-none text-[13px] font-light cursor-pointer scheme-dark"
            />
          </div>

          {/* Check-Out */}
          <div className="flex flex-col px-4 border-b md:border-b-0 md:border-r border-white/10 last:border-none pb-2 md:pb-0">
            <label className="text-[9px] font-semibold tracking-wider text-white/60 uppercase mb-1">
              Check-Out
            </label>
            <input
              type="date"
              min={checkIn || todayStr}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full bg-transparent border-none text-white focus:outline-none text-[13px] font-light cursor-pointer scheme-dark"
            />
          </div>

          {/* Guests and Submit Group */}
          <div className="flex items-center justify-between px-4 md:px-0 md:pl-4 gap-2 pb-2 md:pb-0">
            <div className="flex flex-col flex-1 relative">
              <label className="text-[9px] font-semibold tracking-wider text-white/60 uppercase mb-1">
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full bg-transparent border-none text-white focus:outline-none text-[13px] font-light cursor-pointer appearance-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n} className="bg-stone-950 text-white">
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="bg-white text-stone-950 px-8 py-3 rounded-full font-medium text-[13px] hover:bg-stone-200 transition-colors shrink-0 cursor-pointer"
            >
              Search
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
