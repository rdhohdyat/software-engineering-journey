# Hari 15 · React dan rendering

[Hari 14](../hari-14-kontrak-api/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-15) · [Hari 16](../hari-16-nextjs/README.md)

State menyimpan hal yang berubah karena interaksi. Nilai yang bisa dihitung dari props dan state dapat dihitung saat render.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.jsx)** — Baca komponen contoh. Gambarkan hasil awal dan hasil setelah dua klik. Tandai state dan nilai turunan.
3. **Kerjakan [latihan](latihan.jsx)** — Lengkapi komponen daftar warna. Simpan hanya teks pencarian di state, saring berdasarkan nama tanpa membedakan kapital, lalu tampilkan jumlah dan daftar dengan key stabil.
4. **Periksa hasil** — Simulasikan pencarian kosong, UN, dan x. Hasilnya berturut-turut 3, 2, dan 0 item. Jelaskan kenapa daftar hasil tidak perlu state tersendiri.
5. **Tulis [catatan](catatan.md)** — Mengapa indeks array berisiko dijadikan key?

## Cara berlatih

Ini potongan komponen React untuk dilengkapi di editor. Telusuri hasil render secara manual atau gunakan lingkungan React milikmu bila sudah tersedia. Kerjakan jawaban di [latihan.jsx](latihan.jsx).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Saat urutan berubah, indeks bisa mewakili item lain. ID yang stabil menjaga hubungan antara komponen dan data.

</details>

## Bahan bacaan

[React · Render dan commit](https://react.dev/learn/render-and-commit) · [React · Mengelola state](https://react.dev/learn/managing-state)
