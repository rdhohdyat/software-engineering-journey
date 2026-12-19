# Hari 06 · Node.js dan HTTP

[Hari 05](../hari-05-oop-solid/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-06) · [Hari 07](../hari-07-nestjs/README.md)

Metode dan jalur membentuk permintaan HTTP. Server mengembalikan status, header, dan isi. Pisahkan keputusan tentang respons dari kode jaringan supaya mudah diuji.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Jalankan contoh. Node membuka server lokal sesaat, membaca responsnya, lalu menutup server. Ubah kode status dan prediksi hasilnya.
3. **Kerjakan [latihan](latihan.mjs)** — Lengkapi fungsi respons(method, path). Untuk /ping gunakan 200 dan pong pada GET, serta 405 dan metode pada metode lain. Untuk jalur lainnya gunakan 404 dan hilang.
4. **Periksa hasil** — Periksa pasangan status dan isi untuk GET /ping, POST /ping, serta GET /tidak-ada. Sebagai tambahan, panggil fungsi dari server contoh.
5. **Tulis [catatan](catatan.md)** — Apa perbedaan respons 404 dan 405 dalam simulasi ini?

## Cara berlatih

Buka terminal di folder `hari-06-node-http`. Gunakan Node.js 24.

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

404 berarti rute tidak ditemukan. Untuk 405, rutenya ada tetapi metode yang diminta tidak didukung.

</details>

## Bahan bacaan

[MDN · Cara kerja HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview) · [Node.js · Anatomi transaksi HTTP](https://nodejs.org/en/learn/http/anatomy-of-an-http-transaction)
