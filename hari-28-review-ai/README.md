# Hari 28 · Review kode dengan AI

[Hari 27](../hari-27-antrean/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-28) · [Hari 29](../hari-29-keluaran-ai/README.md)

Beri setiap peran AI konteks dan kriteria yang sama. Sebelum menerima saran, uji reproduksi masalah dan tentukan perilaku yang seharusnya.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Bandingkan membuang nilai falsy dengan hanya membuang null dan undefined. Prediksi nasib angka nol, string kosong, dan false.
3. **Kerjakan [latihan](latihan.mjs)** — Perbaiki fungsi bersih. Minta mentor memberi petunjuk, lalu minta peninjau menilai perubahan tanpa mengedit. Catat saran yang kamu terima atau tolak beserta hasil tes.
4. **Periksa hasil** — Hanya null dan undefined yang dibuang. Nol, false, string kosong, dan urutan elemen wajib dipertahankan. Tambahkan satu kasus batas sendiri.
5. **Tulis [catatan](catatan.md)** — Jika dua agen berbeda pendapat, apa dasar keputusanmu?

## Cara berlatih

Buka terminal di folder `hari-28-review-ai`. Gunakan Node.js 24.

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

Gunakan kriteria yang disepakati, dokumentasi, hasil tes yang dapat diulang, dan biaya pemeliharaan masing-masing opsi.

</details>

## Bahan bacaan

[Refactoring Guru · Teknik refactoring](https://refactoring.guru/refactoring/techniques) · [GitHub · Pull request pertama](https://docs.github.com/en/get-started/using-github/hello-world)
