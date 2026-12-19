CREATE TEMP TABLE stok (id INTEGER PRIMARY KEY, jumlah INTEGER, versi INTEGER);
INSERT INTO stok VALUES (1, 5, 1);
BEGIN;
-- TODO Setiap pembaca membawa versi yang diharapkan, yaitu 1.
UPDATE stok SET jumlah = jumlah - 1, versi = versi + 1 WHERE id = 1;
UPDATE stok SET jumlah = jumlah - 1, versi = versi + 1 WHERE id = 1;
SELECT * FROM stok;
EXPLAIN SELECT * FROM stok WHERE id = 1 AND versi = 1;
ROLLBACK;
