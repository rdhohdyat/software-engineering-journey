WITH rak(id) AS (VALUES ('A'), ('B')),
buku(id, rak_id) AS (VALUES (1, 'A'), (2, 'A'))
-- TODO Hitung buku, termasuk hasil nol untuk rak kosong.
SELECT rak.id, COUNT(*) AS jumlah
FROM rak LEFT JOIN buku ON buku.rak_id = rak.id
GROUP BY rak.id ORDER BY rak.id;
