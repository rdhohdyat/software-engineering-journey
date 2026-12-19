# Hari 08 · SQL dan PostgreSQL

[Hari 07](../hari-07-nestjs/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-08) · [Hari 09](../hari-09-relasi/README.md)

LEFT JOIN mempertahankan baris dari tabel kiri walau tidak ada pasangan. COUNT pada kolom yang tidak kosong hanya menghitung nilai yang tersedia.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.sql)** — Telusuri contoh dengan menulis hasil JOIN di kertas. Periksa baris mana yang berisi NULL.
3. **Kerjakan [latihan](latihan.sql)** — Perbaiki cara menghitung jumlah buku di setiap rak. Gunakan data dalam latihan.sql dan pertahankan rak yang kosong.
4. **Periksa hasil** — Rak A memiliki 2 buku dan rak B memiliki 0 buku. Hapus satu buku dari data contoh, lalu hitung lagi.
5. **Tulis [catatan](catatan.md)** — Mengapa rak kosong awalnya terlihat memiliki satu buku?

## Cara berlatih

Prediksi hasil query di catatan. Untuk mengujinya langsung, gunakan sesi PostgreSQL latihan yang kosong. Jalankan setiap cuplikan di sesi baru. Kerjakan jawaban di [latihan.sql](latihan.sql).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

COUNT(*) menghitung baris hasil JOIN. Untuk rak tanpa buku, kolom ID buku bernilai NULL sehingga COUNT(buku.id) memberi nol.

</details>

## Bahan bacaan

[PostgreSQL · Dasar SQL](https://www.postgresql.org/docs/current/tutorial-sql.html) · [PostgreSQL · JOIN](https://www.postgresql.org/docs/current/tutorial-join.html)
