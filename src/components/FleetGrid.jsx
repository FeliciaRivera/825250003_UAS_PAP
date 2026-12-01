import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import Ikon from './Ikon.jsx'
import { keAtas } from '../utils/keAtas.js'

const bintang = [1, 2, 3, 4, 5]

// Grid armada kapal. Home One memakai tiga kartu sewa, sedangkan Home Two dan halaman
// Destinations Details memakai enam kartu sewa mingguan.
// Efek hover (gambar membesar, lapisan warna, tombol muncul) diatur di index.css.
function FleetGrid({ halaman, daftar }) {
  if (halaman === 'home1') {
    return (
      <section className="bagian armada-satu">
        <div className="container">
          <SectionTitle subjudul="For Sale & Rent" judul="Fleet of Luxury Boats" />

          <div className="row jeda-3 g-4">
            {daftar.map((kapal) => (
              <div className="col-md-6 col-lg-4" key={kapal.nama}>
                <div className="kartu-armada muncul-scroll anim-zoom">
                  <div className="kartu-armada-gambar">
                    <img src={kapal.gambar} alt={kapal.nama} />
                  </div>
                  <div className="kartu-armada-isi">
                    <h3>
                      <a href="#" onClick={keAtas}>
                        {kapal.nama}
                      </a>
                    </h3>
                    <div className="kartu-armada-rating">
                      {bintang.map((n) => (
                        <span key={n}>★</span>
                      ))}
                      <a href="#" onClick={keAtas}>
                        (5.00 Rating)
                      </a>
                    </div>
                    <p className="kartu-armada-harga">
                      From
                      <br />
                      <span>$10 - $300</span>
                    </p>
                    <a href="#" className="kartu-armada-tombol" onClick={keAtas}>
                      Book Now
                      <Ikon nama="right-arrow" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="#" className="tombol-garis mt-4" onClick={keAtas}>
              View All Yachts
            </a>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bagian armada-dua">
      <div className="container">
        <SectionTitle subjudul="Book Today" judul="Yacht & Boats For All Seasons" />

        <div className="row jeda-2 g-4">
          {daftar.map((kapal) => (
            <div className="col-lg-6" key={kapal.nama}>
              <div className="kartu-kapal muncul-scroll anim-zoom">
                <div className="kartu-kapal-gambar">
                  <img src={kapal.gambar} alt={kapal.nama} />
                  <img src="/img/Icon-img.png" alt="" className="kartu-kapal-ikon" />
                </div>
                <div className="kartu-kapal-isi">
                  <div className="kartu-kapal-atas">
                    <p>
                      <Ikon nama="map" /> {kapal.lokasi}
                    </p>
                    <span>
                      <img src={kapal.bintang} alt="" /> 4.5/5
                    </span>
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
    </section>
  )
}

export default FleetGrid