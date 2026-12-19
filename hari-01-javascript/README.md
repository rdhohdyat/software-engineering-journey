# Hari 01 · Scope dan closure

[Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-01) · [Hari 02](../hari-02-asinkron/README.md)

Closure membuat fungsi tetap bisa membaca variabel dari tempat fungsi itu dibuat. Dua pemanggilan pembuat fungsi dapat menyimpan dua nilai yang berbeda.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Tebak tiga keluaran pada contoh. Mengapa nilai awal terlihat lagi setelah blok selesai? Di salinan contoh, ganti kedua let dengan var lalu bandingkan hasilnya.
3. **Kerjakan [latihan](latihan.mjs)** — Lengkapi buatPenghitung(awal). Kembalikan objek dengan tambah(), baca() dan reset(). Reset harus memulihkan nilai awal. Simpan nilai di dalam fungsi.
4. **Periksa hasil** — Mulai A dari 5 dan B dari 0. Dua kali tambah pada A menghasilkan 7, B tetap 0, lalu reset A mengembalikannya ke 5.
5. **Tulis [catatan](catatan.md)** — Mengapa A dan B bisa menyimpan nilai berbeda meskipun dibuat oleh fungsi yang sama?

## Cara berlatih

Buka terminal di folder `hari-01-javascript`. Gunakan Node.js 24.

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

Setiap pemanggilan membuat lingkungan leksikal baru. Fungsi yang dikembalikan mempertahankan akses ke lingkungan asalnya.

</details>

## Bahan bacaan

[MDN · Scope dan closure](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures) · [MDN · Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)
