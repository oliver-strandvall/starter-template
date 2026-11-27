import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "index.db");

  let db: any = null

export function getDb() {
  if(db) {
    return db
  }

  db = new Database(DB_PATH);

  db.exec(`
    CREATE TABLE IF NOT EXISTS test (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content TEXT
    )
  `);

  return db;
}