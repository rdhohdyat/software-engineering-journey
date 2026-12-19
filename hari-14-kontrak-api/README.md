# Hari 14 · Kontrak dan error API

[Hari 13](../hari-13-transaksi/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-14) · [Hari 15](../hari-15-react/README.md)

Kontrak HTTP menyatakan metode, jalur, parameter, dan kemungkinan respons. Contoh yang konsisten membantu pemanggil mengetahui apa yang harus diperbaiki.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.md)** — Baca respons contoh. Tandai informasi yang bisa dipakai untuk mencocokkan laporan pengguna dengan log.
3. **Kerjakan [latihan](latihan.md)** — Dokumentasikan GET /kamus?kata=laut. Buat contoh respons ketika kata ditemukan, parameter kosong, dan kata tidak ada. Tambahkan requestId fiktif untuk error.
4. **Periksa hasil** — Periksa bahwa 200, 400, dan 404 bisa dibedakan tanpa membaca log. Tulis satu usulan tes untuk masing-masing respons.
5. **Tulis [catatan](catatan.md)** — Apa yang membantu tim menemukan kegagalan tanpa membocorkan detail internal?

## Cara berlatih

Baca dan isi dokumen Markdown di editor. Di VS Code tekan Ctrl+Shift+V untuk melihat pratinjau. Kerjakan jawaban di [latihan.md](latihan.md).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Gunakan pesan yang aman untuk pengguna serta ID request yang menghubungkan laporan dengan log internal terbatas.

</details>

## Bahan bacaan

[NestJS · OpenAPI](https://docs.nestjs.com/openapi/introduction) · [NestJS · Exception filters](https://docs.nestjs.com/exception-filters) · [NestJS · Logging](https://docs.nestjs.com/techniques/logger)
