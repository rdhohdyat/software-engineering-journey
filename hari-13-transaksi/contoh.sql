CREATE TEMP TABLE sampel (jumlah INTEGER);
INSERT INTO sampel VALUES (5);
BEGIN;
UPDATE sampel SET jumlah = 4;
SELECT * FROM sampel;
ROLLBACK;
SELECT * FROM sampel;
