import React from 'react'
import { keAtas } from '../utils/keAtas.js'

// Ajakan menghubungi manajer (khusus Home One), bagian terakhir sebelum footer
function CallToAction() {
  return (
    <section className="bagian ajakan-sewa muncul-scroll anim-pudar">
      <div className="container">
        <h2>
          Interested in Chartering
          <br />
          Your Yacht?
        </h2>
        <p>
          If you’re already an Oyster yacht owner and considering offering for please, contact making the most of this
          valuable opportunity.
        </p>
        <a href="#" className="tombol-garis" onClick={keAtas}>
          Contact Manager
        </a>
      </div>
    </section>
  )
}

export default CallToAction