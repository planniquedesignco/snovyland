CREATE TABLE IF NOT EXISTS booking_rules(id INTEGER PRIMARY KEY CHECK(id=1), daily_limit INTEGER CHECK(daily_limit>=0));
INSERT OR IGNORE INTO booking_rules VALUES(1,NULL);
CREATE TABLE IF NOT EXISTS booking_dates(day TEXT PRIMARY KEY, blocked INTEGER NOT NULL DEFAULT 0 CHECK(blocked IN(0,1)), daily_limit INTEGER CHECK(daily_limit>=0));
CREATE INDEX IF NOT EXISTS booking_items_date ON order_items(visit_date);
CREATE TRIGGER IF NOT EXISTS booking_capacity BEFORE INSERT ON order_items WHEN NEW.type='ticket' AND NEW.visit_date<>'' BEGIN
 SELECT CASE WHEN EXISTS(SELECT 1 FROM booking_dates WHERE day=NEW.visit_date AND blocked=1) THEN RAISE(ABORT,'Date blocked') END;
 SELECT CASE WHEN COALESCE((SELECT SUM(i.qty) FROM order_items i JOIN orders o ON o.id=i.order_id WHERE i.visit_date=NEW.visit_date AND i.type='ticket' AND o.status IN ('pending','paid')),0)+NEW.qty > COALESCE((SELECT daily_limit FROM booking_dates WHERE day=NEW.visit_date),(SELECT daily_limit FROM booking_rules WHERE id=1),2147483647) THEN RAISE(ABORT,'Daily limit reached') END;
END;
