"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface BookingFormProps {
  hotelId: string;
  roomName: string;
  price: number;
  checkIn: string;
  checkOut: string;
  offerId?: string;
  onSuccess: (bookingDetails: any) => void;
}

export default function BookingForm({
  hotelId,
  roomName,
  price,
  checkIn,
  checkOut,
  offerId,
  onSuccess,
}: BookingFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardHolder: "",
  });

  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // Auto-format card numbers with spaces
  const handleCardNumberChange = (val: string) => {
    const clean = val.replace(/\D/g, "");
    if (clean.length > 16) return;
    const formatted = clean.replace(/(\d{4})/g, "$1 ").trim();
    setFormData({ ...formData, cardNumber: formatted });
  };

  // Auto-format expiration date with slashes
  const handleExpiryChange = (val: string) => {
    const clean = val.replace(/\D/g, "");
    if (clean.length > 4) return;
    let formatted = clean;
    if (clean.length > 2) {
      formatted = `${clean.slice(0, 2)}/${clean.slice(2)}`;
    }
    setFormData({ ...formData, expiry: formatted });
  };

  const handleCvvChange = (val: string) => {
    const clean = val.replace(/\D/g, "");
    if (clean.length > 4) return;
    setFormData({ ...formData, cvv: clean });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          hotelId,
          roomName,
          price,
          checkIn,
          checkOut,
          offerId: offerId || "test-offer-12345",
          guestDetails: {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            phone: formData.phone,
          },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        onSuccess(data);
      }
    } catch (err) {
      console.error("Booking error:", err);
    } finally {
      setLoading(false);
    }
  };

  const textInputs = [
    { id: "firstName", label: "First Name", placeholder: "e.g. Jean", required: true },
    { id: "lastName", label: "Last Name", placeholder: "e.g. Dupont", required: true },
    { id: "email", label: "Email Address", placeholder: "e.g. jean@example.com", type: "email", required: true },
    { id: "phone", label: "Phone Number", placeholder: "e.g. +1 (555) 019-9933", required: true },
  ];

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10">
      {/* Step 1: Traveler Details */}
      <div>
        <h3
          className="text-stone-900 text-[20px] font-normal tracking-tight mb-6 pb-2 border-b border-stone-100"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          2. Traveler Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {textInputs.map((input) => (
            <div key={input.id} className="relative">
              <label
                className={cn(
                  "block text-[11px] font-semibold tracking-wide uppercase transition-all duration-300 mb-1.5",
                  focusedField === input.id ? "text-stone-900" : "text-stone-400"
                )}
              >
                {input.label}
              </label>
              <input
                type={input.type || "text"}
                required={input.required}
                placeholder={input.placeholder}
                value={(formData as any)[input.id]}
                onFocus={() => setFocusedField(input.id)}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => setFormData({ ...formData, [input.id]: e.target.value })}
                className="w-full bg-stone-50 border border-stone-250 rounded-xl py-3 px-4 text-[14px] text-stone-900 font-light placeholder:text-stone-300 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-200 transition-all"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Step 2: Payment Simulation */}
      <div>
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-stone-100">
          <h3
            className="text-stone-900 text-[20px] font-normal tracking-tight"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            3. Payment Details
          </h3>
          <span className="text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-[11px] font-medium uppercase tracking-wide">
            Sandbox Simulator
          </span>
        </div>

        {/* Interactive 3D Flipping Card Visual */}
        <div className="w-full max-w-xs mx-auto mb-8 h-44 perspective-[1000px] font-mono select-none">
          <div
            className={`w-full h-full relative duration-500 transform-3d ${
              focusedField === "cvv" ? "transform-[rotateY(180deg)]" : ""
            }`}
          >
            {/* Front Card Face */}
            <div className="absolute inset-0 w-full h-full rounded-2xl bg-linear-to-br from-stone-800 via-stone-900 to-stone-950 p-5 flex flex-col justify-between text-white shadow-xl backface-hidden">
              <div className="flex justify-between items-start">
                {/* Chip Icon */}
                <div className="w-8 h-6 bg-amber-200/20 rounded-md border border-amber-200/40 relative overflow-hidden flex items-center justify-center">
                  <div className="grid grid-cols-3 gap-0.5 w-5 h-3 opacity-60">
                    <div className="border border-white/40 rounded-xs"></div>
                    <div className="border border-white/40 rounded-xs"></div>
                    <div className="border border-white/40 rounded-xs"></div>
                    <div className="border border-white/40 rounded-xs"></div>
                    <div className="border border-white/40 rounded-xs"></div>
                    <div className="border border-white/40 rounded-xs"></div>
                  </div>
                </div>
                {/* Simulated Brand */}
                <span className="text-[10px] font-bold tracking-widest text-white/50 uppercase">
                  {formData.cardNumber.startsWith("4")
                    ? "Visa"
                    : formData.cardNumber.startsWith("5")
                    ? "Mastercard"
                    : formData.cardNumber.startsWith("3")
                    ? "Amex"
                    : "Sandbox"}
                </span>
              </div>

              {/* Number display */}
              <div className="text-md tracking-widest text-center py-2 text-stone-100">
                {formData.cardNumber || "•••• •••• •••• ••••"}
              </div>

              <div className="flex justify-between items-end text-left">
                <div className="min-w-0 flex-1 pr-2">
                  <span className="text-[7px] text-stone-400 uppercase tracking-widest block mb-0.5">Cardholder</span>
                  <span className="text-[10px] tracking-wider block truncate text-stone-200 uppercase font-sans">
                    {formData.cardHolder || "GUEST TRAVELER"}
                  </span>
                </div>
                <div className="shrink-0 text-right">
                  <span className="text-[7px] text-stone-400 uppercase tracking-widest block mb-0.5">Expires</span>
                  <span className="text-[10px] tracking-wider block text-stone-200">{formData.expiry || "MM/YY"}</span>
                </div>
              </div>
            </div>

            {/* Back Card Face */}
            <div className="absolute inset-0 w-full h-full rounded-2xl bg-linear-to-br from-stone-900 to-stone-950 py-5 flex flex-col justify-between text-white shadow-xl backface-hidden transform-[rotateY(180deg)]">
              {/* Mag Strip */}
              <div className="w-full h-8 bg-black mt-1"></div>

              {/* Signature and CVV bar */}
              <div className="px-5 flex items-center justify-between gap-3">
                <div className="flex-1 h-7 bg-stone-100/10 rounded-sm flex items-center justify-end px-3">
                  <span className="text-stone-400 text-[8px] italic tracking-widest">Sandbox Signature</span>
                </div>
                <div className="bg-white text-stone-950 px-2 py-1 rounded font-semibold text-[10px] tracking-wider shadow-inner">
                  {formData.cvv || "•••"}
                </div>
              </div>

              {/* Terms disclaimer */}
              <div className="px-5 text-[7px] text-stone-500 font-sans tracking-wide leading-tight text-left">
                Simulated Sandbox Card. Not valid for real financial transactions. Runs securely inside DevHubFusionX.
              </div>
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-12 relative">
            <label className="block text-[11px] font-semibold tracking-wide uppercase text-stone-400 mb-1.5">
              Cardholder Name
            </label>
            <input
              type="text"
              required
              placeholder="Name as it appears on card"
              value={formData.cardHolder}
              onFocus={() => setFocusedField("cardHolder")}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => setFormData({ ...formData, cardHolder: e.target.value })}
              className="w-full bg-stone-50 border border-stone-250 rounded-xl py-3 px-4 text-[14px] text-stone-900 font-light focus:outline-none focus:border-stone-900 transition-colors"
            />
          </div>

          <div className="md:col-span-12 relative">
            <label className="block text-[11px] font-semibold tracking-wide uppercase text-stone-400 mb-1.5">
              Card Number
            </label>
            <input
              type="text"
              required
              placeholder="4111 1111 1111 1111"
              value={formData.cardNumber}
              onFocus={() => setFocusedField("cardNumber")}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => handleCardNumberChange(e.target.value)}
              className="w-full bg-stone-50 border border-stone-250 rounded-xl py-3 px-4 text-[14px] text-stone-900 font-light focus:outline-none focus:border-stone-900 transition-colors"
            />
          </div>

          <div className="md:col-span-6 relative">
            <label className="block text-[11px] font-semibold tracking-wide uppercase text-stone-400 mb-1.5">
              Expiration Date
            </label>
            <input
              type="text"
              required
              placeholder="MM/YY"
              value={formData.expiry}
              onFocus={() => setFocusedField("expiry")}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => handleExpiryChange(e.target.value)}
              className="w-full bg-stone-50 border border-stone-250 rounded-xl py-3 px-4 text-[14px] text-stone-900 font-light focus:outline-none focus:border-stone-900 transition-colors"
            />
          </div>

          <div className="md:col-span-6 relative">
            <label className="block text-[11px] font-semibold tracking-wide uppercase text-stone-400 mb-1.5">
              Security Code (CVV)
            </label>
            <input
              type="password"
              required
              placeholder="•••"
              maxLength={4}
              value={formData.cvv}
              onFocus={() => setFocusedField("cvv")}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => handleCvvChange(e.target.value)}
              className="w-full bg-stone-50 border border-stone-250 rounded-xl py-3 px-4 text-[14px] text-stone-900 font-light focus:outline-none focus:border-stone-900 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Terms and Submit */}
      <div className="pt-4 border-t border-stone-150">
        <p className="text-xs text-stone-400 font-light leading-relaxed mb-6">
          By completing this booking, you agree to the Resort Policy, including our 24-hour cancellation rules. Your booking is run securely inside the LiteAPI Sandbox environment.
        </p>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4.5 bg-stone-950 text-white rounded-full text-[15px] font-medium hover:bg-stone-850 hover:shadow-lg transition-all duration-300 disabled:bg-stone-400 cursor-pointer"
        >
          {loading ? "Confirming Reservation..." : "Confirm & Complete Reservation"}
        </button>
      </div>
    </form>
  );
}
