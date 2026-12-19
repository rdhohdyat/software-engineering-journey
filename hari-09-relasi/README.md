# Hari 09 · Desain database

[Hari 08](../hari-08-sql/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-09) · [Hari 10](../hari-10-prisma/README.md)

Satu siswa bisa mengambil beberapa kelas dan satu kelas dapat diikuti banyak siswa. Tabel penghubung menyimpan setiap pasangan serta atribut hubungan itu.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.sql)** — Pelajari contoh DDL. Buat sketsa relasi antara siswa, kelas, dan pendaftaran. Tandai kedua foreign key.
3. **Kerjakan [latihan](latihan.sql)** — Lengkapi definisi pendaftaran di latihan.sql. Tetapkan dua foreign key dan kunci gabungan agar siswa tidak terdaftar dua kali di kelas yang sama.
4. **Periksa hasil** — Siswa 1 boleh masuk kelas 1 dan 2. Entri kedua untuk pasangan 1 dan 1 harus ditolak, begitu pula siswa yang tidak terdaftar. Jelaskan alasannya.
5. **Tulis [catatan](catatan.md)** — Mengapa siswa_id tidak cocok dijadikan satu-satunya primary key pada pendaftaran?

## Cara berlatih

Prediksi hasil query di catatan. Untuk mengujinya langsung, gunakan sesi PostgreSQL latihan yang kosong. Jalankan setiap cuplikan di sesi baru. Kerjakan jawaban di [latihan.sql](latihan.sql).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Kunci itu membatasi setiap siswa ke satu baris. Kunci gabungan mengizinkan beberapa kelas berbeda tetapi mencegah pengulangan pasangan.

</details>

## Bahan bacaan

[PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [Prisma · Relasi data](https://www.prisma.io/docs/orm/prisma-schema/data-model/relations)
