export interface ImageAssetMeta {
  id: string;
  baseName: string;
  alt: string;
  widths: number[];
  naturalWidth: number;
  naturalHeight: number;
  objectPosition?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  scope: string;
  ctaLabel: string;
  image: ImageAssetMeta;
}

export interface ConceptGalleryFrame {
  image: ImageAssetMeta;
  caption: string;
}

export interface ConceptItem {
  id: string;
  code: string;
  title: string;
  category: string;
  badge: string;
  meta: string;
  summary: string;
  ctaLabel: string;
  spatialDirection: string;
  materialPalette: string;
  demoNote: string;
  drawerCtaLabel: string;
  aspectClass: string;
  gallery: ConceptGalleryFrame[];
}

export interface MaterialStudy {
  id: string;
  code: string;
  title: string;
  description: string;
  aspectClass: string;
  offsetClass: string;
  image: ImageAssetMeta;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: 'VEYRA STUDIO',
  brandSubtitle: 'Arsitektur & Desain Interior · Indonesia',
  title: 'Veyra Studio — Studio Arsitektur & Desain Interior di Indonesia',
  description:
    'Merancang arsitektur residensial, interior rumah, dan ruang komersial bernuansa modern minimalis yang selaras dengan iklim tropis Indonesia. Konsultasi via WhatsApp.',
  emailPlaceholder: 'halo@veyrastudio.example',
  isDemoMode: true,
  copyright: '© 2026 Veyra Studio',
  demoDisclaimer:
    'Website Demonstrasi Portofolio — Veyra Studio adalah brand fiktif. Seluruh konsep proyek, visual, dan data kontak disajikan semata untuk tujuan demonstrasi desain.',
  whatsappTemplates: {
    general:
      'Halo Veyra Studio, saya tertarik menjadwalkan konsultasi awal untuk proyek desain saya. Boleh saya ceritakan lokasi dan jenis ruang yang sedang direncanakan?',
    service: (serviceName: string) =>
      `Halo Veyra Studio, saya ingin berkonsultasi mengenai layanan ${serviceName}. Rencana lokasi proyek berada di [Kota] dengan tahap saat ini [perencanaan awal / renovasi / bangunan baru].`,
    concept: (conceptName: string) =>
      `Halo Veyra Studio, saya melihat konsep demonstrasi ${conceptName} di website dan tertarik mendiskusikan arah desain serupa untuk proyek saya.`,
  },
} as const;

