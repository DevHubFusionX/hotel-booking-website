import { NextResponse } from "next/server";
import { listBookings } from "@/lib/api";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const clientReference = searchParams.get("clientReference") || undefined;
    const guestId = searchParams.get("guestId") || undefined;
    const timeoutStr = searchParams.get("timeout");
    const timeout = timeoutStr ? parseFloat(timeoutStr) : undefined;

    const data = await listBookings({ clientReference, guestId, timeout });
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error in api/liteapi/bookings:", error);
    return NextResponse.json(
      { error: error.message || "Failed to list bookings" },
      { status: 500 }
    );
  }
}
