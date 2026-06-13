import { NextResponse } from "next/server";
import { fetchPrebookById } from "@/lib/api";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ prebookId: string }> }
) {
  try {
    const { prebookId } = await params;
    if (!prebookId) {
      return NextResponse.json(
        { error: "Missing required parameter: prebookId" },
        { status: 400 }
      );
    }

    const { searchParams } = new URL(request.url);
    const includeCreditBalance = searchParams.get("includeCreditBalance") === "true";

    const data = await fetchPrebookById(prebookId, includeCreditBalance);
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error in api/liteapi/prebooks/[prebookId]:", error);
    return NextResponse.json(
      { error: error.message || "Failed to retrieve prebook session" },
      { status: 500 }
    );
  }
}
