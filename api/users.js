

import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { hashPassword, verifyPassword } from '../src/js/auth/crypto.js';
import { ROLES } from '../config/roles.js';
import { hasPermission } from '../config/permissions.js';

const DB_PATH = process.env.DB_PATH || './database/storage.db';

let db;

// Initialize DB
async function getDB() {
  if (!db) {
    db = await open({
      filename: DB_PATH,
      driver: sqlite3.Database
    });
    await db.exec(`PRAGMA foreign_keys = ON;`);
  }
  return db;
}

// === USER ENDPOINTS ===
export async function login(req, res) {
  const { email, password } = req.body;
  const db = await getDB();

  const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  delete user.password_hash;
  res.json({ user, token: Buffer.from(JSON.stringify(user)).toString('base64') });
}

export async function getCurrentUser(req, res) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    const user = JSON.parse(Buffer.from(token, 'base64').toString());
    const db = await getDB();
    const cartCount = await db.get('SELECT SUM(quantity) as count FROM cart WHERE user_id = ?', [user.id]);
    res.json({ user, cart_count: cartCount?.count || 0 });
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

export async function listUsers(req, res) {
  const token = req.headers.authorization?.split(' ')[1];
  const currentUser = JSON.parse(Buffer.from(token, 'base64').toString());
  
  if (!hasPermission(currentUser.role, 'manage_users')) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const db = await getDB();
  const users = await db.all('SELECT id, name, email, role, store_id FROM users');
  res.json(users);
}