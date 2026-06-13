"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import type { Room } from "@/types";
import RoomsFilterBar from "@/components/rooms/RoomsFilterBar";
import RoomCard from "@/components/rooms/RoomCard";
import RoomListCard from "@/components/rooms/RoomListCard";
import ViewToggle from "@/components/rooms/ViewToggle";

interface RoomsGridProps {
  initialRooms: Room[];
  initialSearchQuery?: string;
  initialDestination?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
}

export default function RoomsGrid({
  initialRooms,
  initialSearchQuery = "",
  initialDestination = "New York",
  checkIn = "",
  checkOut = "",
  guests = "",
}: RoomsGridProps) {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("price-asc");
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [destination, setDestination] = useState(initialDestination);
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");

  // Extract and build query string for stay parameters
  const getStayParamsQueryString = () => {
    const params = new URLSearchParams();
    if (checkIn) params.append("checkIn", checkIn);
    if (checkOut) params.append("checkOut", checkOut);
    if (guests) params.append("guests", guests);
    const str = params.toString();
    return str ? `?${str}` : "";
  };

  const stayParamsQuery = getStayParamsQueryString();

  // Semantic Search & Advanced Filters States
  const [isSemanticSearch, setIsSemanticSearch] = useState(false);
  const [selectedChain, setSelectedChain] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);

  // Ref to prevent run on initial mount for toggle
  const isFirstToggle = useRef(true);

  // Fetch hotels when destination changes
  const handleDestinationChange = async (city: string, placeId: string) => {
    setLoading(true);
    setDestination(city);
    try {
      const res = await fetch(
        `/api/hotels?cityName=${encodeURIComponent(city)}&placeId=${encodeURIComponent(placeId)}`
      );
      if (res.ok) {
        const data = await res.json();
        setRooms(data.hotels || []);
      }
    } catch (err) {
      console.error("Failed to fetch hotels for destination", err);
    } finally {
      setLoading(false);
    }
  };

  // Debounced Semantic Search Effect
  useEffect(() => {
    if (!isSemanticSearch || !searchQuery.trim()) {
      if (isSemanticSearch && !searchQuery.trim()) {
        setRooms([]);
      }
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/hotels/search?query=${encodeURIComponent(searchQuery)}`);
        if (res.ok) {
          const data = await res.json();
          setRooms(data.hotels || []);
        }
      } catch (err) {
        console.error("Semantic search failed:", err);
      } finally {
        setLoading(false);
      }
    }, 800); // 800ms debounce

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, isSemanticSearch]);

  // Toggle semantic search
  useEffect(() => {
    if (isFirstToggle.current) {
      isFirstToggle.current = false;
      return;
    }

    if (!isSemanticSearch) {
      // Restore destination hotels
      handleDestinationChange(destination, "");
    } else {
      // Clear rooms for semantic search
      setRooms([]);
    }
  }, [isSemanticSearch]);

  const filteredRooms = useMemo(() => {
    let list = [...rooms];

    // Filter by category
    if (activeCategory !== "all") {
      list = list.filter(
        (r) => r.category.toLowerCase() === activeCategory
      );
    }

    // Local filter (only when not doing server-side semantic search)
    if (!isSemanticSearch && searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q)
      );
    }

    // Filter by Brand / Chain
    if (selectedChain) {
      const chainLower = selectedChain.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(chainLower) ||
          r.description.toLowerCase().includes(chainLower)
      );
    }

    // Filter by Classification (Type)
    if (selectedType) {
      const typeLower = selectedType.toLowerCase();
      // Remove trailing "s" if exists, for match flexibility (e.g. Hotels -> hotel, Resorts -> resort)
      const singularType = typeLower.endsWith("s") ? typeLower.slice(0, -1) : typeLower;
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(singularType) ||
          r.description.toLowerCase().includes(singularType) ||
          r.category.toLowerCase().includes(singularType)
      );
    }

    // Filter by Facilities
    if (selectedFacilities.length > 0) {
      list = list.filter((r) => {
        return selectedFacilities.every((fac) => {
          const facLower = fac.toLowerCase();
          return r.amenities.some((amenity) =>
            amenity.toLowerCase().includes(facLower)
          );
        });
      });
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return list;
  }, [rooms, activeCategory, sortBy, searchQuery, isSemanticSearch, selectedChain, selectedType, selectedFacilities]);

  return (
    <>
      {/* Sticky Filter Bar */}
      <RoomsFilterBar
        activeCategory={activeCategory}
        sortBy={sortBy}
        searchQuery={searchQuery}
        currentDestination={destination}
        onCategoryChange={setActiveCategory}
        onSortChange={setSortBy}
        onSearchChange={setSearchQuery}
        onDestinationChange={handleDestinationChange}
        resultCount={filteredRooms.length}

        // Semantic Search props
        isSemanticSearch={isSemanticSearch}
        onSemanticSearchToggle={setIsSemanticSearch}

        // Advanced Filters props
        selectedChain={selectedChain}
        onChainChange={setSelectedChain}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedFacilities={selectedFacilities}
        onFacilitiesChange={setSelectedFacilities}
      />

      {/* Results */}
      <section className="py-12 bg-stone-50 min-h-[60vh]">
        <div className="container mx-auto px-8 lg:px-12">
          {/* View Toggle Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="text-stone-500 text-[15px] font-light">
              {loading ? (
                isSemanticSearch ? (
                  <span>Querying AI semantic database for <span className="text-stone-900 font-normal">"{searchQuery}"</span>...</span>
                ) : (
                  <span>Finding luxury stays in <span className="text-stone-900 font-normal">{destination}</span>...</span>
                )
              ) : isSemanticSearch ? (
                searchQuery ? (
                  <span>
                    Found{" "}
                    <span className="text-stone-900 font-normal">
                      {filteredRooms.length}
                    </span>{" "}
                    semantic matches for <span className="text-stone-900 font-normal">"{searchQuery}"</span>
                  </span>
                ) : (
                  <span>Type a description to search stays with AI...</span>
                )
              ) : (
                <span>
                  Showing{" "}
                  <span className="text-stone-900 font-normal">
                    {filteredRooms.length}
                  </span>{" "}
                  available stays in <span className="text-stone-900 font-normal">{destination}</span>
                </span>
              )}
            </div>
            <ViewToggle view={view} onViewChange={setView} />
          </div>

          {loading ? (
            /* Shimmer Skeleton Loading State */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse flex flex-col gap-4">
                  <div className="w-full aspect-4/3 bg-stone-200 rounded-2xl" />
                  <div className="h-5 bg-stone-200 rounded-sm w-3/4" />
                  <div className="h-4 bg-stone-200 rounded-sm w-1/2" />
                </div>
              ))}
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-stone-400 text-lg font-light mb-2">
                {isSemanticSearch && !searchQuery ? "Enter a search query above" : "No stays match your criteria"}
              </p>
              <p className="text-stone-400 text-[15px] font-light">
                {isSemanticSearch && !searchQuery
                  ? "Describe your ideal room, e.g., 'quiet resort with private pool near beach'."
                  : "Try adjusting your filters or resetting them."}
              </p>
              <button
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                  setSelectedChain("");
                  setSelectedType("");
                  setSelectedFacilities([]);
                  if (isSemanticSearch) setIsSemanticSearch(false);
                }}
                className="mt-6 px-6 py-2.5 rounded-full border border-stone-300 text-stone-900 text-[14px] font-light hover:bg-stone-900 hover:text-white transition-colors cursor-pointer"
              >
                Reset Search & Filters
              </button>
            </div>
          ) : view === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 animate-fade-in">
              {filteredRooms.map((room) => (
                <div key={room.id} className="relative">
                  {/* Semantic relevance score badge */}
                  {(room as any).score !== undefined && (
                    <div className="absolute top-4 right-4 z-10 bg-indigo-600/95 backdrop-blur-sm text-white text-[11px] uppercase tracking-wider font-semibold py-1 px-3 rounded-full border border-indigo-400/20 shadow-md">
                      Match Score: {((room as any).score * 100).toFixed(0)}%
                    </div>
                  )}
                  <RoomCard room={room} queryParams={stayParamsQuery} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-6 animate-fade-in">
              {filteredRooms.map((room) => (
                <div key={room.id} className="relative">
                  {/* Semantic relevance score badge */}
                  {(room as any).score !== undefined && (
                    <div className="absolute top-4 right-4 z-10 bg-indigo-600/95 backdrop-blur-sm text-white text-[11px] uppercase tracking-wider font-semibold py-1 px-3 rounded-full border border-indigo-400/20 shadow-md">
                      Match Score: {((room as any).score * 100).toFixed(0)}%
                    </div>
                  )}
                  <RoomListCard room={room} queryParams={stayParamsQuery} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
