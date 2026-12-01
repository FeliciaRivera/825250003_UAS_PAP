import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import Ikon from './Ikon.jsx'
import { keAtas } from '../utils/keAtas.js'

// Bagian "What We Offer" (khusus Home One): tiga ikon lingkaran di atas foto berlatar gelap
function Services({ daftar }) {
  return (
    <section className="bagian layanan-kami">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 text-center">
            <SectionTitle subjudul="Explore" judul="What We Offer" terang={true} />

            <div className="row jeda-3 g-3 justify-content-center">
              {daftar.map((item) => (
                <div className="col-4" key={item.nama}>
                  <div className="ikon-layanan muncul-scroll anim-zoom">
                    <div className="ikon-layanan-bulat">
                      <span>
                        <Ikon nama={item.ikon} />
                      </span>
                    </div>
                    <h2>{item.nama}</h2>
                  </div>
                </div>
              ))}
            </div>

            <a href="#" className="tombol-tz mt-4" onClick={keAtas}>
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services