import { useState } from 'react'
const warna = [{id:1,nama:'Ungu'},{id:2,nama:'Kuning'},{id:3,nama:'Merah'}]

export default function Daftar() {
  const [cari, setCari] = useState('')
  const hasil = warna // TODO filter
  return <section>
    <label>Cari warna <input value={cari} onChange={e => setCari(e.target.value)} /></label>
    <p>{hasil.length} warna</p>
    <ul>{/* TODO Gunakan hasil.map dan id sebagai key */}</ul>
  </section>
}
