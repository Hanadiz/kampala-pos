

// database/migrations/2025-11-06_create_users.js
import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../storage.db');

async function run() {
  const db = await open({
    filename: DB_PATH,
    driver: sqlite3.Database
  });

  const schemaFiles = [
    '001_init.sql',
    '002_products.sql',
    '003_transactions.sql',
    '004_inventory.sql'
  ];

  for (const file of schemaFiles) {
    const sql = fs.readFileSync(path.join(__dirname, '../schema', file), 'utf8');
    await db.exec(sql);
    console.log(`Applied: ${file}`);
  }

  console.log('Database initialized');
  await db.close();
}

run().catch(console.error);