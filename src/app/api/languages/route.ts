import { NextResponse } from "next/server";
import { fetchLanguages } from "@/lib/api";

export async function GET() {
  try {
    const languages = await fetchLanguages();
    return NextResponse.json({ languages });
  } catch (error) {
    console.error("Error in languages API route:", error);
    return NextResponse.json({ error: "Failed to fetch languages" }, { status: 500 });
  }
}
