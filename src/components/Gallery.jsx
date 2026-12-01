import React, { useState } from 'react'
import SectionTitle from './SectionTitle.jsx'

// Galeri model kapal terbaru (khusus Home Two): dua gambar di baris atas, tiga gambar di baris bawah.
// Klik gambar membuka tampilan besar dengan panah untuk berpindah gambar.
function Gallery({ daftar }) {
  // Indeks gambar yang sedang dibuka, null berarti tampilan besar tertutup
  const [buka, setBuka] = useState(null)

  function gambarSebelumnya(e) {
    e.stopPropagation()
    if (buka === 0) {
      setBuka(daftar.length - 1)
    } else {
      setBuka(buka - 1)
    }
  }

  function gambarBerikutnya(e) {
    e.stopPropagation()
    if (buka === daftar.length - 1) {
      setBuka(0)
    } else {
      setBuka(buka + 1)
    }
  }

  return (
    <section className="bagian galeri-dua">
      <div className="container">
        <SectionTitle subjudul="Latest Model" judul="Explore the beauty of our exhibition." gaya="6" />

        <div className="row g-3 mt-3">
          {daftar.map((gambar, index) => (
            // Dua gambar pertama selebar setengah, tiga sisanya selebar sepertiga
            <div className={index < 2 ? 'col-md-6' : 'col-md-4'} key={gambar}>
              <a
                href={gambar}
                className="galeri-item muncul-scroll anim-zoom"
                onClick={(e) => {
                  e.preventDefault()
                  setBuka(index)
                }}
              >
                <img src={gambar} alt={'Galeri ' + (index + 1)} />
                <span className="galeri-plus"></span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {buka !== null && (
        <div className="lightbox" onClick={() => setBuka(null)}>
          <span className="lightbox-nomor">
            {buka + 1} / {daftar.length}
          </span>
          <button type="button" className="lightbox-tutup" aria-label="Tutup" onClick={() => setBuka(null)}>
            &times;
          </button>
          <button type="button" className="lightbox-panah kiri" aria-label="Sebelumnya" onClick={gambarSebelumnya}>
            &#8249;
          </button>
          <img src={daftar[buka]} alt={'Galeri ' + (buka + 1)} key={buka} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="lightbox-panah kanan" aria-label="Berikutnya" onClick={gambarBerikutnya}>
            &#8250;
          </button>
        </div>
      )}
    </section>
  )
}

export default Gallery
