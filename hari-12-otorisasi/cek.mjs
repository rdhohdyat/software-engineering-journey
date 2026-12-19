import assert from 'node:assert/strict'
import * as m from './latihan.mjs'

try {
  assert.equal(m.nilaiEdit({id:1,peran:'pembaca'},1,'Hai'),'ok')
  assert.equal(m.nilaiEdit({id:2,peran:'editor'},1,'Hai'),'ok')
  assert.equal(m.nilaiEdit({id:2,peran:'editor'},1,'  '),'invalid')
  assert.equal(m.nilaiEdit({id:1,peran:'editor'},1,7),'invalid')
  assert.equal(m.nilaiEdit({id:2,peran:'pembaca'},1,''),'ditolak')
  assert.equal(m.nilaiEdit(null,1,'Hai'),'ditolak')
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
