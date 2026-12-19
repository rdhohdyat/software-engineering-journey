import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.equal(await m.keadaan(async()=>{throw Error('putus')}),'jaringan')
  assert.equal(await m.keadaan(async()=>new Response('x',{status:404})),'http')
  assert.equal(await m.keadaan(async()=>new Response('x')),'format')
  assert.equal(await m.keadaan(async()=>new Response('{}')),'format')
  assert.equal(await m.keadaan(async()=>new Response('[]')),'kosong')
  assert.equal(await m.keadaan(async()=>new Response('[1]')),'siap')
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
