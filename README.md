# Lazuardi Fadillah

Website portfolio film: React + Vite, carousel 3D dengan three.js, smooth scroll dengan Lenis,
konten dari Sanity CMS.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di /dist
npm run preview  # cek hasil build
```

Perlu Node 22.21 atau lebih baru.

## Mengganti konten (CMS)

Semua isi situs diedit di **/studio** (mis. `https://domain-kamu/studio`), tanpa menyentuh kode.

| Menu | Isi |
| --- | --- |
| Film | Judul, halaman (Short Movie / Commercial), gambar utama, still, link film, kredit, behind the scenes. Geser untuk mengurutkan |
| Achievement | Penghargaan, festival, dan sertifikat. Kosong = section di homepage tidak tampil |
| Halaman About | Isi halaman Biograph. Foto, bio, pendidikan, pengalaman, skill, My Creative Approach |
| Pengaturan situs & kontak | Nama, email, media sosial, WhatsApp, showreel, alamat form |

- Perubahan baru tampil di situs setelah tombol **Publish** ditekan. Tunggu sekitar satu menit, lalu refresh.
- Kolom yang dikosongkan tidak ditampilkan di situs.
- Teks dalam `[kurung siku]` dianggap placeholder: tampil redup dan tidak menjadi tautan.
- Titik fokus gambar (ikon crop di Studio) menentukan bagian yang tetap terlihat di layar sempit.

### Memberi akses ke klien

Buka https://www.sanity.io/manage, pilih project Filmmaker Portfolio, lalu Members > Invite.

### Ganti domain

Setiap domain baru harus didaftarkan: sanity.io/manage > API > CORS origins > Add, isi
`https://domain-baru.com` dan centang Allow credentials. Tanpa ini situs tidak bisa memuat isinya.

### Project Sanity lain

Isi `VITE_SANITY_PROJECT_ID` dan `VITE_SANITY_DATASET`. Keduanya bukan rahasia. Jangan pernah
menaruh token Sanity di project ini. `VITE_CMS=off` memakai data contoh di `src/content/`.

## Halaman

`/short-movie` dan `/commercial` menampilkan kartu film: klik kartu membuka detail, tombol play memutar film di dalam kartu. Pembagiannya dari isian **Tampil di halaman**;
kalau kosong, kategori Commercial Video, Music Video, dan Videography masuk Commercial, sisanya Short Movie.
Alamat lama `/portfolio`, `/about`, dan `/awards` dialihkan otomatis.

## Form Contact

Isi alamat pengiriman (misalnya dari Formspree) di Studio > Pengaturan situs & kontak > Kontak. Selama kosong, form memberi tahu pengunjung bahwa pesan belum terkirim.

## Deploy

Netlify dan Vercel sudah siap (`public/_redirects` dan `vercel.json` menangani alamat halaman).
Build command `npm run build`, folder hasil `dist`.

## Struktur

```
src/
  cms/          pengambil data dari Sanity (config, query, load)
  content/      data contoh, dipakai bila VITE_CMS=off
  pages/        satu file per halaman
  components/   FilmCarousel, ContactForm, Gallery, VideoPlayer, Header, dan lainnya
  lib/          filmstrip.js (three.js), utils.js
  styles/       base.css, home.css, pages.css
studio/         halaman admin /studio dan skema kontennya
```
