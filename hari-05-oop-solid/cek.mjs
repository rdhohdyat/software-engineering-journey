import assert from 'node:assert/strict'
import * as m from './latihan.mts'

try {
  const a = [], b = []
  const x = new m.Penyapa({tulis:t => a.push(t)})
  const y = new m.Penyapa({tulis:t => b.push(t)})
  x.sapa(' Nia ')
  x.sapa('  ')
  y.sapa('Raka')
  assert.deepEqual(a,['Halo, Nia'])
  assert.deepEqual(b,['Halo, Raka'])
  console.log('Lulus! Sekarang tulis satu kasus uji tambahan dan jelaskan alasanmu.')
} catch (e) {
  console.error('Belum sesuai. Bandingkan hasil aktual (+) dengan harapan (−), lalu coba lagi.')
  console.error(e)
  process.exitCode = 1
}
