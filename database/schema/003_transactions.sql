

-- database/schema/003_transactions.sql
-- Sales & payments

CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  store_id INTEGER,
  total REAL NOT NULL CHECK(total >= 0),
  payment_method TEXT CHECK(payment_method IN ('cash', 'mpesa', 'card')) DEFAULT 'cash',
  customer_phone TEXT,
  items TEXT NOT NULL, -- JSON string of items
  status TEXT CHECK(status IN ('pending', 'completed', 'voided', 'paid')) DEFAULT 'completed',
  mpesa_checkout_id TEXT,
  mpesa_receipt TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE SET NULL
);

-- Transaction items (normalized)
CREATE TABLE IF NOT EXISTS transaction_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  transaction_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL CHECK(quantity > 0),
  price_at_sale REAL NOT NULL,
  FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);