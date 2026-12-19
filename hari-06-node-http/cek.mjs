import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.deepEqual(m.respons('GET','/ping'),{status:200,isi:'pong'})
  assert.deepEqual(m.respons('POST','/ping'),{status:405,isi:'metode'})
  assert.deepEqual(m.respons('GET','/tidak-ada'),{status:404,isi:'hilang'})
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
