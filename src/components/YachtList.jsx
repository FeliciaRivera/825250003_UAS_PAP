import React from 'react'
import Ikon from './Ikon.jsx'
import { keAtas } from '../utils/keAtas.js'

// Isi halaman Yesht Rent (Our Yachts): grid kartu kapal dengan gambar di atas dan info di bawah.
// Isi kartu memakai class yang sama dengan kartu armada Home Two, sehingga efek hover-nya ikut sama.
function YachtList({ daftar }) {
  return (
    <section className="bagian daftar-yacht">
      <div className="container">
        <div className="daftar-yacht-kotak">
          <div className="row jeda-3 g-4">
            {daftar.map((kapal) => (
              <div className="col-md-6 col-lg-4" key={kapal.nama}>
                <div className="kartu-yacht muncul-scroll anim-zoom">
                  <div className="kartu-yacht-gambar">
                    <img src={kapal.gambar} alt={kapal.nama} />
                    <img src="/img/ster-icon.png" alt="" className="kartu-yacht-bintang" />
                  </div>
                  <div className="kartu-kapal-isi">
                    <div className="kartu-kapal-atas">
                      <p>
                        <Ikon nama="map" /> {kapal.lokasi}
                      </p>
                      <span>4.5/5</span>
                    </div>
                    <h4>{kapal.nama}</h4>
                    <p className="kartu-kapal-info">12 Guests . 6 Beds . 2 Cabins . 1 Bathroom</p>
                    <div className="kartu-kapal-harga">
                      <h4>
                        $<span>{kapal.harga}</span> / week
                      </h4>
                      <a href="#" onClick={keAtas}>
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default YachtList