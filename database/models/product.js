// database/models/product.js
import { connect } from '../config/index.js';

export async function searchProducts(query) {
  const db = await connect();
  const sql = `
    SELECT p.*, c.name as category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.name LIKE ? OR p.barcode = ?
    ORDER BY p.name
    LIMIT 20
  `;
  return await db.all(sql, [`%${query}%`, query]);
}

export async function updateStock(id, newStock, userId, reason = 'manual') {
  const db = await connect();
  const product = await db.get('SELECT stock FROM products WHERE id = ?', [id]);
  if (!product) throw new Error('Product not found');

  await db.run(
    'INSERT INTO inventory_logs (product_id, old_stock, new_stock, user_id, reason) VALUES (?, ?, ?, ?, ?)',
    [id, product.stock, newStock, userId, reason]
  );

  await db.run('UPDATE products SET stock = ? WHERE id = ?', [newStock, id]);
  return { old: product.stock, new: newStock };
}