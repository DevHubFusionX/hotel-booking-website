"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Suite", "Deluxe", "Standard", "Villa"] as const;
const SORT_OPTIONS = [
  { label: "Price: Low → High", value: "price-asc" },
  { label: "Price: High → Low", value: "price-desc" },
  { label: "Name: A → Z", value: "name-asc" },
] as const;

interface Destination {
  cityName: string;
  placeId: string;
  countryName: string;
}

interface RoomsFilterBarProps {
  activeCategory: string;
  sortBy: string;
  searchQuery: string;
  currentDestination: string;
  onCategoryChange: (cat: string) => void;
  onSortChange: (sort: string) => void;
  onSearchChange: (query: string) => void;
  onDestinationChange: (city: string, placeId: string) => void;
  resultCount: number;

  // Semantic Search Props
  isSemanticSearch: boolean;
  onSemanticSearchToggle: (active: boolean) => void;

  // Advanced Filters Props
  selectedChain: string;
  onChainChange: (chain: string) => void;
  selectedType: string;
  onTypeChange: (type: string) => void;
  selectedFacilities: string[];
  onFacilitiesChange: (facs: string[]) => void;
}

export default function RoomsFilterBar({
  activeCategory,
  sortBy,
  searchQuery,
  currentDestination,
  onCategoryChange,
  onSortChange,
  onSearchChange,
  onDestinationChange,
  resultCount,
  isSemanticSearch,
  onSemanticSearchToggle,
  selectedChain,
  onChainChange,
  selectedType,
  onTypeChange,
  selectedFacilities,
  onFacilitiesChange,
}: RoomsFilterBarProps) {
  const [destInput, setDestInput] = useState(currentDestination);
  const [suggestions, setSuggestions] = useState<Destination[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingDestinations, setLoadingDestinations] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Advanced Filters lists
  const [chains, setChains] = useState<{ id: number; name: string }[]>([]);
  const [hotelTypes, setHotelTypes] = useState<{ id: number; name: string }[]>([]);
  const [facilities, setFacilities] = useState<{ facility_id: number; facility: string }[]>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loadingMetadata, setLoadingMetadata] = useState(false);

  // Sync state if prop changes
  useEffect(() => {
    setDestInput(currentDestination);
  }, [currentDestination]);

  // Fetch autocomplete suggestions
  useEffect(() => {
    if (!destInput.trim() || isSemanticSearch) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoadingDestinations(true);
      try {
        const res = await fetch(`/api/destinations?query=${encodeURIComponent(destInput)}`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.destinations || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingDestinations(false);
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(delayDebounceFn);
  }, [destInput, isSemanticSearch]);

  // Fetch Advanced Filter metadata
  useEffect(() => {
    if (!showAdvanced) return;
    if (chains.length > 0) return; // already loaded

    const fetchMetadata = async () => {
      setLoadingMetadata(true);
      try {
        const [chainsRes, typesRes, facsRes] = await Promise.all([
          fetch("/api/chains"),
          fetch("/api/hotel-types"),
          fetch("/api/facilities"),
        ]);
        if (chainsRes.ok) {
          const data = await chainsRes.json();
          setChains(data.chains?.slice(0, 40) || []);
        }
        if (typesRes.ok) {
          const data = await typesRes.json();
          setHotelTypes(data.hotelTypes || []);
        }
        if (facsRes.ok) {
          const data = await facsRes.json();
          setFacilities(data.facilities?.slice(0, 24) || []);
        }
      } catch (err) {
        console.error("Failed to load metadata", err);
      } finally {
        setLoadingMetadata(false);
      }
    };

    fetchMetadata();
  }, [showAdvanced, chains.length]);

  // Close suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (dest: Destination) => {
    setDestInput(dest.cityName);
    setShowSuggestions(false);
    onDestinationChange(dest.cityName, dest.placeId);
  };

  return (
    <div className="sticky top-[72px] z-30 bg-white/80 backdrop-blur-xl border-b border-stone-100 py-4 lg:py-5">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex flex-col gap-4 lg:gap-5">
          
          {/* Row 1: Category Pills & Result Count */}
          <div className="flex items-center justify-between gap-4 border-b border-stone-50 pb-2.5 lg:pb-0 lg:border-none">
            {/* Category Pills - Scrollable on small screens, wraps on large */}
            <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none pb-1.5 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0 lg:flex-wrap scroll-smooth max-w-full">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onCategoryChange(cat.toLowerCase())}
                  className={cn(
                    "px-4.5 py-1.5 rounded-full text-[13px] font-light tracking-wide transition-all duration-300 shrink-0 cursor-pointer",
                    activeCategory === cat.toLowerCase()
                      ? "bg-stone-950 text-white font-normal"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Result count indicator */}
            <span className="text-stone-400 text-[12px] font-light tracking-wide shrink-0 ml-2 whitespace-nowrap">
              {resultCount} {resultCount === 1 ? "result" : "results"}
            </span>
          </div>

          {/* Row 2: Search Autocomplete + Text Filter + Action buttons */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Inputs Group (Destination + query filter) */}
            <div className="flex flex-col sm:flex-row items-stretch gap-3 flex-1">
              
              {/* Destination Search */}
              {!isSemanticSearch && (
                <div className="relative flex-1 sm:flex-none sm:w-1/2 lg:w-48 xl:w-56" ref={dropdownRef}>
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 text-xs">
                    📍
                  </span>
                  <input
                    type="text"
                    placeholder="Search destination..."
                    value={destInput}
                    onChange={(e) => {
                      setDestInput(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-full py-2.5 pl-9 pr-4 text-[13px] font-light text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-400 transition-colors h-10"
                  />
                  
                  {/* Autocomplete Suggestions */}
                  {showSuggestions && (destInput.trim() !== "" || suggestions.length > 0) && (
                    <div className="absolute left-0 right-0 mt-2 bg-white border border-stone-200 rounded-2xl shadow-lg z-50 overflow-hidden max-h-60 overflow-y-auto">
                      {loadingDestinations && (
                        <div className="px-4 py-3 text-stone-400 text-xs font-light">
                          Searching destinations...
                        </div>
                      )}
                      {!loadingDestinations && suggestions.length === 0 && (
                        <div className="px-4 py-3 text-stone-450 text-xs font-light">
                          No destinations found.
                        </div>
                      )}
                      {suggestions.map((dest) => (
                        <button
                          key={`${dest.cityName}-${dest.placeId}`}
                          onClick={() => handleSelect(dest)}
                          className="w-full text-left px-4 py-3 hover:bg-stone-50 text-[12.5px] font-light text-stone-800 transition-colors border-b border-stone-100 last:border-0 cursor-pointer"
                        >
                          <span className="font-medium text-stone-900">{dest.cityName}</span>, {dest.countryName}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Filter / Semantic Search input */}
              <div className="relative flex-1">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                  {isSemanticSearch ? "✦" : "🔍"}
                </span>
                <input
                  type="text"
                  placeholder={isSemanticSearch ? "Describe your stay (e.g. villa in Paris)..." : "Filter stays..."}
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className={cn(
                    "w-full bg-stone-50 border rounded-full py-2.5 pl-9 pr-4 text-[13px] font-light text-stone-900 placeholder:text-stone-400 focus:outline-none transition-all h-10",
                    isSemanticSearch 
                      ? "border-indigo-200 focus:border-indigo-500 bg-indigo-50/10"
                      : "border-stone-200 focus:border-stone-400"
                  )}
                />
              </div>
            </div>

            {/* Actions Group (Sort + AI Search + Advanced Filters) */}
            <div className="flex items-center gap-2.5 overflow-x-auto scrollbar-none pb-1 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 shrink-0">
              
              {/* Sort Selector with custom arrow indicator */}
              <div className="relative shrink-0">
                <select
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value)}
                  className="bg-stone-50 border border-stone-200 rounded-full py-2 pl-4 pr-9 text-[13px] font-light text-stone-700 focus:outline-none focus:border-stone-400 transition-colors cursor-pointer min-w-[130px] appearance-none h-10"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-[10px]">
                  ▼
                </span>
              </div>

              {/* AI Search Toggle */}
              <button
                onClick={() => {
                  onSemanticSearchToggle(!isSemanticSearch);
                  onSearchChange(""); // clear query on toggle to avoid mismatched state
                }}
                className={cn(
                  "px-4.5 py-2 rounded-full border text-[13px] font-light transition-all cursor-pointer flex items-center gap-1.5 justify-center shrink-0 h-10 bg-white",
                  isSemanticSearch
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm font-normal"
                    : "border-stone-200 text-stone-700 hover:bg-stone-50"
                )}
              >
                <span>✦</span> AI Search
              </button>

              {/* Advanced Filters Toggle */}
              <button
                onClick={() => setShowAdvanced(!showAdvanced)}
                className={cn(
                  "px-4.5 py-2 rounded-full border text-[13px] font-light transition-all cursor-pointer flex items-center gap-1.5 justify-center shrink-0 h-10 bg-white",
                  showAdvanced
                    ? "bg-stone-950 border-stone-950 text-white font-normal"
                    : "border-stone-200 text-stone-700 hover:bg-stone-50"
                )}
              >
                <span>⚙</span> Filters
              </button>

            </div>

          </div>
        </div>

        {/* Collapsible Advanced Filters Drawer */}
        {showAdvanced && (
          <div className="border-t border-stone-100 mt-5 pt-5 animate-fade-in">
            {loadingMetadata ? (
              <div className="text-center py-6 text-stone-400 font-light text-[14px]">
                Loading filter categories...
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Hotel Type */}
                <div>
                  <label className="block text-stone-400 text-[11px] uppercase tracking-wider mb-2 font-medium">
                    Hotel Classification
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => onTypeChange(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-2.5 px-4 text-[13px] font-light text-stone-700 focus:outline-none focus:border-stone-400"
                  >
                    <option value="">All Classifications</option>
                    {hotelTypes.map((type) => (
                      <option key={type.id} value={type.name}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Chain */}
                <div>
                  <label className="block text-stone-400 text-[11px] uppercase tracking-wider mb-2 font-medium">
                    Brand / Chain
                  </label>
                  <select
                    value={selectedChain}
                    onChange={(e) => onChainChange(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-2.5 px-4 text-[13px] font-light text-stone-700 focus:outline-none focus:border-stone-400"
                  >
                    <option value="">All Brands / Chains</option>
                    {chains.map((chain) => (
                      <option key={chain.id} value={chain.name}>
                        {chain.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Facilities */}
                <div className="md:col-span-2">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-stone-400 text-[11px] uppercase tracking-wider font-medium">
                      Hotel Facilities
                    </label>
                    {selectedFacilities.length > 0 && (
                      <button
                        onClick={() => onFacilitiesChange([])}
                        className="text-[11px] text-stone-400 hover:text-stone-700 underline font-light"
                      >
                        Clear Facilities
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pr-2">
                    {facilities.map((fac) => {
                      const isSelected = selectedFacilities.includes(fac.facility);
                      return (
                        <button
                          key={fac.facility_id}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              onFacilitiesChange(selectedFacilities.filter((f) => f !== fac.facility));
                            } else {
                              onFacilitiesChange([...selectedFacilities, fac.facility]);
                            }
                          }}
                          className={cn(
                            "px-4 py-1.5 rounded-full text-[12px] font-light transition-all duration-350 cursor-pointer",
                            isSelected
                              ? "bg-stone-900 text-white border border-stone-900"
                              : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-50"
                          )}
                        >
                          {fac.facility}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
