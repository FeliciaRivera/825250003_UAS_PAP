import React, { useState } from 'react'
import { keAtas } from '../utils/keAtas.js'
import Ikon from './Ikon.jsx'

// Dua paragraf isi artikel, sama untuk setiap artikel seperti pada website asli
const paragraf1 =
  'Often the subject of controversy among athletes and followers of a healthy lifestyle is disputes about the admissibility of drinking coffee before or after training.Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of “de Finibus Bonorum et Malorum” (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, “Lorem ipsum dolor sit amet..”, comes from a line in section 1.10.32.'
const paragraf2 =
  'The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from “de Finibus Bonorum et Malorum” by Cicero are also reproduced in their exact original form, accompanied by English versions from the 1914 translation by H. Rackham.'

const namaBulan = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const namaHari = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

// Menyusun tanggal bulan ini menjadi baris-baris berisi 7 hari (Senin sampai Minggu) dengan perulangan for
function susunKalender(hariIni) {
  const tahun = hariIni.getFullYear()
  const bulan = hariIni.getMonth()
  const jumlahHari = new Date(tahun, bulan + 1, 0).getDate()

  // getDay() menghasilkan 0 untuk Minggu, diubah agar Senin menjadi kolom pertama
  const kosongAwal = (new Date(tahun, bulan, 1).getDay() + 6) % 7

  const sel = []
  for (let i = 0; i < kosongAwal; i++) {
    sel.push('')
  }
  for (let tanggal = 1; tanggal <= jumlahHari; tanggal++) {
    sel.push(tanggal)
  }
  while (sel.length % 7 !== 0) {
    sel.push('')
  }

  const baris = []
  for (let i = 0; i < sel.length; i += 7) {
    baris.push(sel.slice(i, i + 7))
  }
  return baris
}

// Halaman detail artikel: isi artikel dan formulir komentar di kiri, sidebar di kanan
function BlogDetail({ artikel, daftarArtikel, bukaArtikel }) {
  // Tanggal hari ini diambil sekali saat halaman dibuka dan disimpan di state
  const [hariIni] = useState(() => new Date())
  const kalender = susunKalender(hariIni)

  return (
    <section className="bagian detail-blog">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="kartu-artikel muncul-scroll">
              <img src={artikel.gambar} alt={artikel.judul} className="kartu-artikel-gambar" />

              <div className="kartu-artikel-isi">
                <div className="kartu-artikel-meta">
                  <span className="ikon-meta">
                    <Ikon nama="calendar" />
                  </span>
                  <span className="pil-meta">August 24, 2024</span>
                  <span className="ikon-meta">
                    <Ikon nama="comment" />
                  </span>
                  <a href="#" className="pil-meta" onClick={keAtas}>
                    0 Comments
                  </a>
                </div>

                <h3>{artikel.judul}</h3>
                <p>{paragraf1}</p>
                <p>{paragraf2}</p>

                <div className="kartu-artikel-kategori">
                  <h4>Categories:</h4>
                  <a href="#" onClick={keAtas}>
                    Uncategorized
                  </a>
                </div>
              </div>
            </div>

            {/* Formulir komentar. Tidak ada backend, jadi tombol kirim hanya menggulir ke atas */}
            <div className="kotak-komentar muncul-scroll">
              <h3>Leave a Reply</h3>
              <p className="kotak-komentar-info">Your email address will not be published. Required fields are marked *</p>
              <form onSubmit={keAtas}>
                <label htmlFor="isiKomentar">Comment *</label>
                <textarea id="isiKomentar" rows="6" className="form-control"></textarea>

                <div className="row g-3 mt-1">
                  <div className="col-md-6">
                    <label htmlFor="namaKomentar">Name *</label>
                    <input id="namaKomentar" type="text" className="form-control" />
                  </div>
                  <div className="col-md-6">
                    <label htmlFor="emailKomentar">Email *</label>
                    <input id="emailKomentar" type="email" className="form-control" />
                  </div>
                  <div className="col-12">
                    <label htmlFor="websiteKomentar">Website</label>
                    <input id="websiteKomentar" type="text" className="form-control" />
                  </div>
                </div>

                <div className="form-check mt-3">
                  <input className="form-check-input" type="checkbox" id="simpanKomentar" />
                  <label className="form-check-label" htmlFor="simpanKomentar">
                    Save my name, email, and website in this browser for the next time I comment.
                  </label>
                </div>

                <button type="submit" className="tombol-komentar">
                  Post Comment
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar: pencarian, artikel terbaru, komentar terbaru, dan kalender bulan ini */}
          <div className="col-lg-4">
            <div className="widget-blog muncul-scroll">
              <label htmlFor="cariBlog">Search</label>
              <form className="widget-cari" onSubmit={keAtas}>
                <input id="cariBlog" type="text" className="form-control" />
                <button type="submit">Search</button>
              </form>
            </div>

            <div className="widget-blog muncul-scroll">
              <h2>Recent Posts</h2>
              <ul className="widget-daftar">
                {daftarArtikel.map((item) => (
                  <li key={item.id}>
                    <a
                      href="#"
                      className={item.id === artikel.id ? 'aktif' : ''}
                      onClick={(e) => {
                        e.preventDefault()
                        bukaArtikel(item.id)
                      }}
                    >
                      {item.judul}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="widget-blog muncul-scroll">
              <h2>Recent Comments</h2>
              <p className="mb-0">No comments to show.</p>
            </div>

            <div className="widget-blog muncul-scroll">
              <h2>Calendar</h2>
              <table className="kalender">
                <thead>
                  <tr>
                    {namaHari.map((hari, index) => (
                      <th key={index}>{hari}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {kalender.map((baris, i) => (
                    <tr key={i}>
                      {baris.map((tanggal, j) => (
                        <td key={j} className={tanggal === hariIni.getDate() ? 'hari-ini' : ''}>
                          {tanggal}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="kalender-judul">
                {namaBulan[hariIni.getMonth()]} {hariIni.getFullYear()}
              </p>
              <a href="#" className="kalender-sebelumnya" onClick={keAtas}>
                « Aug
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BlogDetail