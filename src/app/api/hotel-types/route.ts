import { NextResponse } from "next/server";
import { fetchHotelTypes } from "@/lib/api";

export async function GET() {
  try {
    const hotelTypes = await fetchHotelTypes();
    return NextResponse.json({ hotelTypes });
  } catch (error) {
    console.error("Error in hotelTypes API route:", error);
    return NextResponse.json({ error: "Failed to fetch hotel types" }, { status: 500 });
  }
}
