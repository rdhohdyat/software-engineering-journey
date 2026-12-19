# Hari 18 · Form dan validasi

[Hari 17](../hari-17-cache/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-18) · [Hari 19](../hari-19-fetch/README.md)

Validasi bisa dibentuk sebagai fungsi murni yang memetakan input ke pesan per kolom. Pemrosesan nilai perlu dibedakan dari tampilan error.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Prediksi hasil contoh ketika nama kosong, berisi spasi, atau memiliki spasi di kedua ujung.
3. **Kerjakan [latihan](latihan.mjs)** — Tulis validasi untuk nama minimal tiga karakter setelah trim dan usia berupa bilangan bulat 1 sampai 120. Kembalikan objek pesan hanya untuk kolom yang salah. Petakan aturan ini ke Zod di catatan.
4. **Periksa hasil** — Kasus valid menghasilkan objek kosong. Dua nilai tidak valid menghasilkan dua pesan. Jelaskan kapan React Hook Form boleh mengosongkan isian.
5. **Tulis [catatan](catatan.md)** — Kapan formulir aman dikosongkan?

## Cara berlatih

Buka terminal di folder `hari-18-form`. Gunakan Node.js 24.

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

Setelah server mengonfirmasi data tersimpan. Bila permintaan gagal, pertahankan input agar pengguna dapat memperbaikinya.

</details>

## Bahan bacaan

[React Hook Form · Panduan awal](https://react-hook-form.com/get-started) · [Zod · Dasar validasi](https://zod.dev/basics)
