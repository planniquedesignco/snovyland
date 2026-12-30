CREATE TABLE IF NOT EXISTS admission_tickets (id TEXT PRIMARY KEY, order_id TEXT NOT NULL REFERENCES orders(id), item_row INTEGER NOT NULL, unit INTEGER NOT NULL, code TEXT NOT NULL UNIQUE, name TEXT NOT NULL, visit_date TEXT NOT NULL, redeemed_at TEXT, UNIQUE(order_id,item_row,unit));
CREATE INDEX IF NOT EXISTS admission_order ON admission_tickets(order_id);
