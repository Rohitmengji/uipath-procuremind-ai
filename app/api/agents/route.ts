import { NextResponse } from "next/server";
import { mockAgents } from "@/lib/data/mock-data";

export async function GET() {
  return NextResponse.json({ data: mockAgents, total: mockAgents.length });
}
