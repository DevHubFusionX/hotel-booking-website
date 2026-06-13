"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BookingForm from "@/components/booking/BookingForm";
import BookingSummary from "@/components/booking/BookingSummary";
import BookingConfirmation from "@/components/booking/BookingConfirmation";
import RoomSelector from "@/components/booking/RoomSelector";

function BookingContent() {
  const searchParams = useSearchParams();
  const paramHotelId = searchParams.get("hotelId");
  const paramRoomName = searchParams.get("roomName");
  const paramPrice = searchParams.get("price");
  const paramCheckIn = searchParams.get("checkIn");
  const paramCheckOut = searchParams.get("checkOut");
  const paramGuests = searchParams.get("guests");
  const paramOfferId = searchParams.get("offerId");

  const hasPreselectedRoom = paramHotelId && paramHotelId !== "default-hotel";

  const [step, setStep] = useState<"select-room" | "guest-details" | "confirmation">("select-room");

  const [selectedRoom, setSelectedRoom] = useState({
    id: "",
    name: "",
    price: 0,
    checkIn: "",
    checkOut: "",
    guests: 2,
    offerId: "",
  });

  // Sync initial param states on mount
  useEffect(() => {
    if (hasPreselectedRoom) {
      setSelectedRoom({
        id: paramHotelId || "",
        name: paramRoomName || "",
        price: paramPrice ? parseFloat(paramPrice) : 0,
        checkIn: paramCheckIn || "",
        checkOut: paramCheckOut || "",
        guests: paramGuests ? parseInt(paramGuests, 10) : 2,
        offerId: paramOfferId || "",
      });
      setStep("guest-details");
    }
  }, [paramHotelId, paramRoomName, paramPrice, paramCheckIn, paramCheckOut, paramGuests, paramOfferId]);

  const [bookingResult, setBookingResult] = useState<any | null>(null);

  const handleSelectRoom = (room: any, checkInDate: string, checkOutDate: string, guestCount: number) => {
    setSelectedRoom({
      id: room.id,
      name: room.name,
      price: room.price,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      guests: guestCount,
      offerId: `offer-${room.id}-standard`,
    });
    setStep("guest-details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookingSuccess = (res: any) => {
    // Save to localStorage booking history
    if (typeof window !== "undefined") {
      try {
        const existing = localStorage.getItem("resort_booking_history");
        const history = existing ? JSON.parse(existing) : [];
        history.push({
          bookingId: res.bookingId,
          roomName: selectedRoom.name || res.roomName || "Luxury Suite",
          price: selectedRoom.price || res.price || 450,
          checkIn: selectedRoom.checkIn || res.checkIn || new Date().toISOString().split("T")[0],
          checkOut: selectedRoom.checkOut || res.checkOut || new Date(Date.now() + 86400000).toISOString().split("T")[0],
          guests: selectedRoom.guests || 2,
          bookedAt: new Date().toISOString(),
        });
        localStorage.setItem("resort_booking_history", JSON.stringify(history));
      } catch (err) {
        console.error("Failed to save booking to local history:", err);
      }
    }

    setBookingResult(res);
    setStep("confirmation");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Step Progress Indicators
  const steps = [
    { label: "Select Sanctuary", value: "select-room" },
    { label: "Guest Checkout", value: "guest-details" },
    { label: "Confirmation", value: "confirmation" },
  ];

  if (step === "confirmation" && bookingResult) {
    return (
      <BookingConfirmation
        bookingId={bookingResult.bookingId}
        roomName={selectedRoom.name}
        checkIn={selectedRoom.checkIn}
        checkOut={selectedRoom.checkOut}
        price={selectedRoom.price}
      />
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {/* Premium Step Wizard Progress Bar */}
      <div className="w-full flex justify-between items-center max-w-xl mx-auto mb-6 bg-stone-50 border border-stone-200/80 rounded-full px-6 py-3">
        {steps.map((s, idx) => {
          const isCurrent = step === s.value;
          const isCompleted =
            (step === "guest-details" && s.value === "select-room") ||
            (step === "confirmation" && (s.value === "select-room" || s.value === "guest-details"));

          return (
            <div key={s.value} className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold transition-all ${
                  isCurrent
                    ? "bg-stone-950 text-white shadow-xs"
                    : isCompleted
                    ? "bg-emerald-150 text-emerald-800"
                    : "bg-stone-200 text-stone-500"
                }`}
              >
                {isCompleted ? "✓" : idx + 1}
              </span>
              <span
                className={`text-[12px] uppercase tracking-wider transition-colors hidden sm:inline ${
                  isCurrent ? "text-stone-900 font-medium" : "text-stone-400 font-light"
                }`}
              >
                {s.label}
              </span>
              {idx < steps.length - 1 && <span className="text-stone-300 font-light mx-2 hidden sm:inline">→</span>}
            </div>
          );
        })}
      </div>

      {step === "select-room" ? (
        <RoomSelector
          initialCheckIn={selectedRoom.checkIn}
          initialCheckOut={selectedRoom.checkOut}
          initialGuests={selectedRoom.guests}
          onSelectRoom={handleSelectRoom}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Checkout Form Column (7/12) */}
          <div className="lg:col-span-7 bg-white border border-stone-150 rounded-3xl p-8 lg:p-12 shadow-xs relative">
            {/* Back to Room Selector */}
            <button
              onClick={() => setStep("select-room")}
              className="absolute top-8 right-8 text-[11px] font-semibold tracking-wide uppercase text-stone-400 hover:text-stone-900 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>←</span> Change Stay
            </button>

            <BookingForm
              hotelId={selectedRoom.id}
              roomName={selectedRoom.name}
              price={selectedRoom.price}
              checkIn={selectedRoom.checkIn}
              checkOut={selectedRoom.checkOut}
              offerId={selectedRoom.offerId}
              onSuccess={handleBookingSuccess}
            />
          </div>

          {/* Checkout Summary Column (5/12) */}
          <div className="lg:col-span-5">
            <BookingSummary
              roomName={selectedRoom.name}
              price={selectedRoom.price}
              checkIn={selectedRoom.checkIn}
              checkOut={selectedRoom.checkOut}
              guests={selectedRoom.guests}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookingPage() {
  return (
    <div className="bg-white min-h-screen pt-36 pb-24">
      <div className="container mx-auto px-8 lg:px-12">
        <div className="max-w-3xl mb-12">
          <p className="text-stone-400 text-[12px] font-semibold tracking-[0.3em] uppercase mb-4">
            Guest Reservation
          </p>
          <h1
            className="text-3xl md:text-4xl lg:text-[48px] font-normal leading-[1.1] tracking-tight mb-4 text-stone-900"
            style={{ fontFamily: "var(--font-sans), sans-serif" }}
          >
            Complete Your Reservation
          </h1>
          <p className="text-stone-500 text-[15px] font-light max-w-xl">
            Confirm your sanctuary choice and reservation details to finalize your guest reservation.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="flex items-center justify-center py-24">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-stone-900" />
            </div>
          }
        >
          <BookingContent />
        </Suspense>
      </div>
    </div>
  );
}
