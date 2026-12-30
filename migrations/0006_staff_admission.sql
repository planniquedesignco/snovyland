CREATE TABLE IF NOT EXISTS admission_staff (
 id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
 salt TEXT NOT NULL, password_hash TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1 CHECK(active IN(0,1)),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS admission_sessions (
 token TEXT PRIMARY KEY, staff_id TEXT NOT NULL REFERENCES admission_staff(id),
 expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS admission_sessions_staff ON admission_sessions(staff_id);
CREATE TABLE IF NOT EXISTS admission_audit (
 ticket_id TEXT PRIMARY KEY REFERENCES admission_tickets(id),
 staff_id TEXT REFERENCES admission_staff(id), actor TEXT NOT NULL,
 redeemed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS admission_audit_date ON admission_audit(redeemed_at);
-- One atomic write authorizes and records a redemption; all staff/owner paths use this.
CREATE TRIGGER IF NOT EXISTS admission_validate_claim BEFORE INSERT ON admission_audit BEGIN
 SELECT CASE WHEN NOT EXISTS(
 SELECT 1 FROM admission_tickets t JOIN orders o ON o.id=t.order_id
 WHERE t.id=NEW.ticket_id AND t.redeemed_at IS NULL AND o.status='paid'
 AND (t.visit_date='' OR t.visit_date=date('now','+8 hours'))
 ) THEN RAISE(ABORT,'Admission unavailable') END;
END;
CREATE TRIGGER IF NOT EXISTS admission_apply_claim AFTER INSERT ON admission_audit BEGIN
 UPDATE admission_tickets SET redeemed_at=NEW.redeemed_at WHERE id=NEW.ticket_id;
END;
