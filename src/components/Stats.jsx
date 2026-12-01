import React, { useState, useEffect } from 'react'

// Jumlah langkah hitungan, 20 langkah x 50 milidetik = 1 detik
const totalLangkah = 20

// Statistik pencapaian (khusus Home One). Angka menghitung naik saat bagian ini terlihat di layar.
function Stats({ daftar }) {
  const [mulai, setMulai] = useState(false)
  const [langkah, setLangkah] = useState(0)

  // Hitungan dimulai ketika bagian statistik sudah masuk ke layar
  useEffect(() => {
    function cekGulir() {
      const bagian = document.querySelector('.penghitung')
      if (bagian && bagian.getBoundingClientRect().top < window.innerHeight - 100) {
        setMulai(true)
      }
    }
    cekGulir()
    window.addEventListener('scroll', cekGulir)
    return () => window.removeEventListener('scroll', cekGulir)
  }, [])

  // Menambah satu langkah setiap 50 milidetik sampai angka mencapai nilai akhir
  useEffect(() => {
    if (mulai && langkah < totalLangkah) {
      const timer = setTimeout(() => setLangkah(langkah + 1), 50)
      return () => clearTimeout(timer)
    }
  }, [mulai, langkah])

  return (
    <section className="penghitung">
      <div className="container">
        <div className="row row-cols-2 row-cols-lg-4 g-0">
          {daftar.map((item) => (
            <div className="col kolom-hitung" key={item.label}>
              <span className="angka-hitung">{Math.round((item.angka * langkah) / totalLangkah)}</span>
              <span className="angka-hitung">K +</span>
              <h6>{item.label}</h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
