import { useState } from 'react'

export default function Contoh() {
  const [angka, setAngka] = useState(1)
  return <button onClick={() => setAngka(n => n + 1)}>Dua kali nilai = {2 * angka}</button>
}
