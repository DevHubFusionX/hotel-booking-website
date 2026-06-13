import { NextResponse } from "next/server";
import { fetchChains } from "@/lib/api";

export async function GET() {
  try {
    const chains = await fetchChains();
    return NextResponse.json({ chains });
  } catch (error) {
    console.error("Error in chains API route:", error);
    return NextResponse.json({ error: "Failed to fetch chains" }, { status: 500 });
  }
}
