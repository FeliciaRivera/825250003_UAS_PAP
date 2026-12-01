import React, { useState, useEffect } from 'react'

// Tombol scroll-up di sisi kanan layar (tanpa tombol scroll-down).
// Tombol baru muncul setelah halaman digulir lebih dari 300px.
function ScrollUp() {
  const [tampil, setTampil] = useState(false)

  // Mengecek posisi gulir setiap kali event scroll terjadi pada window
  useEffect(() => {
    function cekGulir() {
      setTampil(window.scrollY > 300)
    }
    window.addEventListener('scroll', cekGulir)
    return () => window.removeEventListener('scroll', cekGulir)
  }, [])

  // Kembali ke bagian paling atas halaman dengan gerakan halus
  function keAtas() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      className={tampil ? 'scroll-up tampil' : 'scroll-up'}
      onClick={keAtas}
    >
      <span></span>
    </button>
  )
}

export default ScrollUp
