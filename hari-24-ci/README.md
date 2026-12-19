# Hari 24 · Continuous integration

[Hari 23](../hari-23-docker/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-24) · [Hari 25](../hari-25-log/README.md)

Workflow memiliki pemicu, job, dan langkah. Sebuah langkah tes yang mengembalikan kode gagal dapat mencegah langkah lanjutan berjalan.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.yaml)** — Baca contoh workflow di editor. Tandai pemicu, lingkungan eksekusi, dan urutan langkah. File ini hanya bahan belajar.
3. **Kerjakan [latihan](latihan.yaml)** — Ubah pemicu menjadi pull_request. Tambahkan langkah menjalankan node --test setelah checkout dan setup Node. Tulis apa yang terjadi jika tes gagal.
4. **Periksa hasil** — Pastikan contoh sudah memuat kode sebelum tes, menentukan versi Node, dan tidak mengabaikan hasil gagal. Tidak perlu mengunggah apa pun.
5. **Tulis [catatan](catatan.md)** — Apa bukti bahwa tes benar-benar menentukan hasil CI?

## Cara berlatih

Baca cuplikan konfigurasi di editor dan periksa indentasinya. Latihan ini tidak menjalankan layanan atau workflow. Kerjakan jawaban di [latihan.yaml](latihan.yaml).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Pada salinan uji, sebuah tes gagal harus menghasilkan job gagal. Ketika penyebabnya diperbaiki, tes yang sama seharusnya lulus kembali.

</details>

## Bahan bacaan

[GitHub · Mulai dengan Actions](https://docs.github.com/en/actions/get-started/quickstart) · [GitHub · Menyimpan kredensial](https://docs.github.com/en/get-started/learning-to-code/storing-your-secrets-safely)
