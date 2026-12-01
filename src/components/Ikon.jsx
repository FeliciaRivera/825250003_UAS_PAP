import React from 'react'
import dataIkon from '../data/dataIkon.js'

// Menampilkan satu ikon SVG berdasarkan namanya, warnanya mengikuti warna teks di sekitarnya
function Ikon({ nama }) {
  const ikon = dataIkon[nama]

  // Jika nama ikon tidak ada di data, tidak ada yang ditampilkan
  if (!ikon) {
    return null
  }

  return (
    <svg className="ikon" viewBox={ikon.viewBox} fill="currentColor" aria-hidden="true">
      <path d={ikon.d} />
    </svg>
  )
}

export default Ikon
