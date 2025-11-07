

import { connect } from '../config/index.js';
import { hashPassword } from '../../src/js/auth/crypto.js';

export async function createUser({ name, email, password, role = 'cashier', store_id }) {
  const db = await connect();
  const password_hash = await hashPassword(password);
  const result = await db.run(
    'INSERT INTO users (name, email, password_hash, role, store_id) VALUES (?, ?, ?, ?, ?)',
    [name, email, password_hash, role, store_id]
  );
  return { id: result.lastID, name, email, role, store_id };
}

export async function getUserByEmail(email) {
  const db = await connect();
  return await db.get('SELECT * FROM users WHERE email = ?', [email]);
}

export async function listUsers() {
  const db = await connect();
  return await db.all('SELECT id, name, email, role, store_id FROM users');
}