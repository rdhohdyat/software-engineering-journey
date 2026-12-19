# Hari 27 · Cache dan antrean

[Hari 26](../hari-26-system-design/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-27) · [Hari 28](../hari-28-review-ai/README.md)

Cache menyimpan hasil baca sementara. Antrean menyimpan pekerjaan yang perlu diproses. Pesan bisa terkirim ulang sehingga penerima perlu mengenali duplikat.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Bandingkan pembacaan cache dan pengambilan pesan pada contoh. Amati dua pesan dengan ID sama.
3. **Kerjakan [latihan](latihan.mjs)** — Simulasikan penyaringan pesan ganda dalam satu batch. Pertahankan objek pertama untuk setiap ID dan urutan kemunculan. Jangan ubah array asal.
4. **Periksa hasil** — Untuk ID A, B, A hasilnya A, B. Jelaskan mengapa Set di memori hilang saat proses dihentikan dan apa peran penyimpanan bersama seperti Redis.
5. **Tulis [catatan](catatan.md)** — Mengapa worker perlu bisa menangani pesan yang sama lebih dari sekali?

## Cara berlatih

Buka terminal di folder `hari-27-antrean`. Gunakan Node.js 24.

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

Pengiriman bisa diulang saat konfirmasi gagal. Gunakan identitas operasi dan pencatatan yang konsisten untuk membatasi efek ganda.

</details>

## Bahan bacaan

[NestJS · Caching](https://docs.nestjs.com/techniques/caching) · [NestJS · Antrean pekerjaan](https://docs.nestjs.com/techniques/queues)
