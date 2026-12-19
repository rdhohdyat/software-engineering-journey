# Hari 13 · Transaksi dan indeks

[Hari 12](../hari-12-otorisasi/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-13) · [Hari 14](../hari-14-kontrak-api/README.md)

Transaksi mengelompokkan perubahan. Pengecekan versi membantu mendeteksi perubahan dari pembaca lain. Indeks membantu pencarian tertentu dan menambah pekerjaan saat menulis.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.sql)** — Ikuti perubahan jumlah sebelum dan sesudah ROLLBACK. Prediksi hasil SELECT terakhir.
3. **Kerjakan [latihan](latihan.sql)** — Lengkapi syarat versi pada UPDATE. Bayangkan dua pembaca sama-sama memegang versi 1. Tulis alasan untuk memilih atau menghindari indeks tambahan pada versi.
4. **Periksa hasil** — Kedua UPDATE saat ini dapat berhasil. Setelah diperbaiki, UPDATE kedua harus memengaruhi nol baris dan jumlah akhir di dalam transaksi menjadi 4. Bandingkan rencana EXPLAIN.
5. **Tulis [catatan](catatan.md)** — Mengapa transaksi saja belum tentu mencegah perubahan tertimpa?

## Cara berlatih

Prediksi hasil query di catatan. Untuk mengujinya langsung, gunakan sesi PostgreSQL latihan yang kosong. Jalankan setiap cuplikan di sesi baru. Kerjakan jawaban di [latihan.sql](latihan.sql).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Dua klien dapat membaca versi lama sebelum menulis. Pemeriksaan versi saat update membantu mendeteksi data yang sudah berubah.

</details>

## Bahan bacaan

[PostgreSQL · Transaksi](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [PostgreSQL · EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)
