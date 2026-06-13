import { NextResponse } from "next/server";
import { fetchHotelRates } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { occupancies, currency, guestNationality, checkin, checkout } = body;

    // Validate required fields
    if (!occupancies || !currency || !guestNationality || !checkin || !checkout) {
      return NextResponse.json(
        { error: "Missing required fields: occupancies, currency, guestNationality, checkin, checkout" },
        { status: 400 }
      );
    }

    const data = await fetchHotelRates(body);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error in api/liteapi/rates:", error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve hotel rates" },
      { status: 500 }
    );
  }
}
