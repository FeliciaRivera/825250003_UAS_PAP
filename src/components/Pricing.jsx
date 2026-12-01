import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import Ikon from './Ikon.jsx'
import { keAtas } from '../utils/keAtas.js'

const fasilitas = ['Free breakfast', 'Free Champagne', 'Special Treatment', '24/7 Full Support', 'Delicious dinar']

// Tiga paket harga mingguan (khusus Home Two)
function Pricing({ daftar }) {
  return (
    <section className="bagian harga">
      <div className="container">
        <SectionTitle subjudul="Pricing Plan" judul="Choose Your Pricing Plan" />

        <div className="row jeda-3 g-4">
          {daftar.map((paket) => (
            <div className="col-lg-4" key={paket.nama}>
              <div className="kartu-harga muncul-scroll">
                <h3>{paket.nama}</h3>
                <div className="kartu-harga-angka">
                  <span className="mata-uang">$</span>
                  <span className="nominal">{paket.harga}</span>
                  <span className="per-minggu">/ Week</span>
                </div>
                <ul>
                  {fasilitas.map((item, urutan) => (
                    // Fasilitas paling bawah dicoret sesuai jumlah "coret" pada data paket
                    <li key={item} className={urutan >= fasilitas.length - paket.coret ? 'dicoret' : ''}>
                      <Ikon nama="right-arrow" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#" className="tombol-paket" onClick={keAtas}>
                  Choose Plan
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing