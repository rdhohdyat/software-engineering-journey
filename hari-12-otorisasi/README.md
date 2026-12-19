# Hari 12 · Otorisasi dan validasi

[Hari 11](../hari-11-autentikasi/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-12) · [Hari 13](../hari-13-transaksi/README.md)

Validasi memeriksa bentuk input. Otorisasi memeriksa siapa yang boleh melakukan tindakan. Keduanya bisa diuji sebagai fungsi terpisah.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Bandingkan dua kondisi pada contoh. Buat tabel yang memisahkan input valid dari izin mengubah.
3. **Kerjakan [latihan](latihan.mjs)** — Kembalikan ditolak jika pelaku bukan pemilik dan bukan editor. Jika ia berhak, hasilnya invalid untuk isi nonteks atau kosong setelah trim, dan ok untuk teks lain.
4. **Periksa hasil** — Coba pemilik, editor, dan pembaca. Tetapkan prioritas izin jika input dan izin sama-sama bermasalah.
5. **Tulis [catatan](catatan.md)** — Mengapa menyembunyikan tombol hapus belum cukup?

## Cara berlatih

Buka terminal di folder `hari-12-otorisasi`. Gunakan Node.js 24.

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

Tombol hanya mengatur tampilan. Keputusan izin harus diterapkan di server pada setiap operasi terkait.

</details>

## Bahan bacaan

[NestJS · Hak akses](https://docs.nestjs.com/security/authorization) · [NestJS · Validasi input](https://docs.nestjs.com/techniques/validation)
