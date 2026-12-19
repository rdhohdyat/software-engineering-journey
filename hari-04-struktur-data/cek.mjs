import assert from 'node:assert/strict'
import * as m from './latihan.mts'

try {
  assert.deepEqual(m.frekuensi(Object.freeze(['Merah',' merah ','biru','  '])), new Map([['merah',2],['biru',1]]))
  assert.deepEqual(m.frekuensi([]), new Map())
  assert.equal(m.frekuensi(['A','a','a']).get('a'),3)
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
