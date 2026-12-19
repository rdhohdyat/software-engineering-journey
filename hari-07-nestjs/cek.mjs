import assert from 'node:assert/strict'
import * as m from './latihan.mts'

try {
  const s = new m.WaktuService()
  assert.equal(s.ubah(2),120)
  assert.deepEqual(new m.WaktuController(s).baca(0.5),{detik:30})
  assert.deepEqual(new m.WaktuController({ubah: n => n + 75}).baca(2),{detik:77})
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
