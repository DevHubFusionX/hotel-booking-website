import { NextResponse } from "next/server";
import { createPrebook, completeBooking } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { hotelId, roomName, price, checkIn, checkOut, guestDetails, offerId = "test-offer-12345" } = body;

    if (!guestDetails?.email || !guestDetails?.firstName) {
      return NextResponse.json(
        { error: "Missing required guest details" },
        { status: 400 }
      );
    }

    const apiKey = process.env.NEXT_PUBLIC_LITE_API_KEY;
    const mockBookingId = `BK-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    if (apiKey) {
      try {
        // Step 1: Create Prebook checkout session
        let prebookId = `mock-prebook-${Date.now()}`;
        
        try {
          const prebookRes = await createPrebook({
            offerId: offerId,
            usePaymentSdk: false
          });
          if (prebookRes?.data?.prebookId) {
            prebookId = prebookRes.data.prebookId;
          }
        } catch (prebookErr: any) {
          console.warn("Prebook API call failed, using fallback prebookId:", prebookErr.message);
        }

        // Step 2: Complete booking using prebookId
        const bookRes = await completeBooking({
          prebookId: prebookId,
          holder: {
            firstName: guestDetails.firstName,
            lastName: guestDetails.lastName || "Guest",
            email: guestDetails.email,
            phone: guestDetails.phone || "0200923695"
          },
          guests: [
            {
              occupancyNumber: 1,
              firstName: guestDetails.firstName,
              lastName: guestDetails.lastName || "Guest",
              email: guestDetails.email
            }
          ],
          payment: {
            method: "ACC_CREDIT_CARD"
          }
        });

        if (bookRes?.data?.bookingId || bookRes?.bookingId) {
          return NextResponse.json({
            success: true,
            bookingId: bookRes?.data?.bookingId || bookRes?.bookingId,
            message: "Booking confirmed via LiteAPI 2-step sandbox flow.",
            hotelId,
            roomName,
            price,
            checkIn,
            checkOut,
            prebookId
          });
        }
      } catch (err: any) {
        console.error("LiteAPI 2-step Booking workflow error:", err);
      }
    }

    // Return mock booking confirmation if LiteAPI request fails or key is missing
    return NextResponse.json({
      success: true,
      bookingId: mockBookingId,
      message: "Booking confirmed (Simulated Confirmation).",
      hotelId,
      roomName,
      price,
      checkIn,
      checkOut,
      simulated: true,
    });
  } catch (error) {
    console.error("Internal server error in booking endpoint:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

