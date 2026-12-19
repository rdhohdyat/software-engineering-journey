import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  const a = m.buatPenghitung(5), b = m.buatPenghitung()
  assert.equal(a.baca(), 5)
  a.tambah()
  a.tambah()
  assert.equal(a.baca(), 7)
  assert.equal(b.baca(), 0)
  b.tambah()
  a.reset()
  assert.equal(a.baca(), 5)
  assert.equal(b.baca(), 1)
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
