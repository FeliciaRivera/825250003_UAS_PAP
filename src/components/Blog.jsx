import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import Ikon from './Ikon.jsx'
import Carousel from './Carousel.jsx'
import { keAtas } from '../utils/keAtas.js'

const teksBlog = 'Often the subject of controversy among athletes and followers of'

// Kartu artikel Home Two: gambar dengan label kategori, lalu kotak putih berisi judul
// Judul dan Read More membuka halaman detail artikel sesuai id artikel
function KartuBlog(item, bukaArtikel) {
  function buka(e) {
    e.preventDefault()
    bukaArtikel(item.id)
  }

  return (
    <div className="kartu-blog-dua">
      <div className="kartu-blog-dua-gambar">
        <img src={item.gambar} alt={item.judul} draggable="false" />
        <span>Uncategorized</span>
      </div>
      <div className="kartu-blog-dua-isi">
        <div className="kartu-blog-dua-meta">tripzap</div>
        <h2>
          <a href="#" onClick={buka}>
            {item.judul}
          </a>
        </h2>
        <p>{teksBlog}</p>
        <a href="#" className="kartu-blog-dua-baca" onClick={buka}>
          Read More
          <Ikon nama="right-arrow" />
        </a>
      </div>
    </div>
  )
}

// Bagian berita, tampilannya dipilih lewat prop jenis:
// Kartu carousel dan empat kartu kecil pada tampilan "berita" membuka halaman detail artikel lewat bukaArtikel,
// sedangkan artikel utama (Top Gorgeous Yachts) pada tampilan "berita" hanya menggulir ke atas.
// "berita" berupa satu artikel utama dan grid kartu kecil (Home One dan halaman Blog Grid),
// "carousel" berupa artikel yang bergeser (Home Two dan bagian atas halaman Blog Grid).
// Prop tampilJudul menentukan apakah judul bagian ikut tampil di atas carousel.
function Blog({ jenis, utama, daftar, tampilJudul, bukaArtikel }) {
  if (jenis === 'berita') {
    return (
      <section className="bagian blog-satu">
        <div className="container">
          <SectionTitle subjudul="Blogs & News" judul="Our Latest News Feed" />

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="blog-besar muncul-scroll anim-kiri">
                <img src={utama.gambar} alt={utama.judul} />
                <div className="blog-besar-teks">
                  <h5>{utama.label}</h5>
                  <h2>
                    <a href="#" onClick={keAtas}>
                      {utama.judul}
                    </a>
                  </h2>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="row g-3">
                {daftar.map((item) => (
                  <div className="col-6" key={item.judul}>
                    <div className="blog-kecil muncul-scroll anim-kanan">
                      <a
                        href="#"
                        className="blog-kecil-gambar"
                        onClick={(e) => {
                          e.preventDefault()
                          bukaArtikel(item.id)
                        }}
                      >
                        <img src={item.gambar} alt={item.judul} />
                      </a>
                      <div className="blog-kecil-isi">
                        <span>{item.kategori}</span>
                        <h2>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault()
                              bukaArtikel(item.id)
                            }}
                          >
                            {item.judul}
                          </a>
                        </h2>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bagian blog-dua">
      <div className="container">
        {tampilJudul && <SectionTitle subjudul="Latest Blog" judul="Recent blog & articles" gaya="6" />}
        <div className={tampilJudul ? 'mt-4' : ''}>
          <Carousel
            daftar={daftar}
            tampilkan={(item) => KartuBlog(item, bukaArtikel)}
            kelasItem="tiga-kolom"
            jeda={4000}
            titik={true}
          />
        </div>
      </div>
    </section>
  )
}

export default Blog