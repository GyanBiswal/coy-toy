import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

// Simple check that the server and database are up.
export function GET() {
    const tables = getDb()
        .prepare(
            "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name"
        )
        .all()
        .map((row) => row.name);

    return NextResponse.json({ ok: true, tables });
}