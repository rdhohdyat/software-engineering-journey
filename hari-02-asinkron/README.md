# Hari 02 · JavaScript asinkron

[Hari 01](../hari-01-javascript/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-02) · [Hari 03](../hari-03-typescript/README.md)

Kode sinkron diselesaikan dahulu. Callback Promise yang sudah siap masuk antrean microtask. Timer menunggu kesempatan di putaran event loop berikutnya.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Tebak urutan A, B, C, D sebelum menjalankan contoh. Tandai bagian sinkron, microtask, dan timer.
3. **Kerjakan [latihan](latihan.mjs)** — Jalankan dua fungsi asinkron secara bersamaan dengan Promise.all. Pertahankan urutan hasil sesuai input walaupun fungsi kedua selesai dulu. Teruskan error kepada pemanggil.
4. **Periksa hasil** — Contoh mencetak A, D, C, B. Pemeriksaan menunggu kedua operasi dimulai dan juga mencoba satu operasi gagal.
5. **Tulis [catatan](catatan.md)** — Jika satu Promise gagal, apakah operasi lain otomatis berhenti?

## Cara berlatih

Buka terminal di folder `hari-02-asinkron`. Gunakan Node.js 24.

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

Tidak. Promise.all akan ditolak saat satu input ditolak, tetapi pembatalan operasi lain perlu diatur terpisah.

</details>

## Bahan bacaan

[JavaScript.info · Event loop](https://javascript.info/event-loop) · [MDN · Menggunakan Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises)
