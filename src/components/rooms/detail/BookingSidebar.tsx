"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import type { Room } from "@/types";

interface BookingSidebarProps {
  room: Room;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

interface HotelRate {
  offerId: string;
  name: string;
  price: number;
  cancellationPolicy: string;
  breakfastIncluded: boolean;
}

export default function BookingSidebar({
  room,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
}: BookingSidebarProps) {
  const [checkIn, setCheckIn] = useState(
    initialCheckIn || new Date().toISOString().split("T")[0]
  );
  const [checkOut, setCheckOut] = useState(
    initialCheckOut || new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0] // default 2 nights
  );
  const [guests, setGuests] = useState(initialGuests || 2);
  const [rates, setRates] = useState<HotelRate[]>([]);
  const [selectedRate, setSelectedRate] = useState<HotelRate | null>(null);
  const [loadingRates, setLoadingRates] = useState(false);

  // Dynamic Stay Price calculation
  const getNumNights = () => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = end.getTime() - start.getTime();
    if (isNaN(diffTime) || diffTime <= 0) return 0;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const nights = getNumNights();

  // Fetch real-time available rooms and rates
  useEffect(() => {
    if (!checkIn || !checkOut || nights <= 0) {
      setRates([]);
      setSelectedRate(null);
      return;
    }

    const loadRates = async () => {
      setLoadingRates(true);
      try {
        const res = await fetch("/api/liteapi/rates", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            hotelIds: [room.id],
            occupancies: [
              {
                rooms: 1,
                adults: guests,
              },
            ],
            currency: "USD",
            guestNationality: "US",
            checkin: checkIn,
            checkout: checkOut,
          }),
        });

        if (!res.ok) {
          throw new Error("Failed to fetch rates");
        }

        const data = await res.json();
        
        // Parse rates from LiteAPI response
        const hotelRatesData = data.data?.[0]?.rates || [];
        if (hotelRatesData.length > 0) {
          const mappedRates: HotelRate[] = hotelRatesData.map((r: any, idx: number) => ({
            offerId: r.offerId || r.rateId || `mock-offer-${idx}`,
            name: r.name || r.roomName || r.roomType || `Sanctuary Room ${idx + 1}`,
            price: r.price || (room.price + idx * 40),
            cancellationPolicy: r.cancellationPolicy?.refundable ? "Refundable" : "Non-Refundable",
            breakfastIncluded: !!r.cancellationPolicy?.breakfastIncluded || false,
          }));
          setRates(mappedRates);
          setSelectedRate(mappedRates[0]);
        } else {
          // Fallback to mock rates if empty rates returned
          generateMockRates();
        }
      } catch (err: any) {
        console.warn("Using sandbox fallback rates:", err.message);
        generateMockRates();
      } finally {
        setLoadingRates(false);
      }
    };

    const generateMockRates = () => {
      const basePrice = room.price;
      const mockList: HotelRate[] = [
        {
          offerId: `offer-${room.id}-standard`,
          name: `${room.name} (Room Only)`,
          price: basePrice,
          cancellationPolicy: "Refundable",
          breakfastIncluded: false,
        },
        {
          offerId: `offer-${room.id}-breakfast`,
          name: `${room.name} (Breakfast Included)`,
          price: basePrice + 35,
          cancellationPolicy: "Refundable",
          breakfastIncluded: true,
        },
        {
          offerId: `offer-${room.id}-premium`,
          name: `${room.name} (Premium Club Access)`,
          price: Math.round(basePrice * 1.35),
          cancellationPolicy: "Refundable",
          breakfastIncluded: true,
        },
      ];
      setRates(mockList);
      setSelectedRate(mockList[0]);
    };

    loadRates();
  }, [checkIn, checkOut, guests, room.id, room.price, room.name, nights]);

  // Pricing calculations based on selected rate
  const ratePricePerNight = selectedRate ? selectedRate.price : room.price;
  const subtotal = ratePricePerNight * (nights || 1);
  const taxAndFees = subtotal * 0.12;
  const total = subtotal + taxAndFees;

  return (
    <div className="lg:sticky lg:top-24">
      {/* Booking Card */}
      <div className="border border-stone-200/80 rounded-3xl p-8 bg-white/95 backdrop-blur-md shadow-lg transition-shadow duration-300">
        
        {/* Pricing Info */}
        <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-stone-100">
          <div className="flex items-baseline gap-1.5">
            <p
              className="text-4xl font-normal text-stone-900 tracking-tight"
              style={{ fontFamily: "var(--font-sans), sans-serif" }}
            >
              {formatPrice(ratePricePerNight)}
            </p>
            <span className="text-stone-400 text-[13px] font-light">
              / night
            </span>
          </div>
          {(room as any).stars && (
            <div className="flex items-center gap-0.5 text-amber-500 text-xs">
              {"★".repeat((room as any).stars)}
            </div>
          )}
        </div>

        {/* Date Selection Grid */}
        <div className="grid grid-cols-2 gap-3.5 mb-4">
          <div>
            <label className="block text-stone-400 text-[10px] font-semibold tracking-widest uppercase mb-2">
              Arrival
            </label>
            <input
              type="date"
              value={checkIn}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full border border-stone-200 rounded-xl py-3.5 px-4 text-[13px] text-stone-700 font-light focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-200 transition-all bg-white"
            />
          </div>
          <div>
            <label className="block text-stone-400 text-[10px] font-semibold tracking-widest uppercase mb-2">
              Departure
            </label>
            <input
              type="date"
              value={checkOut}
              min={checkIn || new Date().toISOString().split("T")[0]}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full border border-stone-200 rounded-xl py-3.5 px-4 text-[13px] text-stone-700 font-light focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-200 transition-all bg-white"
            />
          </div>
        </div>

        {/* Guest Select */}
        <div className="mb-6">
          <label className="block text-stone-400 text-[10px] font-semibold tracking-widest uppercase mb-2">
            Guests
          </label>
          <div className="relative">
            <select
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value, 10))}
              className="w-full border border-stone-200 rounded-xl py-3.5 px-4 text-[13px] text-stone-700 font-light focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-200 transition-all bg-white appearance-none cursor-pointer"
            >
              {Array.from({ length: room.capacity || 4 }, (_, i) => i + 1).map(
                (n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Guest" : "Guests"}
                  </option>
                )
              )}
            </select>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-stone-400 text-xs">
              ▼
            </span>
          </div>
        </div>

        {/* Available Rooms & Rates List */}
        <div className="border-t border-stone-100 pt-5 mt-5">
          <label className="block text-stone-400 text-[10px] font-semibold tracking-widest uppercase mb-3">
            Available Offers
          </label>

          {loadingRates ? (
            <div className="flex flex-col gap-2 py-4">
              <div className="h-14 bg-stone-50 border border-stone-100 rounded-2xl animate-pulse" />
              <div className="h-14 bg-stone-50 border border-stone-100 rounded-2xl animate-pulse" />
            </div>
          ) : rates.length === 0 ? (
            <div className="text-center py-4 text-[13px] text-stone-400">
              No rates available for these dates.
            </div>
          ) : (
            <div className="flex flex-col gap-2.5 max-h-[220px] overflow-y-auto pr-1">
              {rates.map((rate) => {
                const isSelected = selectedRate?.offerId === rate.offerId;
                return (
                  <button
                    key={rate.offerId}
                    onClick={() => setSelectedRate(rate)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? "bg-stone-900 border-stone-900 text-white"
                        : "bg-stone-50 border-stone-200/80 hover:bg-stone-100/50 text-stone-800"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className={`text-[12.5px] font-medium truncate ${isSelected ? "text-white" : "text-stone-900"}`}>
                        {rate.name}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[10px]">
                        <span className={isSelected ? "text-stone-300" : "text-stone-500"}>
                          {rate.cancellationPolicy}
                        </span>
                        {rate.breakfastIncluded && (
                          <>
                            <span className={isSelected ? "text-stone-400" : "text-stone-350"}>•</span>
                            <span className={isSelected ? "text-emerald-300" : "text-emerald-650"}>
                              Free Breakfast
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className={`text-[13.5px] font-semibold ${isSelected ? "text-white" : "text-stone-950"}`}>
                        {formatPrice(rate.price)}
                      </span>
                      <p className={`text-[9px] ${isSelected ? "text-stone-400" : "text-stone-400"}`}>/ night</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Dynamic Stay Price Summary Breakdown */}
        {nights > 0 && selectedRate && (
          <div className="border-t border-stone-100 pt-5 mt-5 mb-6 space-y-3.5 animate-fade-in text-[13px]">
            <div className="flex justify-between text-stone-500 font-light">
              <span>{formatPrice(ratePricePerNight)} × {nights} {nights === 1 ? "night" : "nights"}</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-stone-500 font-light">
              <span>Taxes, resort fees & service (12%)</span>
              <span>{formatPrice(taxAndFees)}</span>
            </div>
            <div className="h-px bg-stone-100 my-1" />
            <div className="flex justify-between text-stone-900 font-normal">
              <span>Total Stay</span>
              <span className="text-[17px] font-semibold text-stone-950">{formatPrice(total)}</span>
            </div>
          </div>
        )}

        {/* Reserve Button */}
        <div className="mt-8">
          <Link
            href={`/booking?hotelId=${room.id}&roomName=${encodeURIComponent(selectedRate?.name || room.name)}&price=${ratePricePerNight}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}&offerId=${selectedRate?.offerId || "test-offer-12345"}`}
            className="block w-full py-4 bg-stone-950 text-white rounded-full text-[14px] font-medium text-center hover:bg-stone-850 hover:shadow-md transition-all cursor-pointer"
          >
            Reserve This Stay
          </Link>
        </div>

        <p className="text-stone-400 text-[11px] font-light text-center mt-5">
          Free cancellation up to 48 hours prior to arrival
        </p>
      </div>

      {/* Trust Badges */}
      <div className="mt-6 flex items-center justify-between px-4 text-stone-400 text-[11px] font-light">
        {[
          { icon: "✦", label: "Best Price Guaranteed" },
          { icon: "◈", label: "Instant Confirm" },
          { icon: "◇", label: "24/7 Butler Support" },
        ].map((badge) => (
          <div key={badge.label} className="flex items-center gap-1.5">
            <span className="text-stone-300 text-xs shrink-0">{badge.icon}</span>
            <span>{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
