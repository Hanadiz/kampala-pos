

import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../storage.db');

let db;

export async function connect() {
  if (db) return db;

  db = await open({
    filename: DB_PATH,
    driver: sqlite3.verbose().Database
  });

  await db.exec(`PRAGMA foreign_keys = ON;`);
  await db.exec(`PRAGMA journal_mode = WAL;`);
  await db.exec(`PRAGMA synchronous = NORMAL;`);

  return db;
}

export async function close() {
  if (db) {
    await db.close();
    db = null;
  }
}

export default { connect, close };