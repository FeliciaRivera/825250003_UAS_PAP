import React from 'react'
import { keAtas } from '../utils/keAtas.js'

// Bagian video (khusus Home One): tombol "Play" di tengah gambar kapal
function Video() {
  return (
    <section className="bagian-video">
      <div className="tombol-video">
        <a href="#" aria-label="Putar video" onClick={keAtas}></a>
        <h4>Play</h4>
      </div>
    </section>
  )
}

export default Video