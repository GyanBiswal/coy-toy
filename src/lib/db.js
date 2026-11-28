import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "coy.db");

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS profiles (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    name      TEXT NOT NULL,
    age       INTEGER NOT NULL,
    photo     TEXT NOT NULL,
    bio       TEXT NOT NULL,
    city      TEXT NOT NULL,
    interests TEXT NOT NULL
  );

  -- The logged-in user's decisions. One row per profile, so the same
  -- profile can never be swiped on twice.
  CREATE TABLE IF NOT EXISTS swipes (
    profile_id INTEGER PRIMARY KEY REFERENCES profiles(id),
    action     TEXT NOT NULL CHECK (action IN ('like', 'pass')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  -- PRIVATE: profiles that already liked the logged-in user.
  -- No API may return this table directly (Coy's core promise).
  CREATE TABLE IF NOT EXISTS likes_received (
    profile_id INTEGER PRIMARY KEY REFERENCES profiles(id)
  );
`;

function createDb() {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    db.exec(SCHEMA);
    return db;
}

// In development, Next.js reloads modules whenever you save a file.
// Caching the connection on globalThis avoids opening a new one each time.
export function getDb() {
    if (!globalThis.__coyDb) {
        globalThis.__coyDb = createDb();
    }
    return globalThis.__coyDb;
}