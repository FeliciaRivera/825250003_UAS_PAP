import React from 'react'

// Judul bagian yang dipakai berulang di banyak komponen.
// gaya "6" dipakai Home Two (rata kiri, garis di kanan), selain itu gaya judul tengah Home One.
function SectionTitle({ subjudul, judul, gaya, terang, rata }) {
  let kelas = gaya === '6' ? 'judul-gaya6' : 'judul-gaya3'

  if (terang) {
    kelas = kelas + ' judul-terang'
  }
  if (rata === 'kiri') {
    kelas = kelas + ' judul-kiri'
  }

  return (
    <div className={kelas + ' muncul-scroll'}>
      <h5>{subjudul}</h5>
      <h3>{judul}</h3>
    </div>
  )
}

export default SectionTitle
