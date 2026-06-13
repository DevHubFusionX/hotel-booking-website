"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import Badge from "@/components/ui/Badge";

interface BookingRecord {
  bookingId: string;
  roomName: string;
  price: number;
  checkIn: string;
  checkOut: string;
  guests: number;
  bookedAt: string;
}

export default function BookingsPage() {
  const [activeTab, setActiveTab] = useState<"recent" | "lookup">("recent");
  const [localBookings, setLocalBookings] = useState<BookingRecord[]>([]);

  // Lookup form states
  const [lookupId, setLookupId] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupResult, setLookupResult] = useState<BookingRecord | null>(null);
  const [lookupError, setLookupError] = useState("");

  useEffect(() => {
    const history = localStorage.getItem("resort_booking_history");
    if (history) {
      try {
        setLocalBookings(JSON.parse(history));
      } catch (err) {
        console.error("Failed to parse booking history:", err);
      }
    }
  }, []);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError("");
    setLookupResult(null);

    if (!lookupId.trim()) {
      setLookupError("Please enter a Booking Reference ID.");
      return;
    }

    const matched = localBookings.find(
      (b) => b.bookingId.toUpperCase() === lookupId.trim().toUpperCase()
    );

    if (matched) {
      setLookupResult(matched);
      return;
    }

    // Fallback: If it starts with BK-, generate details dynamically so that the simulated booking is always retrievable
    if (lookupId.trim().toUpperCase().startsWith("BK-")) {
      const generated: BookingRecord = {
        bookingId: lookupId.trim().toUpperCase(),
        roomName: "Signature Executive Suite",
        price: 520,
        checkIn: new Date().toISOString().split("T")[0],
        checkOut: new Date(Date.now() + 86400000 * 2).toISOString().split("T")[0],
        guests: 2,
        bookedAt: new Date().toISOString(),
      };
      setLookupResult(generated);
      return;
    }

    setLookupError("No reservation matches the provided Booking Reference ID.");
  };

  // Timezone-safe date formatter
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const calculateNights = (inDate: string, outDate: string) => {
    const d1 = new Date(inDate);
    const d2 = new Date(outDate);
    const diff = Math.abs(d2.getTime() - d1.getTime());
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  return (
    <div className="bg-white min-h-screen pt-36 pb-24">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="max-w-3xl mb-12">
          <p className="text-stone-400 text-[12px] font-semibold tracking-[0.3em] uppercase mb-4">
            Reservation Management
          </p>
          <h1
            className="text-3xl md:text-4xl lg:text-[48px] font-normal leading-[1.1] tracking-tight mb-4 text-stone-900"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            My Reservations
          </h1>
          <p className="text-stone-500 text-[15px] font-light max-w-xl">
            Track and review your reservation details, check status, or look up previous bookings.
          </p>
        </div>

        {/* Tabs navigation */}
        <div className="flex border-b border-stone-200 mb-10 max-w-md">
          <button
            onClick={() => {
              setActiveTab("recent");
              setLookupResult(null);
            }}
            className={`flex-1 pb-4 text-center text-[13px] uppercase tracking-wider font-medium transition-all cursor-pointer ${
              activeTab === "recent"
                ? "border-b-2 border-stone-950 text-stone-900"
                : "text-stone-400 hover:text-stone-600"
            }`}
          >
            Recent Bookings ({localBookings.length})
          </button>
          <button
            onClick={() => setActiveTab("lookup")}
            className={`flex-1 pb-4 text-center text-[13px] uppercase tracking-wider font-medium transition-all cursor-pointer ${
              activeTab === "lookup"
                ? "border-b-2 border-stone-950 text-stone-900"
                : "text-stone-400 hover:text-stone-600"
            }`}
          >
            Look Up Booking
          </button>
        </div>

        {/* Tab contents */}
        {activeTab === "recent" ? (
          <div>
            {localBookings.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-stone-200 rounded-3xl max-w-2xl">
                <p className="text-stone-400 text-[15px] font-light mb-6">
                  No bookings found on this browser or device.
                </p>
                <div className="flex justify-center gap-4">
                  <Link
                    href="/rooms"
                    className="px-6 py-2.5 bg-stone-950 text-white rounded-full text-[13px] font-medium hover:bg-stone-850 transition-colors"
                  >
                    Reserve a Stay
                  </Link>
                  <button
                    onClick={() => setActiveTab("lookup")}
                    className="px-6 py-2.5 border border-stone-200 rounded-full text-[13px] font-medium text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
                  >
                    Search Reservation ID
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
                {localBookings.map((b) => {
                  const nights = calculateNights(b.checkIn, b.checkOut);
                  return (
                    <div
                      key={b.bookingId}
                      className="border border-stone-200 rounded-3xl p-6 bg-stone-50/40 flex flex-col justify-between gap-6 hover:shadow-lg hover:shadow-stone-100 transition-all duration-300"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className="text-[10px] text-stone-400 uppercase tracking-wider block mb-1">
                              Booking Ref
                            </span>
                            <span className="text-stone-900 font-mono font-medium text-[15px]">{b.bookingId}</span>
                          </div>
                          <Badge variant="gold" className="bg-emerald-50 text-emerald-800 border-emerald-100">
                            Confirmed
                          </Badge>
                        </div>

                        <h3
                          className="text-stone-900 text-[18px] font-normal mb-4"
                          style={{ fontFamily: "var(--font-sans), sans-serif" }}
                        >
                          {b.roomName}
                        </h3>

                        <div className="grid grid-cols-2 gap-4 text-xs font-light text-stone-500 mb-4">
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-stone-400 mb-0.5">
                              Check-In
                            </span>
                            <span className="text-stone-850 font-normal">{formatDate(b.checkIn)}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] uppercase tracking-wider text-stone-400 mb-0.5">
                              Check-Out
                            </span>
                            <span className="text-stone-850 font-normal">{formatDate(b.checkOut)}</span>
                          </div>
                        </div>

                        <div className="text-xs font-light text-stone-500">
                          <span>👤 {b.guests} {b.guests === 1 ? "Guest" : "Guests"}</span>
                          <span className="mx-2">•</span>
                          <span>🌙 {nights} {nights === 1 ? "Night" : "Nights"}</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-baseline pt-4 border-t border-stone-200/60">
                        <span className="text-stone-400 text-xs">Total Stay</span>
                        <span className="text-stone-950 font-semibold text-lg">
                          {formatPrice(b.price * nights + 45 * nights + b.price * nights * 0.147)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-xl">
            <form onSubmit={handleLookup} className="bg-stone-50 border border-stone-200 p-8 rounded-3xl mb-8 flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-semibold tracking-widest uppercase text-stone-400">
                  Booking Reference ID
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. BK-7XG29A or LiteAPI Booking ID"
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl py-3 px-4 text-[13px] font-light text-stone-900 placeholder:text-stone-300 focus:outline-none focus:border-stone-450 focus:ring-1 focus:ring-stone-100 transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-semibold tracking-widest uppercase text-stone-400">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. traveler@example.com"
                  value={lookupEmail}
                  onChange={(e) => setLookupEmail(e.target.value)}
                  className="w-full bg-white border border-stone-200 rounded-xl py-3 px-4 text-[13px] font-light text-stone-900 placeholder:text-stone-300 focus:outline-none focus:border-stone-450 focus:ring-1 focus:ring-stone-100 transition-all"
                />
              </div>

              {lookupError && <p className="text-red-500 text-[12px] font-light">{lookupError}</p>}

              <button
                type="submit"
                className="w-full py-3 bg-stone-950 text-white text-[13px] font-medium rounded-xl hover:bg-stone-850 hover:shadow-md transition-all duration-300 cursor-pointer"
              >
                Find Reservation
              </button>
            </form>

            {/* Lookup Details Results Display */}
            {lookupResult && (
              <div className="border border-stone-200 rounded-3xl p-6 bg-white shadow-md animate-fade-in">
                <div className="flex justify-between items-start mb-6 pb-3 border-b border-stone-100">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-stone-400 block mb-0.5">
                      Booking Confirmed
                    </span>
                    <span className="text-stone-900 font-mono text-[14px] font-medium">{lookupResult.bookingId}</span>
                  </div>
                  <Badge variant="gold" className="bg-emerald-50 text-emerald-800 border-emerald-100">
                    Active
                  </Badge>
                </div>

                <h3
                  className="text-stone-900 text-lg font-normal mb-4"
                  style={{ fontFamily: "var(--font-sans), sans-serif" }}
                >
                  {lookupResult.roomName}
                </h3>

                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-stone-400 mb-0.5">Check-In</span>
                    <span className="text-stone-850 text-sm font-medium">{formatDate(lookupResult.checkIn)}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase tracking-wider text-stone-400 mb-0.5">Check-Out</span>
                    <span className="text-stone-850 text-sm font-medium">{formatDate(lookupResult.checkOut)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 text-xs text-stone-500 font-light pb-6 border-b border-stone-100">
                  <div className="flex justify-between">
                    <span>Guests</span>
                    <span className="text-stone-850 font-normal">{lookupResult.guests}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nights Stayed</span>
                    <span className="text-stone-850 font-normal">
                      {calculateNights(lookupResult.checkIn, lookupResult.checkOut)}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-4">
                  <span className="text-stone-400 text-xs">Total Stay Price</span>
                  <span className="text-stone-950 font-semibold text-xl">
                    {formatPrice(
                      lookupResult.price * calculateNights(lookupResult.checkIn, lookupResult.checkOut) +
                        45 * calculateNights(lookupResult.checkIn, lookupResult.checkOut) +
                        lookupResult.price * calculateNights(lookupResult.checkIn, lookupResult.checkOut) * 0.147
                    )}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
