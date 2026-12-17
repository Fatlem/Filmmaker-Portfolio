# Filmmaker Portfolio

Website portfolio film: React + Vite, film strip 3D dengan three.js, smooth scroll dengan Lenis.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di /dist
npm run preview  # cek hasil build
```

Perlu Node 20.19+ atau 22.12+.

## Mengganti konten

Semua konten ada di `src/content/`. Komponen tidak perlu disentuh.

| File | Isi |
| --- | --- |
| `site.js` | Nama, email, media sosial, lokasi, tagline, jam, keterangan footer |
| `projects.js` | Daftar film, kategori, kredit, video, still, behind the scenes |
| `about.js` | Bio, pendidikan, pengalaman, skill, software, My Creative Approach |
| `awards.js` | Penghargaan. Kosong secara default |

Teks dalam `[kurung siku]`, tahun `20XX`, dan durasi `00:00` adalah placeholder. Teks berkurung
tampil redup dan tidak pernah menjadi tautan; ganti isinya dan tampilannya kembali normal.
Judul film dan sinopsis juga placeholder. Setelah semua data asli masuk, ubah
`showPlaceholderNotice` di `site.js` menjadi `false`.

### Gambar sendiri

Taruh file di `public/media/`, lalu tulis path-nya di konten, misalnya `/media/poster.jpg`.
Ukuran yang disarankan: 16:9, lebar 1600–2000 px, di bawah 400 KB (WebP atau JPG).
Pakai `focusX` (0 sampai 1) bila subjeknya tidak di tengah.

Still bawaan di `public/stills/` adalah render 3D orisinal, bukan potongan film siapa pun, jadi
aman dipublikasikan. Figur manusianya memakai model dasar MakeHuman (CC0).

### Video

Isi `video` dengan tautan YouTube, Vimeo, atau file `/media/trailer.mp4`. Karya yang punya video
bisa diputar langsung dari halaman Portfolio: klik di tampilan Wall, atau "Play trailer" di Grid.

Showreel tanpa suara bisa dijadikan latar homepage lewat `showreel` di `site.js`.

## Form Contact

Form mengirim POST JSON ke alamat di `VITE_CONTACT_ENDPOINT`. Salin `.env.example` menjadi `.env`,
isi endpoint-nya (misalnya dari Formspree), lalu build ulang. Di Netlify atau Vercel, isi lewat
Environment Variables. Selama kosong, form memberi tahu pengunjung bahwa pesan belum terkirim.

## Deploy

Netlify dan Vercel sudah siap (`public/_redirects` dan `vercel.json` menangani alamat halaman).
Build command `npm run build`, folder hasil `dist`.

## Struktur

```
src/
  content/      data yang diedit
  pages/        satu file per halaman
  components/   FilmCarousel, ContactForm, Gallery, VideoPlayer, Header, dan lainnya
  lib/          filmstrip.js (three.js), utils.js
  styles/       base.css, home.css, pages.css
```
