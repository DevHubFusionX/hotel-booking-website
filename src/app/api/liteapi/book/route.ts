import { NextResponse } from "next/server";
import { completeBooking } from "@/lib/api";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prebookId, holder, guests, payment } = body;

    // Validate required fields
    if (!prebookId || !holder || !guests || !payment) {
      return NextResponse.json(
        { error: "Missing required fields: prebookId, holder, guests, payment" },
        { status: 400 }
      );
    }

    const data = await completeBooking(body);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error in api/liteapi/book:", error);
    return NextResponse.json(
      { error: error.message || "Failed to complete booking" },
      { status: 500 }
    );
  }
}
