import { NextResponse } from "next/server";
import { createPrebook } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { offerId } = body;

    // Validate required fields
    if (offerId === undefined) {
      return NextResponse.json(
        { error: "Missing required field: offerId" },
        { status: 400 }
      );
    }

    const data = await createPrebook(body);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error in api/liteapi/prebook:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create prebook session" },
      { status: 500 }
    );
  }
}
