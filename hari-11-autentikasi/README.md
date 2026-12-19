# Hari 11 · Autentikasi dan sesi

[Hari 10](../hari-10-prisma/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-11) · [Hari 12](../hari-12-otorisasi/README.md)

Autentikasi mengenali identitas pengguna. Dalam simulasi ini, kamu menerima objek sesi fiktif yang sudah ditemukan dan memutuskan apakah waktunya masih berlaku.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Bandingkan dua waktu pada contoh. Tentukan apa yang harus terjadi tepat saat waktu berakhir.
3. **Kerjakan [latihan](latihan.mjs)** — Lengkapi aktif(sesi, kini). Kembalikan true hanya jika objek sesi tersedia, belum dicabut, dan kini lebih kecil dari batas akhir. Semua waktu menggunakan satuan yang sama.
4. **Periksa hasil** — Coba sesi hilang, sesi dicabut, waktu tepat di batas, dan satu sesi valid. Ini simulasi keputusan waktu saja, tanpa proses login atau kredensial.
5. **Tulis [catatan](catatan.md)** — Apa bedanya mengenali pengguna dan mengizinkan tindakan?

## Cara berlatih

Buka terminal di folder `hari-11-autentikasi`. Gunakan Node.js 24.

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

Autentikasi menetapkan identitas pengguna. Otorisasi menentukan tindakan yang diperbolehkan untuk identitas itu.

</details>

## Bahan bacaan

[NestJS · Authentication](https://docs.nestjs.com/security/authentication) · [OWASP · Penyimpanan kata sandi](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
