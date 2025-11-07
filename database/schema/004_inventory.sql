

-- database/schema/004_inventory.sql
-- Advanced inventory tracking

-- Stock adjustments
CREATE TABLE IF NOT EXISTS stock_adjustments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  adjustment INTEGER NOT NULL, -- positive or negative
  reason TEXT CHECK(reason IN ('restock', 'damage', 'theft', 'correction')),
  user_id INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Low stock alerts config
CREATE TABLE IF NOT EXISTS low_stock_config (
  product_id INTEGER PRIMARY KEY,
  threshold INTEGER NOT NULL DEFAULT 10 CHECK(threshold >= 0),
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);