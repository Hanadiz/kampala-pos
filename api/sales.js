

import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { getCurrentUser } from './users.js';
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

// === M-PESA STK PUSH (Sandbox) ===
async function initiateSTKPush(phone, amount) {
  const consumerKey = process.env.MPESA_CONSUMER_KEY;
  const consumerSecret = process.env.MPESA_CONSUMER_SECRET;
  const shortcode = process.env.MPESA_SHORTCODE || '174379';
  const passkey = process.env.MPESA_PASSKEY;

  const timestamp = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);
  const password = Buffer.from(`${shortcode}${passkey}${timestamp}`).toString('base64');

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');

  const response = await fetch('https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: amount,
      PartyA: phone,
      PartyB: shortcode,
      PhoneNumber: phone,
      CallBackURL: 'https://yourdomain.com/api/sales/webhook',
      AccountReference: 'KAMPALA_POS',
      TransactionDesc: 'POS Payment'
    })
  });

  return await response.json();
}

// === SALES ENDPOINTS ===
export async function checkout(req, res) {
  const { items, method, total, customer_phone } = req.body;
  const token = req.headers.authorization?.split(' ')[1];
  const user = JSON.parse(Buffer.from(token, 'base64').toString());

  if (!hasPermission(user.role, 'create_sale')) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  const db = await getDB();

  try {
    await db.run('BEGIN TRANSACTION');

    // Insert transaction
    const result = await db.run(
      `INSERT INTO transactions (user_id, store_id, total, payment_method, customer_phone, items, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [user.id, user.store_id, total, method, customer_phone, JSON.stringify(items), 'completed']
    );

    // Update stock
    for (const item of items) {
      await db.run(
        'UPDATE products SET stock = stock - ? WHERE id = ? AND stock >= ?',
        [item.qty, item.id, item.qty]
      );
    }

    // M-Pesa STK Push
    if (method === 'mpesa' && customer_phone) {
      const stk = await initiateSTKPush(customer_phone.replace(/^\+?256/, '254'), total);
      if (stk.ResponseCode === '0') {
        await db.run('UPDATE transactions SET mpesa_checkout_id = ? WHERE id = ?', [stk.CheckoutRequestID, result.lastID]);
      }
    }

    await db.run('COMMIT');
    res.json({ success: true, receipt_id: result.lastID, mpesa: method === 'mpesa' });
  } catch (err) {
    await db.run('ROLLBACK');
    res.status(500).json({ error: 'Transaction failed' });
  }
}

// Webhook for M-Pesa
export async function mpesaWebhook(req, res) {
  const { Body } = req.body;
  if (Body.stkCallback.ResultCode === 0) {
    const checkoutId = Body.stkCallback.CheckoutRequestID;
    const db = await getDB();
    await db.run('UPDATE transactions SET status = "paid", mpesa_receipt = ? WHERE mpesa_checkout_id = ?', 
      [Body.stkCallback.CallbackMetadata.Item[0].Value, checkoutId]);
  }
  res.json({ success: true });
}

export async function getDailySales(req, res) {
  const db = await getDB();
  const sales = await db.all(`
    SELECT DATE(created_at) as date, SUM(total) as total
    FROM transactions
    WHERE DATE(created_at) >= DATE('now', '-7 days')
    GROUP BY DATE(created_at)
    ORDER BY date
  `);
  res.json(sales);
}