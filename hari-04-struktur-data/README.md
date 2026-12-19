# Hari 04 · Map, Set, dan array

[Hari 03](../hari-03-typescript/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-04) · [Hari 05](../hari-05-oop-solid/README.md)

Set menyimpan nilai unik. Map mengaitkan sebuah kunci dengan nilai, misalnya kata dengan jumlah kemunculannya.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mts)** — Bandingkan panjang array, ukuran Set, dan ukuran Map. Perhatikan saat kunci yang sama ditulis lagi.
3. **Kerjakan [latihan](latihan.mts)** — Buat frekuensi(kata) yang mengembalikan Map berisi hitungan tiap kata. Abaikan kapitalisasi dan spasi di tepi. Lewati string kosong.
4. **Periksa hasil** — Untuk Merah, merah, biru, dan satu string kosong, hasilnya merah dua kali dan biru sekali. Array kosong menghasilkan Map kosong.
5. **Tulis [catatan](catatan.md)** — Kapan array sederhana sudah cukup dibanding Map?

## Cara berlatih

Buka terminal di folder `hari-04-struktur-data`. Gunakan Node.js 24.

```sh
node contoh.mts
```

Edit [latihan.mts](latihan.mts) dan simpan. Jalankan pemeriksaan kapan pun kamu ingin melihat perbandingan hasil.

```sh
node cek.mjs
```

Kode awal sengaja belum lengkap. Jika tes gagal, baca kasus pertama yang berbeda di [cek.mjs](cek.mjs) dan coba lagi.

Tes memeriksa perilaku saat dijalankan. Periksa tipe secara terpisah melalui editor TypeScript.

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Jika koleksi kecil atau hanya dicari sekali, biaya membuat dan merawat indeks bisa lebih besar dari manfaatnya.

</details>

## Bahan bacaan

[MDN · Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) · [GitHub · JavaScript Algorithms](https://github.com/trekhleb/javascript-algorithms)
