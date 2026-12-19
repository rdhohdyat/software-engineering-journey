# Hari 25 · Log dan evaluasi rilis

[Hari 24](../hari-24-ci/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-25) · [Hari 26](../hari-26-system-design/README.md)

Log yang memuat waktu, versi, dan status membantu menyelidiki perubahan perilaku. Angka dari sampel kecil perlu dikonfirmasi sebelum menjadi kesimpulan.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.md)** — Baca data fiktif dari dua versi. Kelompokkan jumlah respons 5xx dan total permintaan per versi.
3. **Kerjakan [latihan](latihan.md)** — Hitung persentase 5xx. Jika batas latihan adalah 10 persen, pilih versi yang perlu diselidiki. Tulis satu hipotesis, bukti tambahan, dan urutan pemeriksaan pemulihan.
4. **Periksa hasil** — Versi A memiliki 0 dari 3 error server dan B memiliki 2 dari 4. Pisahkan fakta yang terlihat dari dugaan penyebabnya.
5. **Tulis [catatan](catatan.md)** — Apa yang perlu dicek sebelum rollback aplikasi?

## Cara berlatih

Baca dan isi dokumen Markdown di editor. Di VS Code tekan Ctrl+Shift+V untuk melihat pratinjau. Kerjakan jawaban di [latihan.md](latihan.md).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Pastikan versi lama masih cocok dengan skema data dan konfigurasi saat ini, lalu verifikasi alur utama setelah pemulihan.

</details>

## Bahan bacaan

[Next.js · Deployment](https://nextjs.org/docs/app/getting-started/deploying) · [NestJS · Logging](https://docs.nestjs.com/techniques/logger) · [GitHub · Menyimpan kredensial](https://docs.github.com/en/get-started/learning-to-code/storing-your-secrets-safely)
