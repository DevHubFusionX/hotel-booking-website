import { NextResponse } from "next/server";
import { fetchWeather } from "@/lib/api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const latitude = parseFloat(searchParams.get("latitude") || "");
  const longitude = parseFloat(searchParams.get("longitude") || "");
  const startDate = searchParams.get("startDate") || undefined;
  const endDate = searchParams.get("endDate") || undefined;
  const units = (searchParams.get("units") as "metric" | "imperial") || undefined;

  if (isNaN(latitude) || isNaN(longitude)) {
    return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 });
  }

  try {
    const weather = await fetchWeather(latitude, longitude, { startDate, endDate, units });
    return NextResponse.json({ weather });
  } catch (error) {
    console.error("Error in weather API route:", error);
    return NextResponse.json({ error: "Failed to fetch weather" }, { status: 500 });
  }
}
