# Veyra Studio

Website konsep untuk studio arsitektur dan desain interior dengan pendekatan editorial, material alami, serta arsitektur tropis kontemporer.

**Proyek portofolio Alurnova** — Veyra Studio adalah konsep demonstrasi, bukan website klien atau studio arsitektur yang beroperasi. Visual arsitektur merupakan ilustrasi konsep berbantuan AI. Interaksi konsultasi WhatsApp bersifat simulasi.

## Teknologi

- Astro — static site generation
- Tailwind CSS — responsive styling
- TypeScript
- GSAP dan Lenis — animasi serta interaksi scroll
- Sharp — optimasi aset WebP dan AVIF

## Menjalankan proyek

```bash
npm ci
npm run dev
```

## Pemeriksaan dan build

```bash
npm run check
npm run build
npm run preview
```

Untuk menghasilkan ulang aset gambar dari file asli:

```bash
npm run optimize:images
```

## Kualitas dan fitur

- Layout responsif untuk desktop, tablet, dan ponsel
- Gambar responsif dalam format AVIF dan WebP
- Galeri studi konsep, akordeon layanan dan FAQ, serta dialog konsultasi
- Dukungan navigasi keyboard dan pengurangan animasi

### Audit Lighthouse lokal — 25 Desember 2026

| Kategori | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 94 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 63 | 63 |

Hasil audit lokal merupakan pengukuran laboratorium pada satu putaran pengujian, bukan jaminan performa pengunjung. Situs demo menggunakan `noindex, nofollow` selama pengembangan.

## Struktur

- `src/` — halaman, komponen, data, dan animasi.
- `public/` — aset siap disajikan.
- `assets-original/` — sumber visual asli untuk regenerasi aset.
- `scripts/` — pipeline optimasi gambar.
- `DESIGN-SPEC.md` — spesifikasi desain.
- `wrangler.jsonc` — konfigurasi Cloudflare Workers Static Assets.

## Deployment

Proyek menghasilkan situs statis pada direktori `dist/`. Konfigurasi untuk Cloudflare Workers telah disiapkan. Repository ini belum mengklaim deployment publik aktif.

Dikembangkan sebagai demonstrasi kemampuan desain dan pengembangan website oleh Alurnova.
