# Hari 26 · System design

[Hari 25](../hari-25-log/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-26) · [Hari 27](../hari-27-antrean/README.md)

Estimasi beban dimulai dari satuan yang jelas. Rata-rata per detik menyembunyikan lonjakan dan belum cukup untuk menentukan kapasitas.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.md)** — Hitung ulang contoh dan ubah asumsi jumlah pembaca. Tandai sumber data dan titik yang mungkin menjadi lambat.
3. **Kerjakan [latihan](latihan.md)** — Sebuah katalog dibaca 600 orang masing-masing 3 kali per menit. Hitung permintaan per detik dan beban puncak 4 kali rata-rata. Sketsakan aliran data dan pilih satu metrik untuk menguji dugaanmu.
4. **Periksa hasil** — Hasil rata-rata adalah 30 permintaan per detik dengan puncak asumsi 120. Jelaskan kapan cache perlu diuji dan kapan data harus diperbarui.
5. **Tulis [catatan](catatan.md)** — Apa yang perlu dipikirkan jika API memiliki beberapa replika?

## Cara berlatih

Baca dan isi dokumen Markdown di editor. Di VS Code tekan Ctrl+Shift+V untuk melihat pratinjau. Kerjakan jawaban di [latihan.md](latihan.md).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

State yang harus konsisten antarpermintaan perlu dapat diakses oleh replika yang sesuai. Periksa sesi, invalidasi cache, dan penanganan pekerjaan ganda.

</details>

## Bahan bacaan

[GitHub · System Design Primer](https://github.com/donnemartin/system-design-primer) · [NestJS · Caching](https://docs.nestjs.com/techniques/caching)
