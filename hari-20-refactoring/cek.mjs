import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.equal(m.tiket(5,true),0)
  assert.equal(m.tiket(6,true),15)
  assert.equal(m.tiket(6,false),20)
  assert.equal(m.tiket(30,false),20)
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
