import React, { useState } from 'react'
import SectionTitle from './SectionTitle.jsx'

// Isi halaman Contact: formulir pesan di kiri dan peta Google Maps di kanan.
// Tidak ada backend, jadi saat dikirim formulir hanya menampilkan pesan berhasil lalu dikosongkan.
function Contact() {
  // Setiap isian formulir disimpan di state masing-masing
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [subjek, setSubjek] = useState('')
  const [pesan, setPesan] = useState('')

  // Bernilai true setelah formulir dikirim, dipakai untuk menampilkan alert Bootstrap
  const [terkirim, setTerkirim] = useState(false)

  // Mencegah halaman dimuat ulang, menampilkan pesan berhasil, lalu mengosongkan formulir
  function kirimPesan(e) {
    e.preventDefault()
    setTerkirim(true)
    setNama('')
    setEmail('')
    setSubjek('')
    setPesan('')
  }

  return (
    <section className="bagian kontak">
      <div className="container">
        <SectionTitle subjudul="Contact" judul="Send Your Message" />

        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <div className="muncul-scroll anim-kiri">
              <h2 className="kontak-judul">Contact form</h2>

              {terkirim && (
                <div className="alert alert-success" role="alert">
                  Terima kasih, pesan Anda sudah terkirim.
                </div>
              )}

              <form className="kontak-form" onSubmit={kirimPesan}>
                <div className="row g-3">
                  <div className="col-sm-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Name"
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-sm-6">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                      value={subjek}
                      onChange={(e) => setSubjek(e.target.value)}
                    />
                  </div>
                  <div className="col-12">
                    <textarea
                      className="form-control"
                      rows="3"
                      placeholder="Message"
                      value={pesan}
                      onChange={(e) => setPesan(e.target.value)}
                      required
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="kontak-tombol">
                      Submit Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="kontak-peta muncul-scroll anim-kanan">
              <iframe
                title="Peta lokasi"
                src="https://maps.google.com/maps?q=London%20Eye%2C%20London%2C%20United%20Kingdom&t=m&z=10&output=embed&iwloc=near"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
