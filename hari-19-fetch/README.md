# Hari 19 · Fetch dan error HTTP

[Hari 18](../hari-18-form/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-19) · [Hari 20](../hari-20-refactoring/README.md)

Kegagalan jaringan dan respons HTTP gagal memberi sinyal berbeda. Fungsi pemanggil bisa menerjemahkannya menjadi keadaan tampilan yang dapat diuji.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Baca objek Response buatan pada contoh. Bandingkan ok dan status tanpa mengakses internet.
3. **Kerjakan [latihan](latihan.mjs)** — Panggil fungsi muat yang disuntikkan. Kembalikan jaringan saat Promise ditolak, http saat ok salah, format saat JSON rusak atau bukan array, kosong untuk array kosong, dan siap untuk array berisi.
4. **Periksa hasil** — Jalankan lima skenario. Buat sketsa tampilan saat loading dan jelaskan kapan tombol coba lagi muncul.
5. **Tulis [catatan](catatan.md)** — Mengapa fetch yang berhasil diselesaikan masih bisa membawa error?

## Cara berlatih

Buka terminal di folder `hari-19-fetch`. Gunakan Node.js 24.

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

Respons HTTP seperti 404 atau 500 tetap dapat menghasilkan objek Response. Periksa properti ok atau status.

</details>

## Bahan bacaan

[Next.js · Pengambilan data](https://nextjs.org/docs/app/getting-started/fetching-data) · [MDN · Cara kerja HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
