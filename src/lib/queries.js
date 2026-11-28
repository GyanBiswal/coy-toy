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