import { NextResponse } from "next/server";
import { getFeed } from "@/lib/queries";

export function GET() {
    try {
        return NextResponse.json({ profiles: getFeed() });
    } catch (error) {
        console.error("GET /api/feed failed:", error);
        return NextResponse.json(
            { error: "Could not load the feed" },
            { status: 500 }
        );
    }
}