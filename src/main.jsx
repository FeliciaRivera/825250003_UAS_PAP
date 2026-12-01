import React from 'react'
import ReactDOM from 'react-dom/client'

// Bootstrap diambil dari folder node_modules (hasil npm install bootstrap), bukan dari CDN
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Font yang dipakai website Tripzap (Work Sans, Playfair Display, Great Vibes),
// dipasang lewat npm (@fontsource) sehingga file font tersimpan lokal, tanpa link CDN Google Fonts
import '@fontsource/work-sans/400.css'
import '@fontsource/work-sans/500.css'
import '@fontsource/work-sans/600.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/great-vibes/400.css'

// CSS buatan sendiri (file eksternal) dipanggil setelah Bootstrap agar bisa menimpa gaya bawaannya.
// index.css untuk navbar, slider, dan isi Home, footer.css untuk footer, scroll-up, chat, dan modal,
// halaman.css untuk banner dan isi halaman dalam (Our Yachts, Contact).
import './index.css'
import './css/footer.css'
import './css/halaman.css'
import App from './App.jsx'

// Membuat root React pada elemen dengan id root lalu menampilkan komponen App
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
