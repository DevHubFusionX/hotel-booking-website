import { NextResponse } from "next/server";
import { fetchHotelMinRates } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { hotelIds, occupancies, currency, guestNationality, checkin, checkout } = body;

    // Validate required fields
    if (!hotelIds || !occupancies || !currency || !guestNationality || !checkin || !checkout) {
      return NextResponse.json(
        { error: "Missing required fields: hotelIds, occupancies, currency, guestNationality, checkin, checkout" },
        { status: 400 }
      );
    }

    const data = await fetchHotelMinRates(body);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error in api/liteapi/min-rates:", error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve hotel minimum rates" },
      { status: 500 }
    );
  }
}
