import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  for (const x of ['{','null','{}','{"jumlah":"2"}','{"jumlah":-1}','{"jumlah":1.5}']) assert.equal(m.periksa(x,2),'format')
  assert.equal(m.periksa('{"jumlah":3}',2),'beda')
  assert.equal(m.periksa('{"jumlah":0}',0),'ok')
  assert.equal(m.periksa('{"jumlah":2}',2),'ok')
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
