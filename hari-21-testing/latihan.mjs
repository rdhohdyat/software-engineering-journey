import test from 'node:test'
import assert from 'node:assert/strict'

function batasi(n) { return Math.max(0, Math.min(100, n)) }

test('nilai tengah dipertahankan', () => assert.equal(batasi(53), 53))
// TODO Tambahkan tes di bawah batas, tepat pada kedua batas, dan di atas batas.
