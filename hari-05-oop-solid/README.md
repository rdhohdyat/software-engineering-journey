# Hari 05 · OOP dan SOLID

[Hari 04](../hari-04-struktur-data/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-05) · [Hari 06](../hari-06-node-http/README.md)

Dependency injection berarti menerima objek yang dibutuhkan dari luar. Sebuah kelas bisa memakai kontrak sederhana dan tetap bekerja ketika implementasi diganti.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mts)** — Cari kontrak, implementasi, dan pemanggil di contoh. Ganti fungsi pencetak dengan fungsi yang mengisi array.
3. **Kerjakan [latihan](latihan.mts)** — Lengkapi Penyapa agar menerima Pencatat melalui constructor. Panggil tulis tepat satu kali dengan teks Halo, diikuti spasi dan nama yang sudah dirapikan. Lewati nama kosong.
4. **Periksa hasil** — Panggilan dengan nama Nia menulis “Halo, Nia”. Dua pencatat berbeda hanya menerima pesan dari penyapa masing-masing.
5. **Tulis [catatan](catatan.md)** — Apa yang perlu diubah jika pesan harus masuk ke memori alih-alih konsol?

## Cara berlatih

Buka terminal di folder `hari-05-oop-solid`. Gunakan Node.js 24.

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

Berikan implementasi pencatat yang menyimpan pesan di array. Kelas penyapa cukup mengenal operasi tulis.

</details>

## Bahan bacaan

[TypeScript · Classes](https://www.typescriptlang.org/docs/handbook/2/classes.html) · [Refactoring Guru · Strategy](https://refactoring.guru/design-patterns/strategy)
