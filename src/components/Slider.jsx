import React, { useState, useEffect } from 'react'
import { keAtas } from '../utils/keAtas.js'

// Slider utama memakai class carousel Bootstrap. Slide yang tampil diatur oleh state posisi.
function Slider({ halaman, slides }) {
  // State posisi slide yang sedang tampil, dimulai dari slide pertama (indeks 0)
  const [posisi, setPosisi] = useState(0)

  // Pindah ke slide berikutnya, kembali ke slide pertama jika sudah di akhir
  function berikutnya() {
    if (posisi === slides.length - 1) {
      setPosisi(0)
    } else {
      setPosisi(posisi + 1)
    }
  }

  // Pindah ke slide sebelumnya, lompat ke slide terakhir jika sedang di awal
  function sebelumnya() {
    if (posisi === 0) {
      setPosisi(slides.length - 1)
    } else {
      setPosisi(posisi - 1)
    }
  }

  // Slide berganti otomatis setiap 7 detik, timer diulang setiap kali posisi berubah.
  // setPosisi menerima fungsi agar selalu memakai posisi terbaru.
  useEffect(() => {
    const timer = setTimeout(() => {
      setPosisi((sekarang) => (sekarang === slides.length - 1 ? 0 : sekarang + 1))
    }, 7000)
    return () => clearTimeout(timer)
  }, [posisi, slides.length])

  return (
    <section className={'carousel slide carousel-fade tz-slider ' + halaman}>
      <div className="carousel-inner">
        {slides.map((slide, index) => (
          // Hanya slide aktif yang mendapat class active, class ini juga memicu animasi teks naik di index.css
          <div
            className={index === posisi ? 'carousel-item active' : 'carousel-item'}
            key={index}
            style={{ backgroundImage: 'url(' + slide.gambar + ')' }}
          >
            <div className="container h-100">
              {halaman === 'home1' ? (
                // Home One: teks di tengah dengan judul huruf sambung
                <div className="slide-teks text-center">
                  <h1 className="judul-home1 anim-teks">{slide.judul}</h1>
                  <p className="anim-teks">{slide.teks}</p>
                  <a href="#" className="btn tz-btn anim-teks" onClick={keAtas}>
                    Discover More
                  </a>
                </div>
              ) : (
                // Home Two: teks rata kiri dengan tombol video
                <div className="slide-teks text-start">
                  <h1 className="judul-home2 anim-teks">
                    {slide.judul}
                    <br />
                    {slide.judul2}
                  </h1>
                  <p className="anim-teks">{slide.teks}</p>
                  <div className="d-flex align-items-center gap-3 anim-teks">
                    <a href="#" className="btn tz-btn" onClick={keAtas}>
                      Discover More
                    </a>
                    <a href="#" className="tombol-play" aria-label="Putar video" onClick={keAtas}>
                      <span className="ikon-play"></span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Tombol navigasi slider memakai class bawaan Bootstrap */}
      <button className="carousel-control-prev" type="button" onClick={sebelumnya}>
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" onClick={berikutnya}>
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </section>
  )
}

export default Slider