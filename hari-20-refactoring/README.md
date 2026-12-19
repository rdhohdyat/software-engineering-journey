# Hari 20 · Refactoring

[Hari 19](../hari-19-fetch/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-20) · [Hari 21](../hari-21-testing/README.md)

Refactoring mengubah struktur kode sambil mempertahankan perilaku yang sudah disepakati. Tes awal membuat perubahan lebih mudah diperiksa.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.mjs)** — Cocokkan fungsi ringkas pada contoh dengan kode awal latihan. Jalankan cek sebelum mengedit apa pun.
3. **Kerjakan [latihan](latihan.mjs)** — Rapikan percabangan harga tiket menjadi aturan yang mudah dibaca. Pertahankan angka dan prioritas yang ada. Tambahkan satu kasus uji untuk batas usia.
4. **Periksa hasil** — Tes awal dan akhir harus lulus. Anak di bawah 6 tahun tetap gratis walaupun ia anggota. Jelaskan satu keputusan refactoring.
5. **Tulis [catatan](catatan.md)** — Kapan sebuah abstraksi terlalu dini?

## Cara berlatih

Buka terminal di folder `hari-20-refactoring`. Gunakan Node.js 24.

```sh
node contoh.mjs
```

Edit [latihan.mjs](latihan.mjs) dan simpan. Jalankan pemeriksaan kapan pun kamu ingin melihat perbandingan hasil.

```sh
node cek.mjs
```

Kode awal sudah lulus. Tes membantu menjaga perilaku fungsi selama kamu merapikannya.

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Ketika kemiripan hanya kebetulan atau lapisan baru lebih sulit dipahami daripada implementasi langsung.

</details>

## Bahan bacaan

[Refactoring Guru · Teknik refactoring](https://refactoring.guru/refactoring/techniques) · [Refactoring Guru · Strategy](https://refactoring.guru/design-patterns/strategy)
