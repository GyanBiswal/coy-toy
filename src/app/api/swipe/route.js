import { NextResponse } from "next/server";
import { recordSwipe } from "@/lib/queries";

function errorResponse(message, status) {
    return NextResponse.json({ error: message }, { status });
}

export async function POST(request) {
    // 1. Parse the body
    let body;
    try {
        body = await request.json();
    } catch {
        return errorResponse("Request body must be valid JSON", 400);
    }

    // 2. Validate: never trust what the client sends
    const { profileId, action } = body ?? {};
    if (!Number.isInteger(profileId) || profileId <= 0) {
        return errorResponse("profileId must be a positive integer", 400);
    }
    if (action !== "like" && action !== "pass") {
        return errorResponse('action must be "like" or "pass"', 400);
    }

    // 3. Do the work
    try {
        const result = recordSwipe(profileId, action);

        if (result.status === "not_found") {
            return errorResponse("Profile not found", 404);
        }
        if (result.status === "already_swiped") {
            return errorResponse("You have already swiped on this profile", 409);
        }

        // Only a mutual like reveals anything. Every other outcome
        // (a pass, or a like that wasn't returned) looks exactly the same.
        return NextResponse.json(
            result.matched
                ? { matched: true, profile: result.profile }
                : { matched: false }
        );
    } catch (error) {
        console.error("POST /api/swipe failed:", error);
        return errorResponse("Could not record the swipe", 500);
    }
}