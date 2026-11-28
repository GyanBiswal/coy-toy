import { NextResponse } from "next/server";
import { getMatches } from "@/lib/queries";

export function GET() {
    try {
        return NextResponse.json({ matches: getMatches() });
    } catch (error) {
        console.error("GET /api/matches failed:", error);
        return NextResponse.json(
            { error: "Could not load matches" },
            { status: 500 }
        );
    }
}