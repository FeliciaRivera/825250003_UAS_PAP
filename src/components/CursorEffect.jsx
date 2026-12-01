import React, { useState, useEffect } from 'react'

// Efek kursor seperti demo Tripzap: lingkaran ungu yang mengikuti mouse dengan sedikit tertinggal,
// dan titik kecil di tengah yang selalu berada tepat di ujung kursor.
// Pada perangkat layar sentuh efek ini disembunyikan lewat CSS karena tidak ada mouse.
function CursorEffect() {
  // Posisi mouse di layar (dalam pixel)
  const [x, setX] = useState(-100)
  const [y, setY] = useState(-100)

  // Bernilai true saat kursor berada di atas link atau tombol, lingkaran lalu membesar
  const [diAtasTautan, setDiAtasTautan] = useState(false)

  // Bernilai false saat mouse keluar dari jendela browser, kursor lalu disembunyikan
  const [terlihat, setTerlihat] = useState(false)

  useEffect(() => {
    // Menyimpan posisi mouse setiap kali mouse bergerak
    function gerakMouse(e) {
      setX(e.clientX)
      setY(e.clientY)
      setTerlihat(true)
    }

    // Mengecek apakah elemen di bawah kursor adalah link atau tombol
    function cekTautan(e) {
      setDiAtasTautan(e.target.closest('a, button') !== null)
    }

    // relatedTarget bernilai null jika mouse keluar dari jendela browser
    function keluarJendela(e) {
      if (e.relatedTarget === null) {
        setTerlihat(false)
      }
    }

    window.addEventListener('mousemove', gerakMouse)
    window.addEventListener('mouseover', cekTautan)
    window.addEventListener('mouseout', keluarJendela)
    return () => {
      window.removeEventListener('mousemove', gerakMouse)
      window.removeEventListener('mouseover', cekTautan)
      window.removeEventListener('mouseout', keluarJendela)
    }
  }, [])

  // Posisi ditulis lewat transform agar gerakannya halus
  const posisi = { transform: 'translate(' + x + 'px, ' + y + 'px)' }

  let kelasLingkaran = 'kursor-lingkaran'
  if (diAtasTautan) {
    kelasLingkaran = kelasLingkaran + ' membesar'
  }
  if (!terlihat) {
    kelasLingkaran = kelasLingkaran + ' sembunyi'
  }

  return (
    <div className="kursor" aria-hidden="true">
      <div className={kelasLingkaran} style={posisi}>
        <span></span>
      </div>
      <div className={terlihat ? 'kursor-titik' : 'kursor-titik sembunyi'} style={posisi}></div>
    </div>
  )
}

export default CursorEffect
