import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.deepEqual(m.bersih(Object.freeze([0,null,false,undefined,'',3])),[0,false,'',3])
  assert.deepEqual(m.bersih([]),[])
  assert.deepEqual(m.bersih([null,undefined]),[])
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
