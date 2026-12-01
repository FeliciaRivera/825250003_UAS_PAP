// Fungsi bersama untuk tombol dan link yang pada website asli mengarah ke "#".
// Aksi bawaan link dicegah dengan preventDefault, lalu halaman digulir halus kembali ke paling atas.
export function keAtas(e) {
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}