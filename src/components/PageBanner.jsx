import React from 'react'

// Banner judul di bagian atas halaman dalam (breadcrumb), dipakai oleh semua halaman selain Home.
// Klik "Home" pada breadcrumb mengembalikan tampilan ke Home One.
function PageBanner({ judul, gantiHalaman }) {
  function keHome(e) {
    e.preventDefault()
    gantiHalaman('home1')
    window.scrollTo(0, 0)
  }

  return (
    <section className="banner-halaman">
      <div className="container text-center">
        <h1 className="anim-teks">{judul}</h1>
        <ul className="banner-breadcrumb anim-teks">
          <li>
            <a href="#" onClick={keHome}>
              Home
            </a>
          </li>
          <li>{judul}</li>
        </ul>
      </div>
    </section>
  )
}

export default PageBanner
