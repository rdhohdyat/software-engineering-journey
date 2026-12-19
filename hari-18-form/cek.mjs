import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.deepEqual(m.validasi({nama:' Ria ',usia:1}),{})
  assert.deepEqual(m.validasi({nama:' N ',usia:3.5}),{nama:'Minimal 3 karakter',usia:'Usia tidak valid'})
  assert.deepEqual(m.validasi({nama:'Rima',usia:121}),{usia:'Usia tidak valid'})
  assert.deepEqual(m.validasi({nama:'Rima',usia:120}),{})
  assert.deepEqual(m.validasi({nama:null,usia:'4'}),{nama:'Minimal 3 karakter',usia:'Usia tidak valid'})
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
