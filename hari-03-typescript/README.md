# Hari 03 · TypeScript dan tipe generik

[Hari 02](../hari-02-asinkron/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-03) · [Hari 04](../hari-04-struktur-data/README.md)

Generic mempertahankan tipe data masukan pada keluaran. Union seperti T atau undefined memaksa kita memikirkan kondisi ketika pencarian gagal.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mts)** — Baca tipe keluaran pertama(). Prediksi hasil untuk array string dan array kosong. Bandingkan keduanya di editor.
3. **Kerjakan [latihan](latihan.mts)** — Lengkapi cari dengan batasan T yang memiliki id angka. Kembalikan objek pertama dengan ID yang cocok atau undefined. Hindari any.
4. **Periksa hasil** — Uji dua bentuk objek dan satu ID yang hilang. Di editor, pastikan hasil tetap memiliki tipe properti asli setelah pengecekan undefined.
5. **Tulis [catatan](catatan.md)** — Apa yang terjadi bila respons API berbeda dari tipe yang kita tulis?

## Cara berlatih

Buka terminal di folder `hari-03-typescript`. Gunakan Node.js 24.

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

Tipe TypeScript tidak memvalidasi data saat aplikasi berjalan. Periksa masukan eksternal sebelum menggunakannya.

</details>

## Bahan bacaan

[TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [TypeScript · Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) · [Total TypeScript · Latihan interaktif](https://www.totaltypescript.com/tutorials/beginners-typescript)
