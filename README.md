# FELICIA RIVERA (825250003)

Project UAS Pemrograman Antarmuka Pengguna

## Cara menjalankan

```
npm install
npm run dev
```

Buka http://localhost:5173 di browser.

## Struktur folder

```
825250003-FELICIARIVERA/
  index.html
  package.json
  vite.config.js
  public/img/             gambar dan logo
  src/
    main.jsx              import Bootstrap dan font dari node_modules (tanpa CDN) lalu render App
    App.jsx               state halaman aktif dan susunan komponen tiap halaman
    index.css             warna, animasi, hover, dan tampilan responsif (navbar, slider, isi halaman)
    css/
      footer.css          CSS eksternal: bagian di atas footer, footer, scroll-up, chat, modal
      halaman.css         CSS eksternal: banner judul, Our Yachts, Contact, dan detail blog
    data/
      dataHalaman.js      isi teks dan gambar Home One dan Home Two
      dataIkon.js         path SVG ikon
    utils/
      keAtas.js           fungsi bersama untuk tombol yang menggulir halaman ke atas
    components/
      Navbar.jsx          menu dropdown + hamburger, semua menu aktif seperti website asli
      Slider.jsx          carousel utama dengan animasi teks naik (Home One / Home Two)
      PageBanner.jsx      banner judul + breadcrumb untuk halaman dalam
      YachtList.jsx       isi halaman Yesht Rent > Our Yachts
      Contact.jsx         formulir pesan dan peta (halaman Contact)
      BlogDetail.jsx      halaman detail artikel blog dengan sidebar dan kalender
      Booking.jsx         kotak pencarian (Home One) / formulir booking (Home Two)
      About.jsx           bagian pengenalan
      FleetGrid.jsx       grid armada kapal dengan efek hover
      Services.jsx        What We Offer (Home One)
      Destinations.jsx    grid destinasi
      Video.jsx           tombol video (Home One)
      Stats.jsx           angka statistik (Home One)
      Features.jsx        fitur layanan / Why Choose Us
      Testimonials.jsx    review pelanggan
      Gallery.jsx         galeri (Home Two)
      Team.jsx            tim pemandu
      Pricing.jsx         paket harga (Home Two)
      Blog.jsx            berita / artikel
      CallToAction.jsx    ajakan menghubungi (Home One)
      Footer.jsx          footer 4 kolom + baris hak cipta 1 kolom
      ScrollUp.jsx        tombol scroll-up di kanan layar (tanpa scroll-down)
      ChatButton.jsx      tombol chat di kiri layar + modal Bootstrap formulir pesan
      CursorEffect.jsx    lingkaran ungu yang mengikuti kursor mouse
      Carousel.jsx        carousel geser untuk testimoni dan blog
      SectionTitle.jsx    judul bagian
      Ikon.jsx            komponen ikon SVG
```

## Halaman

| Menu | Halaman | Komponen |
| --- | --- | --- |
| Home > Home | Home One | Slider, Booking, About, FleetGrid, Services, Destinations, Video, Stats, Features, Testimonials, Team, Blog, CallToAction |
| Home > Home Two | Home Two | Slider, About, Booking, Destinations, Testimonials, Features, FleetGrid, Gallery, Team, Pricing, Blog |
| Yesht Rent > Our Yachts | Our Yachts | PageBanner, YachtList |
| Destinations > Popular Destinations | Popular Destinations | PageBanner, Destinations |
| Destinations > Destinations Details | Destinations Details | PageBanner, FleetGrid |
| Blog > Blog Grid | Our Blog | PageBanner, Blog (carousel), Blog (berita) |
| Contact | Contact | PageBanner, Contact |
| Kartu blog (News Feed / carousel) | Detail artikel | PageBanner, BlogDetail |