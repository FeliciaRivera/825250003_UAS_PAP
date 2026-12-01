import React, { useState } from 'react'
import { keAtas } from '../utils/keAtas.js'

// Formulir kecil "Book For Activities" milik Home Two, dipakai berulang
export function KotakPesan() {
  return (
    <div className="kotak-pesan">
      <h4>Book For Activities</h4>
      <select className="form-select">
        <option>Boat Meters</option>
        <option>Saab</option>
        <option>Opel</option>
        <option>Audi</option>
      </select>
      <button type="button" className="tombol-pesan" onClick={keAtas}>
        Start Booking
      </button>
    </div>
  )
}

const urutan = [1, 2, 3]

// Bagian booking: Home One berupa formulir pencarian di bawah slider,
// Home Two berupa tiga formulir berjajar di bawah bagian About
function Booking({ halaman }) {
  // Isian formulir pencarian Home One, setiap input terhubung ke state lewat onChange (controlled component)
  const [tanggalAmbil, setTanggalAmbil] = useState('')
  const [tanggalKembali, setTanggalKembali] = useState('')
  const [tipe, setTipe] = useState('All Makes')

  // Pesan hasil pencarian yang tampil di bawah formulir
  const [pesan, setPesan] = useState('')
  const [berhasil, setBerhasil] = useState(false)

  // Event submit: preventDefault mencegah halaman dimuat ulang, lalu isian diperiksa dengan if
  function cariKapal(e) {
    e.preventDefault()

    if (tanggalAmbil === '' || tanggalKembali === '') {
      setBerhasil(false)
      setPesan('Silakan isi tanggal pick-up dan drop-off terlebih dahulu.')
    } else if (tanggalKembali < tanggalAmbil) {
      setBerhasil(false)
      setPesan('Tanggal drop-off tidak boleh lebih awal dari tanggal pick-up.')
    } else {
      setBerhasil(true)
      setPesan('Mencari ' + tipe + ' untuk tanggal ' + tanggalAmbil + ' sampai ' + tanggalKembali + '.')
      // Data pencarian dicetak ke console (F12) untuk pengecekan, karena tidak ada backend
      console.log('Data pencarian:', { tanggalAmbil, tanggalKembali, tipe })
    }
  }

  if (halaman === 'home1') {
    return (
      <section className="booking-cari">
        <div className="container">
          <form className="kotak-booking" onSubmit={cariKapal}>
            <div className="row g-4 align-items-end">
              <div className="col-md-6 col-lg-3">
                <label htmlFor="tanggalAmbil">Pick - Up Date:</label>
                <input
                  type="date"
                  id="tanggalAmbil"
                  className="form-control"
                  value={tanggalAmbil}
                  onChange={(e) => setTanggalAmbil(e.target.value)}
                />
              </div>
              <div className="col-md-6 col-lg-3">
                <label htmlFor="tanggalKembali">Drop - Off Date:</label>
                <input
                  type="date"
                  id="tanggalKembali"
                  className="form-control"
                  value={tanggalKembali}
                  onChange={(e) => setTanggalKembali(e.target.value)}
                />
              </div>
              <div className="col-md-6 col-lg-3">
                <label htmlFor="tipeKapal">Select Make</label>
                <select id="tipeKapal" className="form-select" value={tipe} onChange={(e) => setTipe(e.target.value)}>
                  <option>All Makes</option>
                  <option>Boat</option>
                  <option>Ship</option>
                  <option>Boat Speed</option>
                </select>
              </div>
              <div className="col-md-6 col-lg-3">
                <button type="submit" className="tombol-cari">
                  Search
                </button>
              </div>
            </div>

            {/* Alert Bootstrap: hijau jika pencarian valid, merah jika ada isian yang salah */}
            {pesan !== '' && (
              <div className={berhasil ? 'alert alert-success mt-4 mb-0' : 'alert alert-danger mt-4 mb-0'} role="alert">
                {pesan}
              </div>
            )}
          </form>
        </div>
      </section>
    )
  }

  return (
    <section className="pb-5 mb-5">
      <div className="container">
        <div className="row g-4">
          {urutan.map((n) => (
            <div className="col-md-4" key={n}>
              <div className="muncul-scroll">
                <KotakPesan />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Booking