import { NextResponse } from "next/server";
import { mockRequests } from "@/lib/data/mock-data";

export async function GET() {
  return NextResponse.json({ data: mockRequests, total: mockRequests.length });
}
