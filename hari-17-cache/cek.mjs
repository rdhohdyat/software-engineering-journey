import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.deepEqual(m.kunci({kategori:' Seni '}),['buku','seni',1])
  assert.deepEqual(m.kunci({kategori:'SENI',tema:'gelap'}),m.kunci({kategori:'seni',tema:'terang'}))
  assert.deepEqual(m.kunci({kategori:'seni',halaman:3}),['buku','seni',3])
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
