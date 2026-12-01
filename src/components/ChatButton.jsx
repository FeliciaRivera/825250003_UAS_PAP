import React, { useState } from 'react'

// Tombol chat di sisi kiri layar. Saat diklik, modal Bootstrap "Silahkan berikan pesan disini!" terbuka.
// Modal dibuka dan ditutup oleh JavaScript Bootstrap (bootstrap.bundle) lewat atribut
// data-bs-toggle="modal", data-bs-target="#modalPesan", dan data-bs-dismiss="modal".
function ChatButton() {
  // Setiap isian formulir disimpan di state masing-masing
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [pesan, setPesan] = useState('')

  // Pesan yang tampil di dalam modal setelah tombol kirim diklik
  const [info, setInfo] = useState('')
  const [berhasil, setBerhasil] = useState(false)

  // Memeriksa isian lalu menampilkan pesan berhasil. Tidak ada backend, jadi pesan tidak dikirim ke server.
  function kirimPesan(e) {
    e.preventDefault()

    if (nama === '' || email === '' || pesan === '') {
      setBerhasil(false)
      setInfo('Nama, email, dan isi pesan wajib diisi.')
      return
    }

    setBerhasil(true)
    setInfo('Terima kasih ' + nama + ', pesan Anda sudah terkirim.')
    setNama('')
    setEmail('')
    setPesan('')
  }

  // Tombol Batal mengosongkan formulir dan pesan info, modal ditutup oleh data-bs-dismiss
  function batal() {
    setNama('')
    setEmail('')
    setPesan('')
    setInfo('')
  }

  return (
    <div>
      <button
        type="button"
        className="tombol-chat"
        aria-label="Buka chat"
        data-bs-toggle="modal"
        data-bs-target="#modalPesan"
        onClick={() => setInfo('')}
      >
        {/* Ikon gelembung chat */}
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-4 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 5v2h10V8H7zm0 4v2h7v-2H7z" />
        </svg>
      </button>

      {/* Struktur modal sesuai komponen Modal pada dokumentasi Bootstrap */}
      <div className="modal fade modal-pesan" id="modalPesan" tabIndex="-1" aria-labelledby="judulModalPesan" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <form onSubmit={kirimPesan}>
              <div className="modal-header">
                <h5 className="modal-title" id="judulModalPesan">
                  Silahkan berikan pesan disini!
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Tutup" onClick={batal}></button>
              </div>

              <div className="modal-body">
                {info !== '' && (
                  <div className={berhasil ? 'alert alert-success py-2' : 'alert alert-danger py-2'} role="alert">
                    {info}
                  </div>
                )}

                <div className="mb-3">
                  <label htmlFor="inputNama" className="form-label">
                    Nama
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="inputNama"
                    placeholder="Masukkan nama Anda"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="inputEmail" className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    id="inputEmail"
                    placeholder="nama@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="inputPesan" className="form-label">
                    Isi Pesan
                  </label>
                  <textarea
                    className="form-control"
                    id="inputPesan"
                    rows="4"
                    placeholder="Tuliskan pesan Anda di sini..."
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                  ></textarea>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" onClick={batal}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  kirim pesan
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatButton
