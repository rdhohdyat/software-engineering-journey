# Hari 17 · State dan cache

[Hari 16](../hari-16-nextjs/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-17) · [Hari 18](../hari-18-form/README.md)

Query key mengidentifikasi hasil permintaan. Parameter yang mengubah isi respons perlu dibedakan. Preferensi tampilan lokal dapat disimpan terpisah.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Bandingkan dua key pada contoh. Tentukan kapan hasil lama bisa digunakan kembali.
3. **Kerjakan [latihan](latihan.mjs)** — Buat key berbentuk array yang berisi kata buku, kategori yang dirapikan dan diubah ke huruf kecil, serta halaman. Halaman default adalah 1. Abaikan tema tampilan.
4. **Periksa hasil** — Kategori yang hanya berbeda kapital menghasilkan key yang sama. Halaman berbeda harus punya key berbeda. Jelaskan cara memperbarui daftar setelah mutasi pada TanStack Query.
5. **Tulis [catatan](catatan.md)** — Apa yang bisa terjadi jika nomor halaman tidak disertakan dalam query key?

## Cara berlatih

Buka terminal di folder `hari-17-cache`. Gunakan Node.js 24.

```sh
node contoh.mjs
```

Edit [latihan.mjs](latihan.mjs) dan simpan. Jalankan pemeriksaan kapan pun kamu ingin melihat perbandingan hasil.

```sh
node cek.mjs
```

Kode awal sengaja belum lengkap. Jika tes gagal, baca kasus pertama yang berbeda di [cek.mjs](cek.mjs) dan coba lagi.

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Hasil dua permintaan bisa memakai entri cache yang sama sehingga data halaman lama tampil saat pengguna memilih halaman lain.

</details>

## Bahan bacaan

[TanStack Query · Panduan awal](https://tanstack.com/query/latest/docs/framework/react/quick-start) · [TanStack Query · Invalidation](https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation)
