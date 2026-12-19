import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.deepEqual(m.rekap([]),{jumlah:0,rataRata:null})
  assert.deepEqual(m.rekap(Object.freeze([0,2,'9',null,4,NaN,Infinity])),{jumlah:3,rataRata:2})
  assert.deepEqual(m.rekap([-2,2]),{jumlah:2,rataRata:0})
  assert.deepEqual(m.rekap([false,'',undefined]),{jumlah:0,rataRata:null})
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
