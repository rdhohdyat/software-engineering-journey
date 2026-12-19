# Hari 22 · Terminal dan jaringan

[Hari 21](../hari-21-testing/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-22) · [Hari 23](../hari-23-docker/README.md)

Proses server perlu mendengarkan port sebelum bisa merespons HTTP. Kode status hanya tersedia bila sudah ada respons.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.md)** — Jalankan server kecil di terminal pertama. Buka URL yang dicetak di browser. Periksa status dan header di tab Network.
3. **Kerjakan [latihan](latihan.md)** — Uji /sehat dan /asing pada server contoh. Hentikan dengan Ctrl+C dan ulangi akses. Catat perbedaan hasil dalam tabel.
4. **Periksa hasil** — Terlihat status 200 untuk /sehat, 404 untuk /asing, lalu kegagalan koneksi ketika server berhenti. Catat port yang dipakai.
5. **Tulis [catatan](catatan.md)** — Apa bedanya koneksi ditolak dan status HTTP 404?

## Cara berlatih

Buka terminal di `hari-22-jaringan` dengan Node.js 24. Jalankan [server.mjs](server.mjs) dengan `node server.mjs`. Coba dua tautan yang tercetak. Tutup server dengan Ctrl+C setelah selesai. Catat pengamatan di [latihan.md](latihan.md).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Koneksi ditolak terjadi sebelum ada respons HTTP. Status 404 berarti server merespons, tetapi sumber daya tidak tersedia pada rute itu.

</details>

## Bahan bacaan

[Ubuntu · Terminal untuk pemula](https://ubuntu.com/tutorials/command-line-for-beginners) · [MDN · Cara kerja HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
