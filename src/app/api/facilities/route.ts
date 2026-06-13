import { NextResponse } from "next/server";
import { fetchFacilities } from "@/lib/api";

export async function GET() {
  try {
    const facilities = await fetchFacilities();
    return NextResponse.json({ facilities });
  } catch (error) {
    console.error("Error in facilities API route:", error);
    return NextResponse.json({ error: "Failed to fetch facilities" }, { status: 500 });
  }
}