export const IMAGES = {
  heroRumahKala: {
    id: 'IMG-01',
    baseName: 'hero-rumah-kala',
    alt: 'Konsep demonstrasi eksterior rumah tropis modern berdinding travertine dan batu gelap pada waktu senja di tepi kolam refleksi',
    widths: [640, 1024, 1440, 1920],
    naturalWidth: 2688,
    naturalHeight: 1512,
    objectPosition: '68% 46%',
  },
  manifestoLightStudy: {
    id: 'IMG-02',
    baseName: 'manifesto-light-study',
    alt: 'Studi cahaya diagonal sore hari menyinari tangga travertine melayang dan pegangan perunggu tipis pada dinding batu kapur',
    widths: [640, 1024, 1440],
    naturalWidth: 1728,
    naturalHeight: 2304,
    objectPosition: '50% 50%',
  },
  serviceResidential: {
    id: 'IMG-03',
    baseName: 'service-residential',
    alt: 'Ruang keluarga tropis berplafon beton ekspos dengan bukaan geser lebar menghadap taman dalam hijau dan kolam',
    widths: [640, 1024, 1440],
    naturalWidth: 1790,
    naturalHeight: 2240,
    objectPosition: '50% 52%',
  },
  serviceHomeInterior: {
    id: 'IMG-04',
    baseName: 'service-home-interior',
    alt: 'Ruang makan residensial hangat dengan meja kayu gelap solid, tirai linen tipis, lampu gantung perunggu linear, dan dinding plester kapur',
    widths: [640, 1024, 1440],
    naturalWidth: 1790,
    naturalHeight: 2240,
    objectPosition: '50% 52%',
  },
  serviceCommercial: {
    id: 'IMG-05',
    baseName: 'service-commercial',
    alt: 'Bar kopi dan galeri objek komersial minimalis dengan meja monolith batu gelap, rak kayu kenari gelap, dan pencahayaan fokus hangat',
    widths: [640, 1024, 1440],
    naturalWidth: 1790,
    naturalHeight: 2240,
    objectPosition: '50% 54%',
  },
  serviceConsultation: {
    id: 'IMG-06',
    baseName: 'service-consultation',
    alt: 'Meja kerja studio arsitektur berisi sampel batu travertine, kayu jati, strip perunggu, kain linen gelap, penggaris skala, dan gambar denah',
    widths: [640, 1024, 1440],
    naturalWidth: 1790,
    naturalHeight: 2240,
    objectPosition: '50% 48%',
  },
  conceptApartemenSenja: {
    id: 'IMG-07',
    baseName: 'concept-apartemen-senja',
    alt: 'Konsep demonstrasi Apartemen Senja menampilkan sudut ruang duduk dengan partisi kayu vertikal, cahaya tersembunyi hangat, dan kursi bouclé menghadap langit senja',
    widths: [640, 1024, 1440],
    naturalWidth: 1790,
    naturalHeight: 2240,
    objectPosition: '50% 50%',
  },
  conceptKoboRuang: {
    id: 'IMG-08',
    baseName: 'concept-kobo-ruang',
    alt: 'Konsep demonstrasi Kōbō Ruang memperlihatkan koridor batu vulkanik gelap menuju ruang utama berplafon tinggi dengan meja monolith dan tempat duduk travertine bertingkat',
    widths: [640, 1024, 1440, 1920],
    naturalWidth: 2560,
    naturalHeight: 1600,
    objectPosition: '50% 50%',
  },
  conceptPaviliunBatu: {
    id: 'IMG-09',
    baseName: 'concept-paviliun-batu',
    alt: 'Konsep demonstrasi Paviliun Batu berupa bangunan rendah berkolom batu gelap dan kaca ramping yang memantulkan cahaya hangat di permukaan kolam senja',
    widths: [640, 1024, 1440, 1920],
    naturalWidth: 2496,
    naturalHeight: 1664,
    objectPosition: '50% 48%',
  },
  materialTravertine: {
    id: 'IMG-10A',
    baseName: 'material-travertine',
    alt: 'Foto makro tepi balok batu travertine berpori alami dengan permukaan honed dan pencahayaan samping',
    widths: [640, 1024, 1440],
    naturalWidth: 1790,
    naturalHeight: 2240,
    objectPosition: '50% 50%',
  },
  materialTeak: {
    id: 'IMG-10B',
    baseName: 'material-teak',
    alt: 'Foto makro papan kayu jati tropis matte dengan sambungan shadow-gap presisi dan urat kayu alami',
    widths: [640, 1024, 1440],
    naturalWidth: 1790,
    naturalHeight: 2240,
    objectPosition: '50% 50%',
  },
  materialBronze: {
    id: 'IMG-10C',
    baseName: 'material-bronze',
    alt: 'Foto makro pertemuan dinding plester kapur mineral arang dan aksen logam perunggu patina tua melalui celah bayangan tajam',
    widths: [640, 1024, 1440],
    naturalWidth: 1790,
    naturalHeight: 2240,
    objectPosition: '50% 50%',
  },
} satisfies Record<string, ImageAssetMeta>;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Filosofi', href: '#filosofi' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Konsep', href: '#konsep' },
  { label: 'Proses', href: '#proses' },
];

export const HERO_CONTENT = {
  eyebrow: 'ARSITEKTUR & DESAIN INTERIOR — INDONESIA',
  headlineLine1: 'Ruang yang tenang,',
  headlineLine2: 'dibangun untuk bertahan lama.',
  subheadline:
    'Kami merancang arsitektur residensial dan interior yang menyatukan ketepatan proporsi, kejujuran material, serta kepekaan terhadap iklim tropis.',
  primaryCta: 'Konsultasi via WhatsApp',
  secondaryCta: 'Jelajahi Konsep',
  visualCode: 'VS—01 · Rumah Kala',
  visualMeta: 'Konsep Demonstrasi',
  scrollCue: 'Gulir',
} as const;

export const MANIFESTO_CONTENT = {
  indexLabel: '01 / FILOSOFI',
  headline: 'Kemewahan sejati tidak pernah berteriak.',
  subStatement:
    'Ia hadir dalam jatuhnya cahaya pagi, ketenangan proporsi, dan ruang yang tetap relevan sepuluh tahun kemudian.',
  paragraphs: [
    'Di Veyra Studio, kami melihat arsitektur bukan sebagai pajangan visual sesaat, melainkan wadah bagi ritme hidup manusia. Setiap garis, bukaan, dan pertemuan material dirancang untuk memiliki alasan fungsional sekaligus daya tarik emosional yang hening.',
    'Berangkat dari karakter cahaya dan kelembapan tropis Indonesia, kami mereduksi elemen dekoratif yang tidak perlu agar ruang dapat bernapas, menua dengan indah, dan terasa utuh dari eksterior hingga detail terkecil.',
  ],
  imageCaption: 'Studi Cahaya & Batu Kapur — Referensi Atmosfer Material',
  image: IMAGES.manifestoLightStudy,
} as const;

