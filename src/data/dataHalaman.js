// Seluruh isi teks dan gambar Home One dan Home Two, disesuaikan dengan website demo Tripzap.
// Komponen menerima data lewat props sehingga isi halaman berganti mengikuti pilihan di menu Home.

const destinasi = [
  { nama: 'Switzerland', gambar: '/img/desti1-1.jpg' },
  { nama: 'Thailand', gambar: '/img/desti2.jpg' },
  { nama: 'Singapore', gambar: '/img/desti3.jpg' },
  { nama: 'United Kingdom', gambar: '/img/desti4-1.jpg' },
  { nama: 'Dubai Desert', gambar: '/img/desti5.jpg' },
  { nama: 'Bangladesh', gambar: '/img/desti6-2.jpg' },
  { nama: 'Middle East', gambar: '/img/desti7.jpg' },
]

const tim = [
  { nama: 'James Estrada', jabatan: 'Captain', foto: '/img/team-thumb1.jpg' },
  { nama: 'Albert Keys', jabatan: 'Second Captain', foto: '/img/team-thumb2.jpg' },
  { nama: 'Anthony Allen', jabatan: 'Skipper', foto: '/img/team-thumb3.jpg' },
  { nama: 'Micah Click', jabatan: 'Skipper', foto: '/img/team-thumb4.jpg' },
]

const teksFitur =
  'Vestibulum eu quam nec neque pellentesqe efficitur id eget nisl. Proin porta est convall lacus blandit pretium sed non enim. Maece lacinia non orci at aliquam.'

