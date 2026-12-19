-- Gunakan hanya dalam database latihan yang kosong.
CREATE TEMP TABLE siswa (id INTEGER PRIMARY KEY);
CREATE TEMP TABLE kelas (id INTEGER PRIMARY KEY);
CREATE TEMP TABLE pendaftaran (
  siswa_id INTEGER NOT NULL,
  kelas_id INTEGER NOT NULL
  -- TODO Tambahkan kunci yang diperlukan.
);
INSERT INTO siswa VALUES (1);
INSERT INTO kelas VALUES (1), (2);
INSERT INTO pendaftaran VALUES (1, 1), (1, 2);
-- Uji terpisah setelah definisi tabel selesai.
-- INSERT INTO pendaftaran VALUES (1, 1);
-- INSERT INTO pendaftaran VALUES (9, 1);
