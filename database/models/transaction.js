

// database/models/transaction.js
import { connect } from '../config/index.js';

export async function createTransaction({ user_id, store_id, items, total, payment_method, customer_phone }) {
  const db = await connect();

  await db.run('BEGIN TRANSACTION');

  const result = await db.run(
    `INSERT INTO transactions (user_id, store_id, total, payment_method, customer_phone, items)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [user_id, store_id, total, payment_method, customer_phone, JSON.stringify(items)]
  );

  for (const item of items) {
    await db.run(
      'INSERT INTO transaction_items (transaction_id, product_id, quantity, price_at_sale) VALUES (?, ?, ?, ?)',
      [result.lastID, item.id, item.qty, item.price]
    );
    await db.run('UPDATE products SET stock = stock - ? WHERE id = ?', [item.qty, item.id]);
  }

  await db.run('COMMIT');
  return { id: result.lastID, total };
}