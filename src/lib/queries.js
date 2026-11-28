import { getDb } from "./db.js";

// Whitelist of the fields that are safe to send to the client.
// Because we build the object field by field, nothing else (for example
// anything from the private likes_received table) can leak by accident.
function toPublicProfile(row) {
    return {
        id: row.id,
        name: row.name,
        age: row.age,
        photo: row.photo,
        bio: row.bio,
        city: row.city,
        interests: JSON.parse(row.interests),
    };
}

// Profiles the user has not swiped on yet.
// Ordered by id on purpose: the order must never depend on who liked the
// user, otherwise the feed itself would hint at it.
export function getFeed() {
    const rows = getDb()
        .prepare(
            `SELECT p.id, p.name, p.age, p.photo, p.bio, p.city, p.interests
       FROM profiles p
       WHERE NOT EXISTS (
         SELECT 1 FROM swipes s WHERE s.profile_id = p.id
       )
       ORDER BY p.id`
        )
        .all();

    return rows.map(toPublicProfile);
}

// Records a swipe and tells the caller whether it created a match.
// Returns { status: "not_found" | "already_swiped" | "ok", matched?, profile? }
export function recordSwipe(profileId, action) {
    const db = getDb();

    // Everything inside runs as one atomic unit: either all of it
    // happens or none of it does.
    const run = db.transaction(() => {
        const profile = db
            .prepare(
                "SELECT id, name, age, photo, bio, city, interests FROM profiles WHERE id = ?"
            )
            .get(profileId);
        if (!profile) return { status: "not_found" };

        const alreadySwiped = db
            .prepare("SELECT 1 FROM swipes WHERE profile_id = ?")
            .get(profileId);
        if (alreadySwiped) return { status: "already_swiped" };

        db.prepare("INSERT INTO swipes (profile_id, action) VALUES (?, ?)").run(
            profileId,
            action
        );

        // A match needs BOTH sides: we just liked them, and they had liked us.
        let matched = false;
        if (action === "like") {
            matched = Boolean(
                db
                    .prepare("SELECT 1 FROM likes_received WHERE profile_id = ?")
                    .get(profileId)
            );
        }

        return { status: "ok", matched, profile: toPublicProfile(profile) };
    });

    return run();
}

// Mutual matches: profiles the user liked AND who had already liked the user.
// The JOIN against likes_received is what makes a match mutual, and only
// the matched profiles' public fields come out. The list of everyone who
// liked the user is never returned.
export function getMatches() {
    const rows = getDb()
        .prepare(
            `SELECT p.id, p.name, p.age, p.photo, p.bio, p.city, p.interests
       FROM swipes s
       JOIN profiles p ON p.id = s.profile_id
       JOIN likes_received l ON l.profile_id = s.profile_id
       WHERE s.action = 'like'
       ORDER BY s.created_at DESC, p.id DESC`
        )
        .all();

    return rows.map(toPublicProfile);
}