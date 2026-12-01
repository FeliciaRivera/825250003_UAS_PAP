import React, { useState, useEffect } from 'react'
import dataHalaman from './data/dataHalaman.js'

import Navbar from './components/Navbar.jsx'
import Slider from './components/Slider.jsx'
import Booking from './components/Booking.jsx'
import About from './components/About.jsx'
import FleetGrid from './components/FleetGrid.jsx'
import Services from './components/Services.jsx'
import Destinations from './components/Destinations.jsx'
import Video from './components/Video.jsx'
import Stats from './components/Stats.jsx'
import Features from './components/Features.jsx'
import Testimonials from './components/Testimonials.jsx'
import Gallery from './components/Gallery.jsx'
import Team from './components/Team.jsx'
import Pricing from './components/Pricing.jsx'
import Blog from './components/Blog.jsx'
import CallToAction from './components/CallToAction.jsx'
import PageBanner from './components/PageBanner.jsx'
import YachtList from './components/YachtList.jsx'
import Contact from './components/Contact.jsx'
import BlogDetail from './components/BlogDetail.jsx'
import Footer from './components/Footer.jsx'
import ScrollUp from './components/ScrollUp.jsx'
import ChatButton from './components/ChatButton.jsx'
import CursorEffect from './components/CursorEffect.jsx'

function App() {
  // State halaman yang sedang tampil. Nilainya: home1, home2, yacht, popular, detail, blog, contact, atau artikel
  const [halaman, setHalaman] = useState('home1')

  // Id artikel yang sedang dibuka pada halaman detail blog
  const [idArtikel, setIdArtikel] = useState('explorer')

  // Membuka halaman detail artikel sesuai id yang dipilih lalu kembali ke atas
  function bukaArtikel(id) {
    setIdArtikel(id)
    setHalaman('artikel')
    window.scrollTo(0, 0)
  }

  // Data halaman yang aktif, ditambah data Home One dan Home Two yang dipakai ulang oleh halaman dalam
  const data = dataHalaman[halaman]
  const artikel = dataHalaman.artikel.find((item) => item.id === idArtikel)
  const home1 = dataHalaman.home1
  const home2 = dataHalaman.home2

  // Home One dan Home Two memakai slider, halaman lain memakai banner judul (breadcrumb)
  const halamanHome = halaman === 'home1' || halaman === 'home2'

  // Animasi muncul saat digulir. Setiap elemen .muncul-scroll yang sudah masuk layar
  // diberi class muncul-tampil, mirip contoh querySelectorAll, forEach, dan classList pada materi JavaScript.
  useEffect(() => {
    // Setiap kali halaman atau artikel berganti, tampilan langsung dimulai dari paling atas tanpa efek meluncur
    window.scrollTo({ top: 0, behavior: 'instant' })

    const daftar = document.querySelectorAll('.muncul-scroll')

    function cekMuncul() {
      daftar.forEach(function (elemen) {
        if (elemen.getBoundingClientRect().top < window.innerHeight - 60) {
          elemen.classList.add('muncul-tampil')
        }
      })
    }

    cekMuncul()
    window.addEventListener('scroll', cekMuncul)
    return () => window.removeEventListener('scroll', cekMuncul)
  }, [halaman, idArtikel])

  return (
    <div>
      <Navbar halaman={halaman} gantiHalaman={setHalaman} />

      {/* key membuat slider dan banner dimulai ulang (termasuk animasinya) saat halaman berganti */}
      {halamanHome ? (
        <Slider key={halaman} halaman={halaman} slides={data.slider} />
      ) : (
        <PageBanner
          key={halaman + idArtikel}
          judul={halaman === 'artikel' ? artikel.judul : data.judul}
          gantiHalaman={setHalaman}
        />
      )}

      {/* Susunan Home One dari atas ke bawah, sesuai urutan pada website demo */}
      {halaman === 'home1' && (
        <main>
          <Booking halaman={halaman} />
          <About halaman={halaman} data={data.about} />
          <FleetGrid halaman={halaman} daftar={data.armada} />
          <Services daftar={data.layanan} />
          <Destinations halaman={halaman} daftar={data.destinasi} />
          <Video />
          <Stats daftar={data.statistik} />
          <Features halaman={halaman} daftar={data.fitur} />
          <Testimonials halaman={halaman} daftar={data.testimoni} />
          <Team daftar={data.tim} />
          <Blog jenis="berita" utama={data.blogUtama} daftar={data.blog} bukaArtikel={bukaArtikel} />
          <CallToAction />
        </main>
      )}

      {/* Susunan Home Two dari atas ke bawah, sesuai urutan pada website demo */}
      {halaman === 'home2' && (
        <main>
          <About halaman={halaman} data={data.about} />
          <Booking halaman={halaman} />
          <Destinations halaman={halaman} daftar={data.destinasi} />
          <Testimonials halaman={halaman} daftar={data.testimoni} />
          <Features halaman={halaman} daftar={data.alasan} />
          <FleetGrid halaman={halaman} daftar={data.armada} />
          <Gallery daftar={data.galeri} />
          <Team daftar={data.tim} />
          <Pricing daftar={data.paket} />
          <Blog jenis="carousel" daftar={data.blog} tampilJudul={true} bukaArtikel={bukaArtikel} />
        </main>
      )}

      {/* Yesht Rent > Our Yachts: grid kartu kapal sewa */}
      {halaman === 'yacht' && (
        <main>
          <YachtList daftar={data.kapal} />
        </main>
      )}

      {/* Destinations > Popular Destinations: mosaic destinasi */}
      {halaman === 'popular' && (
        <main>
          <Destinations halaman={halaman} daftar={home1.destinasi} />
        </main>
      )}

      {/* Destinations > Destinations Details: kartu kapal sewa mingguan */}
      {halaman === 'detail' && (
        <main>
          <FleetGrid halaman={halaman} daftar={home2.armada} />
        </main>
      )}

      {/* Blog > Blog Grid: carousel artikel lalu bagian berita terbaru */}
      {halaman === 'blog' && (
        <main>
          <Blog jenis="carousel" daftar={home2.blog} tampilJudul={false} bukaArtikel={bukaArtikel} />
          <Blog jenis="berita" utama={home1.blogUtama} daftar={home1.blog} bukaArtikel={bukaArtikel} />
        </main>
      )}

      {/* Detail artikel: dibuka dari kartu kecil Our Latest News Feed atau dari daftar Recent Posts */}
      {halaman === 'artikel' && (
        <main key={idArtikel}>
          <BlogDetail artikel={artikel} daftarArtikel={dataHalaman.artikel.slice(0, 5)} bukaArtikel={bukaArtikel} />
        </main>
      )}

      {/* Contact: formulir pesan dan peta */}
      {halaman === 'contact' && (
        <main>
          <Contact />
        </main>
      )}

      <Footer gantiHalaman={setHalaman} />

      {/* Tombol scroll-up di kanan layar dan tombol chat (dengan modal Bootstrap) di kiri layar */}
      <ScrollUp />
      <ChatButton />

      {/* Lingkaran ungu yang mengikuti kursor, seperti pada website demo */}
      <CursorEffect />
    </div>
  )
}

export default App