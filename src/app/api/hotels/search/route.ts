import { NextResponse } from "next/server";
import { searchHotelsSemantically } from "@/lib/api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "";

  if (!query) {
    return NextResponse.json({ error: "Missing query parameter" }, { status: 400 });
  }

  try {
    const hotels = await searchHotelsSemantically(query);
    return NextResponse.json({ hotels });
  } catch (error) {
    console.error("Error in semantic search API route:", error);
    return NextResponse.json({ error: "Failed to search hotels" }, { status: 500 });
  }
}
