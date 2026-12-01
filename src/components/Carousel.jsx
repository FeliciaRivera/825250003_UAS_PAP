import React, { useState, useEffect } from 'react'

// Carousel geser untuk testimoni dan blog: bergeser otomatis dan bisa memakai titik navigasi.
// Daftar ditampilkan tiga kali berurutan agar pergeseran terasa tanpa ujung.
function Carousel({ daftar, tampilkan, kelasItem, jeda, titik }) {
  const n = daftar.length

  // Posisi dimulai dari salinan kedua (indeks n) agar bisa bergeser ke kiri maupun ke kanan
  const [posisi, setPosisi] = useState(n)

  // Saat bernilai false, perpindahan terjadi tanpa animasi (dipakai ketika melompat ke salinan tengah)
  const [animasi, setAnimasi] = useState(true)

  // Geser otomatis ke kartu berikutnya, timer dimulai ulang setiap posisi berubah
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimasi(true)
      setPosisi(posisi + 1)
    }, jeda)
    return () => clearTimeout(timer)
  }, [posisi, jeda])

  // Setelah animasi geser selesai, jika posisi keluar dari salinan tengah maka lompat kembali tanpa animasi
  function selesaiGeser(e) {
    if (e.target !== e.currentTarget) {
      return
    }
    if (posisi >= n * 2) {
      setAnimasi(false)
      setPosisi(posisi - n)
    } else if (posisi < n) {
      setAnimasi(false)
      setPosisi(posisi + n)
    }
  }

  const semua = daftar.concat(daftar, daftar)
  const aktif = posisi % n

  return (
    <div className="carousel-geser">
      <div className="carousel-geser-jalur">
        {semua.map((item, index) => (
          <div
            className={'carousel-geser-item ' + kelasItem}
            key={index}
            style={{
              transform: 'translateX(-' + posisi * 100 + '%)',
              transition: animasi ? 'transform 0.7s ease' : 'none',
            }}
            onTransitionEnd={selesaiGeser}
          >
            {tampilkan(item)}
          </div>
        ))}
      </div>

      {/* Titik navigasi, titik yang aktif berwarna biru */}
      {titik && (
        <div className="carousel-geser-titik">
          {daftar.map((item, index) => (
            <button
              type="button"
              key={index}
              aria-label={'Geser ke ' + (index + 1)}
              className={index === aktif ? 'aktif' : ''}
              onClick={() => {
                setAnimasi(true)
                setPosisi(n + index)
              }}
            ></button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Carousel
