# Hari 10 · Prisma ORM

[Hari 09](../hari-09-relasi/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-10) · [Hari 11](../hari-11-autentikasi/README.md)

Model Prisma memetakan bentuk data ke tabel. Kolom ID untuk relasi dan field relasi punya fungsi berbeda. Migrasi mencatat perubahan struktur database.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.prisma)** — Baca model contoh. Bedakan foreign key dari field relasi dan tentukan sisi yang memuat daftar.
3. **Kerjakan [latihan](latihan.prisma)** — Lengkapi relasi satu penerbit dengan banyak buku. Setiap buku harus punya tepat satu penerbit. Tulis urutan seed dan perkiraan SQL migrasi di catatan.
4. **Periksa hasil** — Tunjukkan di mana ID penerbit disimpan. Jelaskan mengapa dua buku boleh memiliki penerbit yang sama dan bagaimana mencegah ISBN ganda.
5. **Tulis [catatan](catatan.md)** — Apa beda migrasi dan seed?

## Cara berlatih

Ini cuplikan skema untuk dilengkapi di editor. Kamu bisa memeriksa relasi di atas kertas tanpa database atau konfigurasi koneksi. Kerjakan jawaban di [latihan.prisma](latihan.prisma).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Migrasi mengelola perubahan skema secara berurutan. Seed mengisi data awal atau data contoh untuk penggunaan tertentu.

</details>

## Bahan bacaan

[Prisma · Migrate](https://www.prisma.io/docs/orm/prisma-migrate) · [Prisma · Relasi data](https://www.prisma.io/docs/orm/prisma-schema/data-model/relations)
