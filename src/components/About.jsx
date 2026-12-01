import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import Ikon from './Ikon.jsx'
import { KotakPesan } from './Booking.jsx'
import { keAtas } from '../utils/keAtas.js'

// Bagian pengenalan. Isi dan tata letaknya berganti mengikuti halaman yang aktif.
function About({ halaman, data }) {
  // Home One: gambar di kiri, teks dan dua poin berikon di kanan, lalu kotak biru "Welcome!"
  if (halaman === 'home1') {
    return (
      <div>
        <section className="bagian about-satu">
          <div className="container">
            <div className="row align-items-center g-4">
              <div className="col-lg-6">
                <img src={data.gambar} alt={data.judul} className="about-satu-gambar muncul-scroll anim-kiri" />
              </div>

              <div className="col-lg-6 about-satu-isi">
                <SectionTitle subjudul={data.subjudul} judul={data.judul} rata="kiri" />
                <p className="about-satu-teks">{data.teks}</p>

                {data.poin.map((item) => (
                  // Ikon dan judul sebaris, deskripsi di bawahnya rata kiri sejajar ikon seperti demo
                  <div className="kotak-ikon muncul-scroll anim-kanan" key={item.judul}>
                    <div className="kotak-ikon-judul">
                      <div className="kotak-ikon-bulat">
                        <Ikon nama="right-arrow" />
                      </div>
                      <h2>{item.judul}</h2>
                    </div>
                    <p>{item.teks}</p>
                  </div>
                ))}

                <a href="#" className="tombol-tz" onClick={keAtas}>
                  View More
                  <Ikon nama="right-arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="sambutan">
          <div className="container">
            <div className="row justify-content-end">
              <div className="col-lg-6">
                <div className="kotak-sambutan muncul-scroll anim-zoom">
                  <h1>{data.sambutan.judul}</h1>
                  <h2>{data.sambutan.teks}</h2>
                  <a href="#" className="tombol-tz" onClick={keAtas}>
                    {data.sambutan.tombol}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
  }

  // Home Two: gambar, judul, tombol Play, huruf awal besar, dan formulir booking di kanan
  return (
    <section className="bagian about-dua">
      <div className="container">
        <div className="row g-4 align-items-start">
          <div className="col-lg-7">
            <div className="about-dua-kiri muncul-scroll anim-kiri">
              <div className="row g-3 align-items-center">
                <div className="col-sm-5">
                  <img src={data.gambar} alt={data.judul} className="about-dua-gambar" />
                </div>
                <div className="col-sm-7">
                  <SectionTitle subjudul={data.subjudul} judul={data.judul} gaya="6" />
                  <div className="play-kecil">
                    <a href="#" aria-label="Putar video" onClick={keAtas}></a>
                    <h4>Play</h4>
                  </div>
                </div>
              </div>

              <div className="about-dua-paragraf">
                <h2>E</h2>
                <p>{data.teks}</p>
              </div>

              <a href="#" className="tautan-lanjut" onClick={keAtas}>
                More About Us
                <Ikon nama="right-arrow" />
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="about-dua-booking muncul-scroll anim-kanan">
              <KotakPesan />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About