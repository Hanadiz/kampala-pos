

import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { hasPermission } from '../config/permissions.js';

const DB_PATH = process.env.DB_PATH || './database/storage.db';

let db;
async function getDB() {
  if (!db) {
    db = await open({
      filename: DB_PATH,
      driver: sqlite3.Database
    });
  }
  return db;
}

export async function getProducts(req, res) {
  const db = await getDB();
  const products = await db.all(`
    SELECT p.*, c.name as category, (p.stock - COALESCE(SUM(ci.quantity), 0)) as available
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    LEFT JOIN cart_items ci ON p.id = ci.product_id
    GROUP BY p.id
    ORDER BY p.name
  `);
  res.json(products);
}

export async function updateStock(req, res) {
  const { id, stock } = req.body;
  const token = req.headers.authorization?.split(' ')[1];
  const user = JSON.parse(Buffer.from(token, 'base64').toString());

  if (!hasPermission(user.role, 'edit_inventory')) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const db = await getDB();
  await db.run(
    'INSERT INTO inventory_logs (product_id, old_stock, new_stock, user_id) VALUES (?, (SELECT stock FROM products WHERE id = ?), ?, ?)',
    [id, id, stock, user.id]
  );
  await db.run('UPDATE products SET stock = ? WHERE id = ?', [stock, id]);
  res.json({ success: true });
}

export async function getLowStock(req, res) {
  const db = await getDB();
  const low = await db.all(`
    SELECT name, stock FROM products WHERE stock < 10 ORDER BY stock
  `);
  res.json(low);
}