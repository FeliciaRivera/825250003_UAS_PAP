import React from 'react'
import SectionTitle from './SectionTitle.jsx'
import Ikon from './Ikon.jsx'

// Bagian fitur layanan utama.
// Home One: "Our Way to Success" dengan ikon SVG. Home Two: "Whay Choose US" dengan ikon gambar.
function Features({ halaman, daftar }) {
  if (halaman === 'home1') {
    return (
      <section className="bagian fitur-satu">
        <div className="container">
          <SectionTitle subjudul="Basic Features" judul="Our Way to Success" />

          <div className="row jeda-3 g-4">
            {daftar.map((item) => (
              <div className="col-md-6 col-lg-4" key={item.judul}>
                <div className="kartu-fitur muncul-scroll">
                  <div className="kartu-fitur-ikon">
                    <Ikon nama={item.ikon} />
                  </div>
                  <h3>{item.judul}</h3>
                  <p>{item.teks}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bagian alasan">
      <div className="container">
        <SectionTitle subjudul="What we do" judul="Whay Choose US" />

        <div className="row jeda-3 g-4">
          {daftar.map((item, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="kartu-alasan muncul-scroll">
                <div className="kartu-alasan-ikon">
                  <img src={item.ikon} alt="" />
                </div>
                <div>
                  <h2>{item.judul}</h2>
                  <p>Perfectly simple &amp; easy to in our hour, when our ...</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
