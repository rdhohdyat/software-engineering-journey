WITH rak(id) AS (VALUES ('A'), ('B')),
buku(id, rak_id) AS (VALUES (1, 'A'), (2, 'A'))
SELECT rak.id, buku.id AS buku_id
FROM rak LEFT JOIN buku ON buku.rak_id = rak.id
ORDER BY rak.id, buku.id;
