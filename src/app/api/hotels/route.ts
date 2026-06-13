import { NextResponse } from "next/server";
import { fetchHotels } from "@/lib/api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const placeId = searchParams.get("placeId") || undefined;
  const cityName = searchParams.get("cityName") || undefined;
  const countryCode = searchParams.get("countryCode") || undefined;
  const limit = parseInt(searchParams.get("limit") || "12", 10);

  try {
    const hotels = await fetchHotels({ placeId, cityName, countryCode, limit });
    return NextResponse.json({ hotels });
  } catch (error) {
    console.error("Error fetching hotels in API route:", error);
    return NextResponse.json({ error: "Failed to fetch hotels" }, { status: 500 });
  }
}
