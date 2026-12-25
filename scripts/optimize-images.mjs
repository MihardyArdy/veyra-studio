import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const INPUT_DIR = path.resolve('assets-original');
const OUTPUT_DIR = path.resolve('public/images');

// All files in assets-original/ are actually JPEG data with .png extensions.
// sharp detects image format from file magic bytes, never trusting the extension.
const ASSET_SPECS = [
  { file: 'hero-rumah-kala.png', base: 'hero-rumah-kala', widths: [640, 1024, 1440, 1920] },
  { file: 'manifesto-light-study.png', base: 'manifesto-light-study', widths: [640, 1024, 1440] },
  { file: 'service-residential.png', base: 'service-residential', widths: [640, 1024, 1440] },
  { file: 'service-home-interior.png', base: 'service-home-interior', widths: [640, 1024, 1440] },
  { file: 'service-commercial.png', base: 'service-commercial', widths: [640, 1024, 1440] },
  { file: 'service-consultation.png', base: 'service-consultation', widths: [640, 1024, 1440] },
  { file: 'concept-apartemen-senja.png', base: 'concept-apartemen-senja', widths: [640, 1024, 1440] },
  { file: 'concept-kobo-ruang.png', base: 'concept-kobo-ruang', widths: [640, 1024, 1440, 1920] },
  { file: 'concept-paviliun-batu.png', base: 'concept-paviliun-batu', widths: [640, 1024, 1440, 1920] },
  { file: 'material-travertine.png', base: 'material-travertine', widths: [640, 1024, 1440] },
  { file: 'material-teak.png', base: 'material-teak', widths: [640, 1024, 1440] },
  { file: 'material-bronze.png', base: 'material-bronze', widths: [640, 1024, 1440] },
];

async function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function run() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  console.log(`Optimizing ${ASSET_SPECS.length} assets from ${INPUT_DIR} -> ${OUTPUT_DIR}\n`);

  let totalOriginal = 0;
  let totalAvif = 0;
  let totalWebp = 0;

  for (const spec of ASSET_SPECS) {
    const inputPath = path.join(INPUT_DIR, spec.file);
    const rawBuffer = await fs.readFile(inputPath);
    totalOriginal += rawBuffer.byteLength;

    const meta = await sharp(rawBuffer).metadata();
    console.log(
      `• ${spec.file} (detected: ${meta.format}, ${meta.width}x${meta.height}, ${await formatBytes(rawBuffer.byteLength)})`
    );

    for (const width of spec.widths) {
      const targetWidth = Math.min(width, meta.width ?? width);
      const baseOut = path.join(OUTPUT_DIR, `${spec.base}-${width}w`);

      const avifPath = `${baseOut}.avif`;
      const avifInfo = await sharp(rawBuffer)
        .rotate()
        .resize({ width: targetWidth, withoutEnlargement: true })
        .avif({ quality: 68, effort: 5, chromaSubsampling: '4:4:4' })
        .toFile(avifPath);

      const webpPath = `${baseOut}.webp`;
      const webpInfo = await sharp(rawBuffer)
        .rotate()
        .resize({ width: targetWidth, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toFile(webpPath);

      totalAvif += avifInfo.size;
      totalWebp += webpInfo.size;

      console.log(
        `  └─ ${width}w: AVIF ${await formatBytes(avifInfo.size)} | WebP ${await formatBytes(webpInfo.size)}`
      );
    }
  }

  // Generate 1200x630 Open Graph preview from IMG-01 Hero
  const heroBuffer = await fs.readFile(path.join(INPUT_DIR, 'hero-rumah-kala.png'));
  const ogPath = path.join(OUTPUT_DIR, 'og-image.jpg');
  const ogInfo = await sharp(heroBuffer)
    .rotate()
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(ogPath);

  console.log(`\n• og-image.jpg (1200x630): ${await formatBytes(ogInfo.size)}`);
  console.log(
    `\nSummary:\n  Originals (untouched): ${(totalOriginal / 1024 / 1024).toFixed(2)} MB\n  All AVIF variants:     ${(totalAvif / 1024 / 1024).toFixed(2)} MB\n  All WebP variants:     ${(totalWebp / 1024 / 1024).toFixed(2)} MB`
  );
}

run().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
