

// database/migrations/2025-11-06_add_stock.js
import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = process.env.DB_PATH || path.join(__dirname, '../storage.db');

const seedData = {
  stores: [
    { name: 'Kampala Main', location: 'Plot 12, Nakasero' }
  ],
  categories: [
    { name: 'Beverages' },
    { name: 'Snacks' },
    { name: 'Groceries' },
    { name: 'Household' }
  ],
  products: [
    { name: 'Rwenzori Water 500ml', barcode: '1000001', price: 1500, stock: 100, category: 'Beverages', image: '/assets/images/water.jpg' },
    { name: 'Nile Special Beer', barcode: '1000002', price: 4000, stock: 50, category: 'Beverages', image: '/assets/images/beer.jpg' },
    { name: 'Pringles Original', barcode: '2000001', price: 12000, stock: 30, category: 'Snacks', image: '/assets/images/pringles.jpg' },
    { name: 'Blue Band 500g', barcode: '3000001', price: 8500, stock: 80, category: 'Groceries', image: '/assets/images/blueband.jpg' }
  ]
};

async function run() {
  const db = await open({
    filename: DB_PATH,
    driver: sqlite3.Database
  });

  // Insert store
  const store = await db.get('SELECT id FROM stores WHERE name = ?', ['Kampala Main']);
  const storeId = store ? store.id : (await db.run('INSERT INTO stores (name, location) VALUES (?, ?)', ['Kampala Main', 'Plot 12, Nakasero'])).lastID;

  // Insert categories
  const catMap = {};
  for (const cat of seedData.categories) {
    const res = await db.run('INSERT OR IGNORE INTO categories (name) VALUES (?)', [cat.name]);
    const row = await db.get('SELECT id FROM categories WHERE name = ?', [cat.name]);
    catMap[cat.name] = row.id;
  }

  // Insert products
  for (const p of seedData.products) {
    await db.run(
      'INSERT INTO products (name, barcode, price, stock, image, category_id) VALUES (?, ?, ?, ?, ?, ?)',
      [p.name, p.barcode, p.price, p.stock, p.image, catMap[p.category]]
    );
  }

  console.log('Sample data seeded');
  await db.close();
}

run().catch(console.error);