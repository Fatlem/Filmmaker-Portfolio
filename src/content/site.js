/**
 * IDENTITAS & KONTAK
 * ------------------
 * Semua teks dalam [kurung siku] adalah placeholder. Di halaman, placeholder
 * tampil redup dan tidak pernah dijadikan tautan. Ganti teksnya (tanpa kurung)
 * dan tampilannya otomatis berubah normal.
 */
export const site = {
  brand: 'Filmmaker Portfolio',
  name: '[Nama Filmmaker]',
  tagline: 'Every Frame Tells a Story.',
  description: 'Portfolio film pendek, dokumenter, sinematografi, dan penyuntingan.',

  // Showreel tanpa suara sebagai latar homepage, mis. '/media/showreel.mp4'.
  // Sarankan 10–20 detik, 1280x720, di bawah 5 MB. Kosong = latar dari still film.
  showreel: '',

  // Jam di header. Pakai nama zona IANA.
  timezone: 'Asia/Jakarta',
  timezoneLabel: 'WIB',

  contact: {
    email: '[email@domain.com]',
    location: '[Kota, Negara]',
    image: '/stills/punggung-1.webp',
    imageAlt: 'Seorang pria bermantel gelap berdiri membelakangi kamera di depan dinding ubin',
  },

  // url kosong = tampil sebagai placeholder, bukan tautan mati.
  socials: [
    { label: 'Instagram', handle: '[@instagram]', url: '' },
    // WhatsApp: url 'https://wa.me/62xxxxxxxxxxx' (tanpa 0 di depan)
    { label: 'WhatsApp', handle: '[+62 nomor WhatsApp]', url: '' },
    { label: 'Vimeo', handle: '[vimeo.com/nama]', url: '' },
    { label: 'YouTube', handle: '[youtube.com/@nama]', url: '' },
  ],

  // Keterangan kecil di footer. Ubah ke false setelah semua data asli masuk.
  showPlaceholderNotice: true,
  placeholderNotice: 'Still, judul, dan sinopsis di situs ini masih placeholder.',
};

export const nav = [
  { to: '/about', label: 'About' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/awards', label: 'Awards' },
  { to: '/contact', label: 'Contact' },
];