export const SERVICES_HEADER = {
  indexLabel: '02 / DISIPLIN',
  headline: 'Empat bidang kerja, satu standar ketelitian.',
  intro:
    'Kami menangani proyek dari perumusan arah konsep hingga dokumentasi teknis yang siap dikomunikasikan kepada tim pelaksana.',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'arsitektur-residensial',
    code: '01',
    title: 'Desain Arsitektur Residensial',
    summary:
      'Perancangan hunian baru dan renovasi menyeluruh yang menghormati konteks lahan, arah matahari, serta sirkulasi udara alami.',
    scope:
      'Konsep massa bangunan, tata ruang, fasad, bukaan tropis, studi pencahayaan, dan gambar kerja arsitektural.',
    ctaLabel: 'Diskusikan Layanan Ini',
    image: IMAGES.serviceResidential,
  },
  {
    id: 'interior-rumah',
    code: '02',
    title: 'Interior Rumah',
    summary:
      'Penciptaan atmosfer hunian yang hangat, rapi, dan personal—mengatur tata letak, pencahayaan berlapis, furnitur custom, hingga komposisi tekstur.',
    scope:
      'Perancangan tata ruang interior, kurasi material dan warna, detail furnitur tetap (built-in), pencahayaan, dan arahan penataan akhir.',
    ctaLabel: 'Diskusikan Layanan Ini',
    image: IMAGES.serviceHomeInterior,
  },
  {
    id: 'interior-komersial',
    code: '03',
    title: 'Interior Komersial',
    summary:
      'Ruang usaha yang menerjemahkan karakter brand ke dalam pengalaman fisik—nyaman bagi pengunjung sekaligus efisien untuk operasional.',
    scope:
      'Alur pengalaman pengunjung (spatial journey), penataan zona layanan, akustik dan pencahayaan atmosfer, serta identitas material ruang.',
    ctaLabel: 'Diskusikan Layanan Ini',
    image: IMAGES.serviceCommercial,
  },
  {
    id: 'konsultasi-desain',
    code: '04',
    title: 'Konsultasi Desain',
    summary:
      'Pendampingan strategis satu-lawan-satu bagi Anda yang membutuhkan kejelasan arah estetika, evaluasi denah, atau validasi material sebelum melangkah ke tahap perancangan penuh.',
    scope:
      'Tinjauan denah dan potensi ruang, arahan gaya dan palet material, serta pemetaan prioritas kebutuhan proyek.',
    ctaLabel: 'Diskusikan Layanan Ini',
    image: IMAGES.serviceConsultation,
  },
];

export const CONCEPTS_HEADER = {
  indexLabel: '03 / STUDI KONSEP',
  headline: 'Eksplorasi ruang sebagai bahasa visual.',
  intro:
    'Seluruh karya di bawah ini merupakan konsep demonstrasi portofolio yang dirancang untuk menggambarkan arah estetika, olahan cahaya, dan sensitivitas material Veyra Studio—bukan riwayat proyek klien nyata.',
} as const;

