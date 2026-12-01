import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import Carousel from './Carousel.jsx'

const bintang = [1, 2, 3, 4, 5]
const kutipan = "Your appreciation means the world to us, and we're delighted that you enjoyed your charter"

// Kartu testimoni Home One: kutipan miring, foto bulat, dan nama
function KartuSatu(item) {
  return (
    <div className="item-testimoni-satu">
      <p>{kutipan}</p>
      <img src={item.foto} alt={item.nama} draggable="false" />
      <h4>{item.nama}</h4>
    </div>
  )
}

// Kartu testimoni Home Two: foto dengan bintang biru, kutipan, nama, dan keterangan
function KartuDua(item) {
  return (
    <div className="item-testimoni-dua">
      <div className="item-testimoni-dua-foto">
        <img src={item.foto} alt={item.nama} draggable="false" />
        <div className="bintang-biru">
          {bintang.map((n) => (
            <span key={n}>★</span>
          ))}
        </div>
      </div>
      <div>
        <p>{item.teks}</p>
        <h4>{item.nama}</h4>
        <h5>Nov 2022, Charter Sailboat</h5>
      </div>
    </div>
  )
}

// Bagian review pelanggan berlatar gelap. Home One tiga kartu per layar, Home Two dua kartu dengan titik navigasi.
function Testimonials({ halaman, daftar }) {
  if (halaman === 'home1') {
    return (
      <section className="bagian testimoni-satu">
        <div className="container">
          <SectionTitle subjudul="Testimonials" judul="The Best Days Are Spent" terang={true} />
          <Carousel daftar={daftar} tampilkan={KartuSatu} kelasItem="tiga-kolom" jeda={5000} titik={false} />
        </div>
      </section>
    )
  }

  return (
    <section className="bagian testimoni-dua">
      <div className="container">
        <SectionTitle subjudul="Testimonial" judul="What Are Customer Says?" terang={true} />
        <Carousel daftar={daftar} tampilkan={KartuDua} kelasItem="dua-kolom" jeda={5000} titik={true} />
      </div>
    </section>
  )
}

export default Testimonials
