# Hari 21 · Pengujian otomatis

[Hari 20](../hari-20-refactoring/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-21) · [Hari 22](../hari-22-jaringan/README.md)

Unit test menguji perilaku kecil. Tes integrasi memeriksa hubungan antarkomponen. Tes browser memeriksa pengalaman dari sudut pengguna.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Jalankan tes contoh. Ubah satu hasil yang diharapkan, pastikan tes benar-benar gagal, lalu pulihkan.
3. **Kerjakan [latihan](latihan.mjs)** — Lengkapi tes untuk batasi(). Uji angka di bawah 0, tepat 0, di tengah, tepat 100, dan di atas 100. Pakai node:test. Tuliskan padanan alur pengujian browser di catatan.
4. **Periksa hasil** — Jalankan node --test latihan.mjs. Ubah batas atas fungsi ke 99 sementara. Paling sedikit satu tes harus gagal. Pulihkan batasnya dan pastikan semua tes lulus.
5. **Tulis [catatan](catatan.md)** — Apa risiko jika semua pengujian dilakukan lewat browser?

## Cara berlatih

Dari folder `hari-21-testing` dengan Node.js 24, jalankan dua perintah ini dan tambahkan tesmu di [latihan.mjs](latihan.mjs).

```sh
node --test contoh.mjs
node --test latihan.mjs
```

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Tes menjadi lebih lambat dan akar kegagalan lebih sulit dilokalisasi. Uji fungsi kecil secara terpisah dan sisakan alur penting untuk browser.

</details>

## Bahan bacaan

[NestJS · Pengujian aplikasi](https://docs.nestjs.com/fundamentals/testing) · [Playwright · Menulis tes](https://playwright.dev/docs/writing-tests)