export const CONCEPTS: ConceptItem[] = [
  {
    id: 'rumah-kala',
    code: 'VS—01',
    title: 'Rumah Kala',
    category: 'Arsitektur Residensial',
    badge: 'Konsep Demonstrasi',
    meta: 'VS—01 · Arsitektur Residensial · Konsep Demonstrasi',
    summary:
      'Hunian tropis berdinding travertine dan kayu jati dengan halaman tengah terbuka untuk menangkap bayangan dan angin silang.',
    ctaLabel: 'Lihat Studi Konsep',
    spatialDirection:
      'Massa bangunan terbelah dua oleh taman dalam yang menghadirkan cahaya lembut tanpa silau langsung.',
    materialPalette:
      'Batu travertine berpori halus, beton ekspos hangat, kayu jati matte, dan kusen perunggu gelap.',
    demoNote: 'Konsep demonstrasi visual untuk tipologi hunian lahan tropis.',
    drawerCtaLabel: 'Diskusikan Konsep Serupa',
    aspectClass: 'aspect-[16/10]',
    gallery: [
      {
        image: IMAGES.heroRumahKala,
        caption: 'Eksterior senja Rumah Kala & kolam refleksi',
      },
      {
        image: IMAGES.serviceResidential,
        caption: 'Studi bukaan halaman dalam & sirkulasi udara silang',
      },
    ],
  },
  {
    id: 'apartemen-senja',
    code: 'VS—02',
    title: 'Apartemen Senja',
    category: 'Interior Rumah',
    badge: 'Konsep Demonstrasi',
    meta: 'VS—02 · Interior Rumah · Konsep Demonstrasi',
    summary:
      'Hunian vertikal berkarakter tenang yang menyeimbangkan warna kapur hangat, garis kayu vertikal, dan pencahayaan rendah.',
    ctaLabel: 'Lihat Studi Konsep',
    spatialDirection:
      'Area makan dan ruang duduk menyatu tanpa sekat masif, mengandalkan perbedaan tekstur dan pencahayaan tersembunyi untuk membentuk zona keintiman.',
    materialPalette:
      'Plester limewash warna pasir, smoked oak, linen alami, dan baja hitam matte.',
    demoNote: 'Konsep demonstrasi visual untuk tipologi interior residensial.',
    drawerCtaLabel: 'Diskusikan Konsep Serupa',
    aspectClass: 'aspect-[4/5]',
    gallery: [
      {
        image: IMAGES.conceptApartemenSenja,
        caption: 'Sudut ruang duduk & pencahayaan cove senja',
      },
    ],
  },
  {
    id: 'kobo-ruang',
    code: 'VS—03',
    title: 'Kōbō Ruang',
    category: 'Interior Komersial',
    badge: 'Konsep Demonstrasi',
    meta: 'VS—03 · Interior Komersial · Konsep Demonstrasi',
    summary:
      'Konsep ruang kopi dan galeri objek berdesain hening dengan meja monolith batu gelap dan pencahayaan fokus museum.',
    ctaLabel: 'Lihat Studi Konsep',
    spatialDirection:
      'Sirkulasi dibuat melambat secara sengaja melalui koridor bertekstur batu sebelum terbuka ke ruang utama berlangit-langit tinggi.',
    materialPalette:
      'Granit basalt bakar, dinding plester arang, kayu kenari gelap, dan aksen kuningan tua.',
    demoNote: 'Konsep demonstrasi visual untuk tipologi ruang komersial urban.',
    drawerCtaLabel: 'Diskusikan Konsep Serupa',
    aspectClass: 'aspect-[16/10]',
    gallery: [
      {
        image: IMAGES.conceptKoboRuang,
        caption: 'Poros ruang utama batu vulkanik & skylight terarah',
      },
    ],
  },
  {
    id: 'paviliun-batu',
    code: 'VS—04',
    title: 'Paviliun Batu',
    category: 'Arsitektur & Interior',
    badge: 'Konsep Demonstrasi',
    meta: 'VS—04 · Arsitektur & Interior · Konsep Demonstrasi',
    summary:
      'Refleksi arsitektur peristirahatan berbidang datar rendah yang mengutamakan batas tipis antara ruang dalam dan lanskap.',
    ctaLabel: 'Lihat Studi Konsep',
    spatialDirection:
      'Pintu geser kaca berbingkai ramping membuka penuh ke teras batu di tepi kolam refleksi yang memantulkan garis langit sore.',
    materialPalette:
      'Batu andesit lokal, plafon bilah kayu ulin, kaca jernih low-iron, dan perabot kain tenun natural.',
    demoNote: 'Konsep demonstrasi visual untuk tipologi paviliun residensial.',
    drawerCtaLabel: 'Diskusikan Konsep Serupa',
    aspectClass: 'aspect-[3/2]',
    gallery: [
      {
        image: IMAGES.conceptPaviliunBatu,
        caption: 'Fasad horizontal rendah & refleksi kolam sore',
      },
    ],
  },
];

export const MATERIALS_HEADER = {
  indexLabel: '04 / MATERIALITAS',
  headline: 'Dirancang untuk disentuh, bukan sekadar difoto.',
  intro:
    'Kami memilih material yang selaras dengan iklim lembap dan karakter cahaya tropis—bukan lapisan artifisial yang cepat usang.',
} as const;

