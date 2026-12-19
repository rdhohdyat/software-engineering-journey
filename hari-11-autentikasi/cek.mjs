import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.equal(m.aktif(null,5),false)
  assert.equal(m.aktif({akhir:60,dicabut:false},59),true)
  assert.equal(m.aktif({akhir:60,dicabut:false},60),false)
  assert.equal(m.aktif({akhir:60,dicabut:true},30),false)
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
