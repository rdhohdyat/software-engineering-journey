# Hari 07 · Pola arsitektur NestJS

[Hari 06](../hari-06-node-http/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-07) · [Hari 08](../hari-08-sql/README.md)

Controller menerima input HTTP, service menjalankan logika, dan module mendaftarkan komponen. Latihan ini meniru pemisahannya dengan kelas TypeScript biasa.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mts)** — Bandingkan kelas pada contoh dengan controller dan provider di referensi NestJS. Tandai lokasi injeksi dependensi.
3. **Kerjakan [latihan](latihan.mts)** — Buat service yang mengonversi menit ke detik. Controller harus meneruskan nilai ke service yang disuntikkan dan membungkus hasil dalam objek detik. Buat sketsa registrasi module di catatan.
4. **Periksa hasil** — Dua menit menghasilkan 120 detik. Ketika service simulasi mengembalikan 77, controller harus menampilkan 77.
5. **Tulis [catatan](catatan.md)** — Mengapa logika bisnis diletakkan di service?

## Cara berlatih

Buka terminal di folder `hari-07-nestjs`. Gunakan Node.js 24.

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

Service memisahkan aturan bisnis dari HTTP, sehingga bisa dipakai ulang dan diuji terpisah dari controller.

</details>

## Bahan bacaan

[NestJS · Controllers](https://docs.nestjs.com/controllers) · [NestJS · Providers](https://docs.nestjs.com/providers) · [GitHub · Contoh kode NestJS](https://github.com/nestjs/typescript-starter)
