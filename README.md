# FINCODE Reguler — koding.fintegrita.com

Platform **baru** untuk **Kelas Koding Reguler Fintegrita Academy usia 7–9 tahun**
(12 pertemuan × 60 menit). Aplikasi ini terpisah dari `coder.fintegrita.com`
(FINCODE Coding Kids 5–6 tahun), yang **tidak diubah** dan tetap dipakai apa adanya.

Kurikulum pasangannya: `Kurikulum_Fintegrita_Kelas_Koding_Reguler_Usia_7-9_Tahun.docx`
(lihat Bagian 11 untuk spesifikasi platform ini).

## Yang sudah berjalan (MVP pilot)

- **12 misi** sesuai silabus kurikulum: urutan & event, rute bercabang/kondisi,
  harga & total, loop menabung, diskon & kembalian kasir, debugging, misi toko mini,
  target tabungan, rantai misi, proyek akhir, dan showcase.
- **Editor blok visual** buatan sendiri: Maju, Belok kiri/kanan, **Ulangi** (kontainer
  bersarang), dan **Jika rintangan di depan → belok kanan**. Program dijalankan
  langkah demi langkah dengan sorotan blok yang sedang berjalan.
- **Ekonomi simulasi per misi**: uang rupiah simulasi, harga barang, struk belanja,
  diskon bersyarat (misi 6), koin misi, dan celengan tabungan dengan target.
- **Profil & progres lokal** (nama siswa + peran Siswa/Guru/Orang Tua) tersimpan di
  browser perangkat. Ini mode demo lokal MVP — akun server untuk kelas adalah tahap
  produksi berikutnya (Bagian 11 kurikulum), bukan klaim yang sudah live.
- Halaman kurikulum 12 pertemuan dan bagian Guru/Orang Tua.

## Aset 3D — Polyfork

Seluruh visual 3D berasal dari [Polyfork](https://polyfork.dev) dan **dimuat langsung
dari CDN Polyfork** (hotlink resmi untuk pemakaian di platform publik; bukan salinan
file di server ini):

- Model 3D interaktif (hero): `https://polyfork.dev/cdn/schoolkid-da94c1.glb` — Schoolkid.
- Render PNG: `https://polyfork.dev/files/{id}/renders/hero.png` untuk Market Stall,
  Service Robot (kasir), Gold Coin/Stack, Pupil Backpack, Open Book, Toy Rocket,
  Plane Tree, Laptop, dan Corner Shop.

Model GLB free berlisensi **CC BY 4.0** — kredit per aset tertera di footer aplikasi
dan di `src/polyfork.js`. Animasi/rotasi penampil 3D memakai Three.js
(`three/addons`), dengan fallback render PNG bila model gagal dimuat.

## Menjalankan secara lokal

```bash
npm install
npm run dev     # pengembangan
npm run build   # produksi ke dist/
npm run preview # pratinjau build
```

Mesin misi (`src/missions.js`, fungsi `simulate`) adalah logika murni tanpa DOM dan
dapat diuji dari Node; ke-12 misi diverifikasi dapat diselesaikan dengan program
solusi yang sah.

## Deploy ke koding.fintegrita.com

1. Hubungkan repo ini ke **Cloudflare Pages** lewat integrasi git
   (build command: `npm run build`, output directory: `dist`).
2. Tambahkan custom domain `koding.fintegrita.com` pada project Pages tersebut
   (membuat record DNS CNAME/subdomain di zona `fintegrita.com`).
3. `public/_headers` sudah berisi CSP/HSTS yang mengizinkan aset dari
   `polyfork.dev` (`img-src`/`connect-src`) — jangan hapus izin itu atau model 3D
   Polyfork akan terblokir.

`coder.fintegrita.com` tidak disentuh oleh repo ini dengan cara apa pun.
