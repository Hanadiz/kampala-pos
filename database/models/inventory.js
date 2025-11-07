

// database/models/inventory.js
import { connect } from '../config/index.js';

export async function getLowStock(threshold = 10) {
  const db = await connect();
  return await db.all(`
    SELECT p.name, p.stock, c.name as category
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.stock <= ?
    ORDER BY p.stock ASC
  `, [threshold]);
}

export async function getStockHistory(productId, days = 30) {
  const db = await connect();
  return await db.all(`
    SELECT il.*, u.name as user_name
    FROM inventory_logs il
    JOIN users u ON il.user_id = u.id
    WHERE il.product_id = ? AND il.created_at >= datetime('now', ? || ' days')
    ORDER BY il.created_at DESC
  `, [productId, -days]);
}