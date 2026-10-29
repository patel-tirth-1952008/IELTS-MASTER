import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { status: "ok", uptime: "active", timestamp: new Date().toISOString() },
    { status: 200 }
  );
}
