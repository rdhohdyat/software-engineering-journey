# Hari 29 · Validasi keluaran AI

[Hari 28](../hari-28-review-ai/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-29) · [Hari 30](../hari-30-evaluasi/README.md)

Keluaran teks bisa berupa JSON rusak, data dengan skema keliru, atau data yang rapi tetapi salah secara fakta. Periksa setiap lapisan secara terpisah.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Perhatikan dua contoh ringkasan fiktif. Keduanya bisa dibaca sebagai JSON. Bandingkan isi dengan jumlah sumber sebenarnya.
3. **Kerjakan [latihan](latihan.mjs)** — Lengkapi periksa(teks, jumlahAsli). Kembalikan format untuk JSON rusak atau jumlah yang bukan integer nonnegatif, beda jika jumlah tidak cocok, dan ok bila cocok.
4. **Periksa hasil** — Uji JSON rusak, nilai negatif, angka dalam string, hitungan salah, dan angka nol yang valid. Semua data simulasi dapat diuji tanpa akun atau API key.
5. **Tulis [catatan](catatan.md)** — Apakah JSON yang sesuai skema pasti berisi informasi yang benar?

## Cara berlatih

Buka terminal di folder `hari-29-keluaran-ai`. Gunakan Node.js 24.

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

Skema memeriksa struktur. Ketepatan isi tetap perlu dibandingkan dengan data sumber dan diperiksa sebelum dipakai.

</details>

## Bahan bacaan

[OpenAI · Structured Outputs](https://developers.openai.com/api/docs/guides/structured-outputs/) · [Zod · Dasar validasi](https://zod.dev/basics)