export const MATERIALS: MaterialStudy[] = [
  {
    id: 'batu-alam-travertine',
    code: '01',
    title: 'Batu Alam & Travertine',
    description:
      'Tekstur berpori dengan finishing honed menghadirkan kesejukan visual sekaligus meredam pantulan cahaya berlebih.',
    aspectClass: 'aspect-[16/10] md:aspect-[4/5]',
    offsetClass: 'lg:mt-0',
    image: IMAGES.materialTravertine,
  },
  {
    id: 'kayu-tropis-matte',
    code: '02',
    title: 'Kayu Tropis Matte',
    description:
      'Finishing doff menjaga urat asli kayu tetap terasa alami di tangan dan memberikan kehangatan pada ruang berbidang tegas.',
    aspectClass: 'aspect-[16/10] md:aspect-[3/4]',
    offsetClass: 'lg:mt-20',
    image: IMAGES.materialTeak,
  },
  {
    id: 'plester-kapur-perunggu',
    code: '03',
    title: 'Plester Kapur & Perunggu Patina',
    description:
      'Permukaan dinding mineral dan aksen logam teroksidasi memperlihatkan kedalaman bayangan serta menua secara bermartabat seiring waktu.',
    aspectClass: 'aspect-[16/10] md:aspect-[5/6]',
    offsetClass: 'lg:mt-8',
    image: IMAGES.materialBronze,
  },
];

export const PROCESS_HEADER = {
  indexLabel: '05 / PROSES',
  headline: 'Tahapan yang jernih dari percakapan pertama.',
  intro:
    'Struktur kerja disusun agar Anda selalu memahami posisi keputusan desain pada setiap fase.',
} as const;

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Konsultasi Awal & Pemetaan',
    description:
      'Memahami kebutuhan fungsi, lokasi, karakter ruang yang diinginkan, serta batas ruang lingkup layanan melalui sesi diskusi awal.',
  },
  {
    number: '02',
    title: 'Eksplorasi Konsep & Arah Ruang',
    description:
      'Menyusun tata ruang dasar, komposisi massa atau alur interior, serta arah atmosfer visual dan referensi material utama.',
  },
  {
    number: '03',
    title: 'Pengembangan Desain & Kurasi Material',
    description:
      'Mematangkan detail bentuk, proporsi furnitur tetap, pencahayaan, dan spesifikasi finishing hingga menjadi satu kesatuan utuh.',
  },
  {
    number: '04',
    title: 'Dokumentasi Teknis & Koordinasi',
    description:
      'Menyiapkan gambar teknis yang terstruktur dan mendampingi penjelasan desain agar interpretasi di lapangan tetap akurat.',
  },
];

export const FAQ_HEADER = {
  indexLabel: '06 / PERTANYAAN UMUM',
} as const;

export const FAQS: FaqItem[] = [
  {
    id: 'faq-wilayah',
    question: 'Apakah Veyra Studio hanya melayani kota tertentu?',
    answer:
      'Konsultasi awal dan pengembangan konsep dapat dilakukan secara daring untuk seluruh wilayah Indonesia. Kunjungan lapangan dan cakupan koordinasi langsung dibahas berdasarkan lokasi serta skala proyek.',
  },
  {
    id: 'faq-konsultasi-saja',
    question:
      'Apakah saya bisa menggunakan layanan konsultasi saja tanpa paket perancangan penuh?',
    answer:
      'Ya. Layanan Konsultasi Desain dirancang bagi pemilik rumah atau properti yang membutuhkan evaluasi denah, arah estetika, maupun validasi material sebelum mengambil keputusan tahap berikutnya.',
  },
  {
    id: 'faq-durasi',
    question: 'Berapa lama waktu perancangan satu proyek?',
    answer:
      'Durasi bergantung pada luas, kompleksitas teknis, serta kecepatan umpan balik. Jadwal kerja disusun secara transparan setelah ruang lingkup proyek dipetakan dalam diskusi awal.',
  },
  {
    id: 'faq-persiapan',
    question: 'Apa yang perlu saya siapkan sebelum menghubungi lewat WhatsApp?',
    answer:
      'Cukup sampaikan jenis proyek (hunian baru, renovasi, interior rumah, atau komersial), lokasi umum, dan bila sudah tersedia, perkiraan ukuran atau foto kondisi ruang saat ini.',
  },
];

export const CONVERSION_CONTENT = {
  indexLabel: '07 / MULAI PERCAKAPAN',
  headline: 'Mari membicarakan ruang yang ingin Anda wujudkan.',
  subcopy:
    'Setiap perancangan dimulai dari diskusi tenang mengenai fungsi, lokasi, dan karakter yang ingin Anda rasakan setiap hari—tanpa komitmen di tahap awal.',
  primaryCta: 'Mulai Konsultasi via WhatsApp',
  copyEmailCta: 'Salin Email Studio',
  copiedLabel: 'Tersalin ✓',
  privacyLabel: 'Kebijakan Privasi',
  footerLinks: {
    whatsapp: 'WhatsApp',
    instagram: 'Instagram',
  },
} as const;
