import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import { keAtas } from '../utils/keAtas.js'

// Satu kotak destinasi: gambar dengan nama tempat di pojok kiri bawah
function KotakDestinasi({ item }) {
  return (
    <div className="kotak-destinasi muncul-scroll anim-zoom">
      <div className="kotak-destinasi-gambar">
        <img src={item.gambar} alt={item.nama} />
      </div>
      <h3>
        <a href="#" onClick={keAtas}>
          {item.nama}
        </a>
      </h3>
    </div>
  )
}

// Mosaic destinasi dipakai di Home One, Home Two, dan halaman Popular Destinations.
// Selain di Home One, latarnya abu-abu muda seperti website asli.
function Destinations({ halaman, daftar }) {
  return (
    <section className={halaman !== 'home1' ? 'bagian destinasi destinasi-abu' : 'bagian destinasi'}>
      <div className="container">
        <SectionTitle subjudul="Places To Go" judul="The Perfect Destinations" />

        <div className="row g-3">
          <div className="col-lg-6">
            <KotakDestinasi item={daftar[0]} />
            <div className="row g-3">
              <div className="col-6">
                <KotakDestinasi item={daftar[1]} />
              </div>
              <div className="col-6">
                <KotakDestinasi item={daftar[2]} />
              </div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <KotakDestinasi item={daftar[3]} />
            <KotakDestinasi item={daftar[4]} />
          </div>
          <div className="col-6 col-lg-3">
            <KotakDestinasi item={daftar[5]} />
            <KotakDestinasi item={daftar[6]} />
          </div>
        </div>

        <div className="text-center">
          <a href="#" className="tombol-garis" onClick={keAtas}>
            All Destinations
          </a>
        </div>
      </div>
    </section>
  )
}

export default Destinations