# Veyra Studio

Website konsep untuk studio arsitektur dan desain interior dengan pendekatan editorial, material alami, serta arsitektur tropis kontemporer.

**Proyek portofolio Alurnova.** Veyra Studio adalah brand fiktif untuk demonstrasi desain dan pengembangan website. Visual arsitektur merupakan ilustrasi konsep berbantuan AI.

- Situs produksi [veyra-studio.alurnova.biz.id](https://veyra-studio.alurnova.biz.id/)
- Pengembang [Alurnova](https://alurnova.biz.id/)
- Kontak Alurnova melalui [WhatsApp](https://wa.me/62881022467339) atau [halo@alurnova.biz.id](mailto:halo@alurnova.biz.id)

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
- Galeri studi konsep, akordeon layanan dan FAQ, serta tautan WhatsApp dengan pesan sesuai konteks
- Dukungan navigasi keyboard dan pengurangan animasi

### Audit Lighthouse lokal — 25 Desember 2026

| Kategori | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 94 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 63 | 63 |

Audit ini dilakukan sebelum perubahan SEO, saat pengindeksan beranda masih dinonaktifkan.

## Struktur

- `src/` — halaman, komponen, data, dan animasi.
- `public/` — aset siap disajikan.
- `assets-original/` — sumber visual asli untuk regenerasi aset.
- `scripts/` — pipeline optimasi gambar.
- `DESIGN-SPEC.md` — spesifikasi desain.
- `wrangler.jsonc` — konfigurasi Cloudflare Workers Static Assets.

## Deployment

Proyek menghasilkan situs statis pada direktori `dist/`. Cloudflare Workers Static Assets menyajikan direktori tersebut dengan konfigurasi dari `wrangler.jsonc`.

Dikembangkan sebagai demonstrasi kemampuan desain dan pengembangan website oleh Alurnova.
