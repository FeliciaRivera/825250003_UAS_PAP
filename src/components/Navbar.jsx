import React, { useState, useEffect } from 'react'

// Susunan menu sama persis dengan website Tripzap: empat dropdown dan satu link Contact.
// Setiap sub menu menyimpan nama halaman yang akan ditampilkan saat diklik.
const daftarMenu = [
  {
    judul: 'Home',
    sub: [
      { label: 'Home', halaman: 'home1' },
      { label: 'Home Two', halaman: 'home2' },
    ],
  },
  {
    judul: 'Yesht Rent',
    sub: [{ label: 'Our Yachts', halaman: 'yacht' }],
  },
  {
    judul: 'Destinations',
    sub: [
      { label: 'Popular Destinations', halaman: 'popular' },
      { label: 'Destinations Details', halaman: 'detail' },
    ],
  },
  {
    judul: 'Blog',
    sub: [{ label: 'Blog Grid', halaman: 'blog' }],
    // Halaman detail artikel ikut menandai menu Blog sebagai menu aktif
    terkait: ['artikel'],
  },
  { judul: 'Contact', halaman: 'contact' },
]

function Navbar({ halaman, gantiHalaman }) {
  // State untuk membuka dan menutup menu hamburger pada layar kecil
  const [menuBuka, setMenuBuka] = useState(false)

  // Judul dropdown yang sedang terbuka, string kosong berarti semua dropdown tertutup
  const [dropdownBuka, setDropdownBuka] = useState('')

  // Bernilai true setelah halaman digulir lebih dari 200px, header lalu tampil lebih rapat
  const [menempel, setMenempel] = useState(false)

  // Mendengarkan event scroll pada window dengan addEventListener
  useEffect(() => {
    function cekGulir() {
      setMenempel(window.scrollY > 200)
    }
    window.addEventListener('scroll', cekGulir)
    return () => window.removeEventListener('scroll', cekGulir)
  }, [])

  // Mengganti halaman yang tampil, menutup dropdown dan hamburger, lalu kembali ke atas
  function pilihHalaman(e, nama) {
    e.preventDefault()
    gantiHalaman(nama)
    setDropdownBuka('')
    setMenuBuka(false)
    window.scrollTo(0, 0)
  }

  // Klik pada judul dropdown membuka atau menutup dropdown tersebut.
  // Di layar besar dropdown sudah terbuka karena kursor, jadi klik tidak menutupnya.
  function klikDropdown(e, judul) {
    e.preventDefault()
    if (window.innerWidth >= 992 || dropdownBuka !== judul) {
      setDropdownBuka(judul)
    } else {
      setDropdownBuka('')
    }
  }

  // Pada layar besar dropdown terbuka saat kursor berada di atas menu, seperti website asli
  function arahkanKursor(judul) {
    if (window.innerWidth >= 992) {
      setDropdownBuka(judul)
    }
  }

  // Menu induk berwarna biru jika halaman yang sedang tampil berada di dalam menu tersebut
  function menuAktif(menu) {
    if (menu.terkait && menu.terkait.includes(halaman)) {
      return true
    }
    if (menu.sub) {
      return menu.sub.some((item) => item.halaman === halaman)
    }
    return menu.halaman === halaman
  }

  return (
    <header className={menempel ? 'tz-header menempel' : 'tz-header'}>
      {/* Logo di atas bar biru, hanya muncul pada layar kecil seperti tampilan mobile Tripzap */}
      <div className="logo-mobile d-lg-none text-center">
        <img src="/img/logo.png" alt="Tripzap" />
      </div>

      <nav className="navbar navbar-expand-lg tz-navbar">
        <div className="container">
          <a className="navbar-brand" href="#" onClick={(e) => pilihHalaman(e, 'home1')}>
            <img src="/img/logo.png" alt="Tripzap" className="d-none d-lg-inline" />
            <span className="d-lg-none">tripzap</span>
          </a>

          {/* Tombol hamburger, otomatis tampil di bawah ukuran lg karena class navbar-expand-lg */}
          <button
            className="navbar-toggler"
            type="button"
            aria-label="Buka menu"
            onClick={() => setMenuBuka(!menuBuka)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Class show ditambahkan saat menuBuka bernilai true */}
          <div className={menuBuka ? 'collapse navbar-collapse show' : 'collapse navbar-collapse'}>
            <ul className="navbar-nav ms-auto">
              {daftarMenu.map((menu) => {
                let kelasLink = 'nav-link'
                if (menuAktif(menu)) {
                  kelasLink = kelasLink + ' active'
                }

                // Menu tanpa sub menu (Contact) ditampilkan sebagai link biasa
                if (!menu.sub) {
                  return (
                    <li className="nav-item" key={menu.judul}>
                      <a className={kelasLink} href="#" onClick={(e) => pilihHalaman(e, menu.halaman)}>
                        {menu.judul}
                      </a>
                    </li>
                  )
                }

                // Menu dengan sub menu ditampilkan sebagai dropdown Bootstrap
                const terbuka = dropdownBuka === menu.judul
                return (
                  <li
                    className="nav-item dropdown"
                    key={menu.judul}
                    onMouseEnter={() => arahkanKursor(menu.judul)}
                    onMouseLeave={() => arahkanKursor('')}
                  >
                    <a
                      className={terbuka ? kelasLink + ' dropdown-toggle show' : kelasLink + ' dropdown-toggle'}
                      href="#"
                      onClick={(e) => klikDropdown(e, menu.judul)}
                    >
                      {menu.judul}
                    </a>
                    <ul className={terbuka ? 'dropdown-menu show' : 'dropdown-menu'}>
                      {menu.sub.map((item) => (
                        <li key={item.halaman}>
                          <a
                            className={halaman === item.halaman ? 'dropdown-item active' : 'dropdown-item'}
                            href="#"
                            onClick={(e) => pilihHalaman(e, item.halaman)}
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar