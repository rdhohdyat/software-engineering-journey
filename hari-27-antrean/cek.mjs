import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  const a = {id:'A',n:1}, b = {id:'B',n:2}
  const xs = Object.freeze([a,b,{id:'A',n:3}])
  assert.deepEqual(m.unik(xs),[a,b])
  assert.deepEqual(m.unik([]),[])
  assert.deepEqual(m.unik([a]),[a])
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
