import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import Ikon from './Ikon.jsx'
import { keAtas } from '../utils/keAtas.js'

// Kartu pemandu kapal, tampil sama di Home One dan Home Two
function Team({ daftar }) {
  return (
    <section className="bagian tim">
      <div className="container">
        <SectionTitle subjudul="Our Team" judul="Meet Our Excellent Guides" />

        <div className="row jeda-4 g-4">
          {daftar.map((orang) => (
            <div className="col-6 col-lg-3" key={orang.nama}>
              <div className="kartu-tim muncul-scroll">
                <div className="kartu-tim-foto">
                  <img src={orang.foto} alt={orang.nama} />
                  <a href="#" className="kartu-tim-bagikan" aria-label="Bagikan" onClick={keAtas}>
                    <Ikon nama="share" />
                  </a>
                </div>
                <div className="kartu-tim-isi">
                  <h2>{orang.nama}</h2>
                  <h5>{orang.jabatan}</h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Team