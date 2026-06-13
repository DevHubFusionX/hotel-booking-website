"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

export default function BookingBar() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  return (
    <div id="booking-bar" className="bg-white/95 backdrop-blur-md border-t border-stone-200 shadow-2xl">
      <div className="container mx-auto px-6 py-5">
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-stone-200">
          {/* Check-in */}
          <div className="flex-1 w-full md:w-auto px-0 md:px-6 first:pl-0">
            <label htmlFor="checkin-date" className="block text-[9px] font-bold tracking-widest uppercase text-stone-400 mb-1">
              Check In
            </label>
            <input
              id="checkin-date"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full text-sm text-stone-900 bg-transparent border-0 outline-none focus:ring-0 cursor-pointer"
            />
          </div>

          {/* Check-out */}
          <div className="flex-1 w-full md:w-auto px-0 md:px-6">
            <label htmlFor="checkout-date" className="block text-[9px] font-bold tracking-widest uppercase text-stone-400 mb-1">
              Check Out
            </label>
            <input
              id="checkout-date"
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full text-sm text-stone-900 bg-transparent border-0 outline-none focus:ring-0 cursor-pointer"
            />
          </div>

          {/* Guests */}
          <div className="flex-1 w-full md:w-auto px-0 md:px-6">
            <label htmlFor="guests-select" className="block text-[9px] font-bold tracking-widest uppercase text-stone-400 mb-1">
              Guests
            </label>
            <select
              id="guests-select"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full text-sm text-stone-900 bg-transparent border-0 outline-none focus:ring-0 cursor-pointer appearance-none"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>
              ))}
            </select>
          </div>

          {/* CTA */}
          <div className="w-full md:w-auto px-0 md:pl-6">
            <Button
              id="check-availability-btn"
              href="/booking"
              variant="gold"
              size="md"
              className="w-full md:w-auto whitespace-nowrap"
            >
              Check Availability
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