const dataHalaman = {
  home1: {
    slider: [
      { gambar: '/img/slider-bg2.jpg', judul: 'Our Premier Boats', teks: 'Enjoy the perfect service and luxury' },
      { gambar: '/img/slider-bg1.jpg', judul: 'Boats and Yacht Rentals', teks: 'Enjoy the perfect service and luxury' },
    ],
    about: {
      subjudul: 'About Us',
      judul: 'Welcome to Amanus, the best yachting platform',
      teks: "Dimply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since thewhen printer took this galleywhen an unknown printer took.",
      gambar: '/img/about-thumb.jpg',
      poin: [
        { judul: 'Exciting Places', teks: 'Lorem ipsum scelerisque molestie id molestie magna etiam sollicitudin tempus consectetur conubia, the nunc.' },
        { judul: 'Different Yachts', teks: 'Lorem ipsum scelerisque molestie id molestie magna etiam sollicitudin tempus consectetur conubia, the nunc.' },
      ],
      sambutan: {
        judul: 'Welcome!',
        teks: 'We charter professionally crewed, luxury yachts throughout the Caribbean from the British Virgin Islands (BVI) to the Grenadines!',
        tombol: 'View Special Offers',
      },
    },
    armada: [
      { nama: 'Aperahama Yacht', gambar: '/img/goods-thumb1.jpg' },
      { nama: 'Pershing 2023 Yacht', gambar: '/img/goods-thumb2.jpg' },
      { nama: 'Parahita Yacht', gambar: '/img/goods-thumb3.jpg' },
    ],
    layanan: [
      { nama: 'Yacht', ikon: 'computer' },
      { nama: 'Yacht Charters', ikon: 'snowflake-1' },
      { nama: 'Management', ikon: 'random' },
    ],
    destinasi: destinasi,
    statistik: [
      { angka: '914', label: 'Yachts to See' },
      { angka: '124', label: 'Charter Destination' },
      { angka: '75', label: 'Year in Business' },
      { angka: '85', label: 'Yachts Sold' },
    ],
    fitur: [
      { judul: 'Charter Guide', ikon: 'settings', teks: teksFitur },
      { judul: 'TV And Music', ikon: 'travel-agency', teks: teksFitur },
      { judul: 'Yacht Service', ikon: 'report', teks: teksFitur },
      { judul: 'Free Wifi', ikon: 'wifi', teks: teksFitur },
      { judul: 'Event Planing', ikon: 'advertising', teks: teksFitur },
      { judul: 'Unbiased global', ikon: 'internet', teks: teksFitur },
    ],
    testimoni: [
      { nama: 'Rakib Roni', foto: '/img/testi-thumb1.jpg' },
      { nama: 'Lisa J. Franco', foto: '/img/testi-thumb2.jpg' },
      { nama: 'Mydul Islam', foto: '/img/testi-thumb3.jpg' },
    ],
    tim: tim,
    blogUtama: { judul: 'Top Gorgeous Yachts In The History Of The Boat Sailing', label: 'Boat Trip', gambar: '/img/blog-thumb1-1.jpg' },
    blog: [
      { id: 'explorer', judul: 'Explorer yacht unveils exciting itinerary…', kategori: 'Uncategorized', gambar: '/img/Blog_2.jpg' },
      { id: 'enjoy', judul: 'Enjoy the view of the shore from a yacht…', kategori: 'Uncategorized', gambar: '/img/Blog_1.jpg' },
      { id: 'bahamas', judul: 'Bahamas announce new yacht charter tax…', kategori: 'Uncategorized', gambar: '/img/Blog_4.jpg' },
      { id: 'superyacht', judul: 'Superyacht set to join the charter fleet…', kategori: 'Uncategorized', gambar: '/img/Blog_3.jpg' },
    ],
  },

  home2: {
    slider: [
      {
        gambar: '/img/hero-bg1.jpg',
        judul: 'Boats and Yacht',
        judul2: 'Rental',
        teks: 'Yachting is one of life’s greatest pleasures! We help create unforgettable yacht charters from start to finish.',
      },
      {
        gambar: '/img/hero-bg2.jpg',
        judul: 'Boats and Yacht',
        judul2: 'Rental',
        teks: 'Yachting is one of life’s greatest pleasures! We help create unforgettable yacht charters from start to finish.',
      },
    ],
    about: {
      subjudul: 'Who We Are',
      judul: 'Welcome to Sailing! Best Water Sports Agency in Thailand.',
      teks: 'Yachts are places of entertainment, discovery and relaxation. Yacht rentals here adventure of a lifetime awaits you on control tomorrow with Floaty stablished in 1999 power choiceand when nothing prevents being able nkinG.',
      gambar: '/img/about-thumb2.jpg',
    },
    destinasi: destinasi,
    testimoni: [
      {
        nama: 'Maydul Islam',
        foto: '/img/testi02.jpg',
        teks: '“Thanks to Floaty\'s bookings attitudes durings charter week, we had amazing The Saronic Islands.Floaty makes uss Week a one-time I first rented a yacht Langong in 1999...”',
      },
      {
        nama: 'Mariya Soniya',
        foto: '/img/testi01.jpg',
        teks: '“Thanks to Floaty\'s bookings attitudes durings charter week, we had amazing The Saronic Islands.Floaty makes uss Week a one-time I first rented a yacht Langong in 1999...”',
      },
    ],
    alasan: [
      { judul: 'Skippered charter', ikon: '/img/icon-1.png' },
      { judul: 'Skippered charter', ikon: '/img/icon-2.png' },
      { judul: 'Super easy crud', ikon: '/img/icon-3.png' },
      { judul: "There's whole crud", ikon: '/img/icon-4-1.png' },
      { judul: 'Cabin cruiser', ikon: '/img/Icon-5.png' },
      { judul: 'Skippered Charter', ikon: '/img/Icon-6.png' },
      { judul: 'Boat Sailing', ikon: '/img/Icon-7.png' },
      { judul: '5Star Hotels', ikon: '/img/Icon-8.png' },
      { judul: 'Event Planning', ikon: '/img/Icon-9.png' },
    ],
    armada: [
      { nama: 'Boats De La Presquile', lokasi: 'CENTRAL CROATIA', harga: '7500', gambar: '/img/goods01.jpg', bintang: '/img/ster-icon.png' },
      { nama: 'Aquavita Boats', lokasi: 'New York USA', harga: '8500', gambar: '/img/goods02.jpg', bintang: '/img/ster-icon-1.png' },
      { nama: 'Axioma Boats', lokasi: 'CENTRAL CROATIA', harga: '7200', gambar: '/img/goods03.jpg', bintang: '/img/ster-icon.png' },
      { nama: 'Alphas Yacht', lokasi: 'New York USA', harga: '7600', gambar: '/img/goods04.jpg', bintang: '/img/ster-icon-1.png' },
      { nama: 'Turners Yacht', lokasi: 'CENTRAL CROATIA', harga: '6400', gambar: '/img/goods05.jpg', bintang: '/img/ster-icon.png' },
      { nama: 'Bali Seagull', lokasi: 'New York USA', harga: '7100', gambar: '/img/goods06.jpg', bintang: '/img/ster-icon-1.png' },
    ],
    galeri: ['/img/gallery-thumb1.jpg', '/img/gallery-thumb2.jpg', '/img/gallery-thumb3.jpg', '/img/gallery-thumb4.jpg', '/img/gallery-thumb5.jpg'],
    tim: tim,
    paket: [
      { nama: 'Basic Package', harga: '55', coret: 2 },
      { nama: 'Regular Package', harga: '60', coret: 1 },
      { nama: 'Deluxe Package', harga: '80', coret: 0 },
    ],
    blog: [
      { id: 'bahamas', judul: 'Bahamas announce new yacht charter tax…', gambar: '/img/Blog_4.jpg' },
      { id: 'superyacht', judul: 'Superyacht set to join the charter fleet…', gambar: '/img/Blog_3.jpg' },
      { id: 'explorer', judul: 'Explorer yacht unveils exciting itinerary…', gambar: '/img/Blog_2.jpg' },
      { id: 'enjoy', judul: 'Enjoy the view of the shore from a yacht…', gambar: '/img/Blog_1.jpg' },
      { id: 'deserts', judul: 'Deserts in Canada: Arizona’s Arid, Artistic Desert Oasis', gambar: '/img/blogs1.jpg' },
      { id: 'jungles', judul: 'Jungles In Australia: Vermont’s Rugged, Retro Ski Mountain', gambar: '/img/blogs3.jpg' },
      { id: 'gorgeous', judul: 'Top Gorgeous Yachts In The History Of The Boat Sailing', gambar: '/img/blogs2.jpg' },
    ],
  },

  // Halaman dalam. Judul dipakai pada banner, isi lain diambil ulang dari data Home One dan Home Two.
  // Nama file gambar Our Yachts mengikuti nama file asli pada website Tripzap.
  yacht: {
    judul: 'Our Yachts',
    kapal: [
      { nama: 'Manhattan Sky Tour', lokasi: 'CENTRAL CROATIA', harga: '7500', gambar: '/img/blogs-thumb3.png' },
      { nama: 'Rock, Mexico', lokasi: 'CENTRAL CROATIA', harga: '7500', gambar: '/img/blogs-thumb4.png' },
      { nama: 'Seine River Eveningo', lokasi: 'CENTRAL CROATIA', harga: '7500', gambar: '/img/tours-thumb1.png' },
      { nama: 'Manhattan Sky Tourr', lokasi: 'CENTRAL CROATIA', harga: '7500', gambar: '/img/blogs-thumb2.png' },
      { nama: 'Tour in New Yorko', lokasi: 'CENTRAL CROATIA', harga: '7500', gambar: '/img/blogs-thumb5-1.png' },
      { nama: 'Rome, Italy', lokasi: 'CENTRAL CROATIA', harga: '7500', gambar: '/img/blogs-thumb6.png' },
    ],
  },
  // Halaman detail artikel: id dipakai untuk memilih artikel. Lima artikel pertama tampil di daftar Recent Posts seperti website asli
  artikel: [
    { id: 'bahamas', judul: 'Bahamas announce new yacht charter tax…', gambar: '/img/Blog_4.jpg' },
    { id: 'superyacht', judul: 'Superyacht set to join the charter fleet…', gambar: '/img/Blog_3.jpg' },
    { id: 'explorer', judul: 'Explorer yacht unveils exciting itinerary…', gambar: '/img/Blog_2.jpg' },
    { id: 'enjoy', judul: 'Enjoy the view of the shore from a yacht…', gambar: '/img/Blog_1.jpg' },
    { id: 'deserts', judul: 'Deserts in Canada: Arizona’s Arid, Artistic Desert Oasis', gambar: '/img/blogs1.jpg' },
    { id: 'jungles', judul: 'Jungles In Australia: Vermont’s Rugged, Retro Ski Mountain', gambar: '/img/blogs3.jpg' },
    { id: 'gorgeous', judul: 'Top Gorgeous Yachts In The History Of The Boat Sailing', gambar: '/img/blogs2.jpg' },
  ],
  popular: { judul: 'Popular Destinations' },
  detail: { judul: 'Destinations Details' },
  blog: { judul: 'Our Blog' },
  contact: { judul: 'Contact' },
}

export default dataHalaman