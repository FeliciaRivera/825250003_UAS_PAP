import React from 'react'
import Ikon from './Ikon.jsx'
import { keAtas } from '../utils/keAtas.js'

const sosial = ['facebook-4', 'pinterest-1', 'instagram-logo', 'linkedin-3']
// Tautan cepat beserta halaman tujuannya. Pages tidak memiliki halaman sehingga hanya menggulir ke atas
const tautan = [
  { nama: 'Home', halaman: 'home1' },
  { nama: 'Yesht Rent', halaman: 'yacht' },
  { nama: 'Destination', halaman: 'popular' },
  { nama: 'Pages', halaman: '' },
  { nama: 'Blog', halaman: 'blog' },
  { nama: 'Contact', halaman: 'contact' },
]
const kontak = [
  // Alamat dipecah dua seperti demo: kata Vegas turun ke baris berikutnya pada layar besar
  { ikon: 'map', judul: 'Location:', isi: '2976 Sunrise Avenue, Las', lanjutan: 'Vegas' },
  { ikon: 'mail', judul: 'Email:', isi: 'example@mail.com' },
  { ikon: 'call-answer', judul: 'Phone:', isi: '+8 91230 456 789' },
]
// Urutan galeri mengikuti demo: kiri atas, kanan atas, kiri bawah, kanan bawah
const galeri = ['/img/gallery3.jpg', '/img/gallery2.jpg', '/img/gallery1.jpg', '/img/gallery4.jpg']

// Footer biru tua yang tampil sama di semua halaman.
// Bagian atas dibagi 4 kolom (profil, tautan cepat, kontak, galeri), baris hak cipta hanya 1 kolom.
// Gaya footer ada di file CSS eksternal src/css/footer.css.
function Footer({ gantiHalaman }) {
  // Membuka halaman tujuan tautan cepat lalu kembali ke atas, atau hanya ke atas jika tidak ada halamannya
  function bukaHalaman(e, nama) {
    if (nama === '') {
      keAtas(e)
      return
    }
    e.preventDefault()
    gantiHalaman(nama)
    window.scrollTo(0, 0)
  }

  return (
    <footer className="tz-footer">
      <div className="container">
        {/* Empat kolom: masing-masing col-lg-3 pada layar besar, dua kolom pada tablet, satu kolom pada ponsel */}
        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <img src="/img/logo-footer.png" alt="Tripzap" className="footer-logo" />
            <p>
              Lorem ipsum dolor sit amet, consec tetur elit eiusmod tempor incididunt labore dolore magna aliqua consec
              tetur adipis cing elite
            </p>
            <div className="footer-sosial">
              {sosial.map((nama) => (
                <a href="#" key={nama} aria-label={nama} onClick={keAtas}>
                  <Ikon nama={nama} />
                </a>
              ))}
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <h2>Quicklinks</h2>
            <ul className="footer-tautan">
              {tautan.map((item) => (
                <li key={item.nama}>
                  <a href="#" onClick={(e) => bukaHalaman(e, item.halaman)}>
                    {item.nama}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-6 col-lg-3">
            <h2>Get In Touch</h2>
            <ul className="footer-kontak">
              {kontak.map((item) => (
                <li key={item.judul}>
                  <Ikon nama={item.ikon} />
                  <span>
                    <strong>{item.judul}</strong>
                    <br />
                    {item.isi}
                    {/* Baris kedua alamat. Tag br hanya aktif mulai layar lg, di layar kecil teks tetap menyambung */}
                    {item.lanjutan && (
                      <span>
                        <br className="d-none d-lg-inline" /> {item.lanjutan}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-6 col-lg-3">
            <h2>Gallery</h2>
            <div className="row gx-3 gy-0 footer-galeri">
              {galeri.map((gambar) => (
                <div className="col-6" key={gambar}>
                  <a href="#" onClick={keAtas}>
                    <img src={gambar} alt="Galeri Tripzap" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Baris hak cipta satu kolom penuh (col-12) */}
        <div className="row footer-bawah">
          <div className="col-12">
            Boat Trip @2025. Boat All Rights Reserved By <span>Dream IT</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer