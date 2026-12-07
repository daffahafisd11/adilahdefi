/**
 * ============================================================================
 * PUSAT KUSTOMISASI KONTEN — MY LITTLE GARDEN
 * ============================================================================
 * Kamu cukup mengedit file ini untuk mengganti nama, tanggal, surat,
 * daftar foto kenangan, pesan khusus, gambar hero, dan pengaturan lagu.
 */

export const testConfig = {
  /**
   * MODE PENGUJIAN COUNTDOWN:
   * - false: Mode normal. Hitung mundur tampil sebelum 9 Desember 2026 dan
   *          versi "Taman Penantian" tetap bisa dibuka.
   * - true : Mode pengujian. Kejutan penuh langsung terbuka.
   *
   * PERINGATAN PENTING:
   * Pastikan nilai TEST_UNLOCK dikembalikan ke `false` sebelum melakukan deploy ke Vercel!
   */
  TEST_UNLOCK: false
};

const memoryPlaceholders = [
  "/assets/images/placeholders/kenangan-1.svg",
  "/assets/images/placeholders/kenangan-2.svg",
  "/assets/images/placeholders/kenangan-3.svg",
  "/assets/images/placeholders/kenangan-4.svg"
];

const memories = Array.from({ length: 25 }, (_, index) => ({
  image: `/assets/images/memories/foto-${index + 1}`,
  placeholder: memoryPlaceholders[index % memoryPlaceholders.length],
  alt: `Foto photobooth ${index + 1}`,
  aspect: ["portrait", "landscape", "square"][index % 3]
}));

export const birthdayConfig = {
  // Identitas konsep website (boleh dipertahankan)
  brandName: "My Little Garden",

  // Ganti dengan nama panggilan orang spesial dan namamu
  recipientName: "Adilah Defi Tilam Sari",
  senderName: "Daffa Hafisd Prabowo",

  // Waktu target pembukaan kejutan penuh: 9 Desember 2026 pukul 00.00 WIB (UTC+7)
  birthdayDate: "2026-12-09T00:00:00+07:00",
  birthdayDateLabel: "9 Desember 2026, pukul 00.00 WIB",

  // Foto pilihan pada Hero Section
  heroImage: "/assets/images/memories/foto-7.jpeg",
  heroImageAlt: "Foto pilihan dari Photobooth Kita",

  // Bagian A: Halaman Penyambutan (ditampilkan sebelum waktu ulang tahun)
  preUnlock: {
    eyebrow: "Menuju Hari Istimewa Defi",
    headline: "Sebuah taman kecil sedang dirawat untukmu",
    description:
      "Belum semua bunga mekar hari ini. Kamu tetap bisa berkunjung sebentar ke taman penantian, namun isi kejutan terbaiknya baru akan terbuka penuh saat waktunya tiba.",
    lockedHint:
      "Surat utama, galeri foto kenangan, bunga interaktif, dan lagu kejutan akan mekar penuh tepat pada 9 Desember 2026 pukul 00.00 WIB.",
    enterPreviewLabel: "Kunjungi Taman Penantian",
    heroImage: "/assets/images/memories/foto-7.jpeg",
    heroImageAlt: "Foto pilihan dari Photobooth Kita"
  },

  // Mode Taman Penantian (konten sederhana saat dibuka sebelum 9 Desember 2026)
  previewMode: {
    headerBadgePrefix: "Penantian:",
    backToCountdownLabel: "Hitung Mundur",
    eyebrow: "Pratinjau Sebelum Waktunya",
    title: "Taman Masih Menunggu",
    recipientLine: "Untukmu yang sedang menanti hari istimewa",
    description:
      "Halaman ini adalah taman penantian yang tenang. Foto-foto kenangan sudah bisa dilihat lebih awal, sementara surat dan kejutan lainnya menunggu tanggal 9 Desember.",
    ctaLabel: "Lihat Kuncup di Taman",
    letterTeaser:
      "Surat utamanya masih tersegel rapi di dalam amplop. Kembalilah tepat pada 9 Desember 2026 pukul 00.00 WIB, dan bukalah setiap lembarnya satu per satu.",
    gardenTeaserTitle: "Kuncup Bunga Belum Mekar",
    gardenTeaserSubtitle:
      "Kelopak bunga di taman ini masih menutup. Saat hitungan mundur berakhir, kamu bisa menyentuh setiap bunga untuk membaca pesannya.",
    gardenBudMessage:
      "Kuncup ini masih menunggu tanggal 9 Desember 2026 untuk bermekaran penuh dan membisikkan pesannya kepadamu.",
    specialTeaserQuote:
      "Hal-hal yang disiapkan dengan sabar biasanya paling layak untuk ditunggu sedikit lebih lama.",
    specialTeaserSubnote:
      "Taman penuh akan terbuka otomatis saat hitungan mundur mencapai nol.",
    closingTeaserMessage:
      "Terima kasih sudah mampir sebentar. Sampai jumpa saat seluruh taman ini mekar sepenuhnya.",
    musicLockedText: "Lagu kejutan baru akan diputar mulai 9 Desember 2026"
  },

  // Bagian B: Pembukaan Kejutan Penuh (muncul saat countdown nol atau setelah tanggal ulang tahun)
  mainTitle: "Selamat Ulang Tahun",
  welcomeMessage: "Ada sesuatu yang ingin kusampaikan kepadamu.",
  birthdayMessage:
    "Hari ini adalah hari istimewamu. Terima kasih sudah hadir, tumbuh dengan begitu hangat, dan membuat hari-hari biasa terasa layak untuk selalu diingat.",
  enterGardenLabel: "Masuk ke Taman Bunga",

  // Bagian C: Surat Personal
  letterMeta: {
    sectionTitle: "Sepucuk Surat dari Taman",
    sectionSubtitle: "Ketuk amplop di bawah ini untuk membuka dan membaca surat kecil yang kusimpan untukmu.",
    openButtonLabel: "Buka surat kecil ini",
    closeButtonLabel: "Lipat kembali surat",
    salutationPrefix: "Untuk",
    dateLabel: "9 Desember 2026",
    closingSalutation: "Dengan hangat dan penuh syukur,"
  },
  // Tulis isi surat personalmu di dalam array paragraf di bawah ini agar mudah dibaca.
  letterParagraphs: [
    "Selamat ulang tahun. Hari ini, izinkan aku mengajakmu berhenti sejenak dari riuhnya hari-hari yang biasa kita lalui, lalu duduk bersama di taman kecil yang kubuat khusus untukmu.",
    "Tidak ada yang terlalu megah di sini — hanya sebuah tempat sederhana untuk menyimpan rasa syukur dan terima kasihku. Terima kasih karena telah menjadi sosok yang sabar, hangat, dan selalu membawa ketenangan setiap kali kita berbagi cerita.",
    "Di usiamu yang baru ini, aku berharap segala hal baik selalu menemukan jalan menuju hidupmu. Semoga langkahmu dimudahkan, hatimu dijaga dari lelah yang berlebihan, dan senyummu tetap menjadi hal paling menenangkan untuk kulihat.",
    "Jika suatu hari kamu merasa hari berjalan terlalu cepat, ingatlah bahwa ada seseorang yang selalu mendoakanmu dalam diam, dan bersyukur bisa mengenalmu sejauh ini.",
    "Dari Daffa Hafisd P — semoga kamu selalu sehat, bahagia, dan dikelilingi hal-hal baik. Selamat ulang tahun, ya."
  ],

  // Bagian D: Photobooth Kita
  // Tambahkan foto-1 sampai foto-25 dengan ekstensi .jpg, .jpeg, .png, atau .webp.
  // Slot tanpa foto akan menampilkan placeholder artistik.
  galleryMeta: {
    sectionTitle: "Album Kita",
    sectionSubtitle: "Pilih salah satu foto kita untuk melihatnya lebih besar."
  },
  memories,

  // Bagian E: Taman Bunga Interaktif
  gardenMeta: {
    sectionTitle: "Taman Bunga Kecil untukmu",
    sectionSubtitle: "Sentuh setiap bunga di taman ini untuk membuatnya bermekaran dan membaca pesan kecil yang tersimpan di dalamnya."
  },
  gardenFlowers: [
    {
      id: "mawar",
      name: "Mawar Lembut",
      meaning: "Ketulusan yang tumbuh perlahan",
      whisper: "Untuk setiap perhatian kecilmu yang sering kali tidak kamu sadari, tapi selalu terasa berarti bagiku."
    },
    {
      id: "kamomil",
      name: "Kamomil Pagi",
      meaning: "Ketenangan di tengah hari yang sibuk",
      whisper: "Semoga kamu selalu menemukan ruang untuk beristirahat dan merasa cukup, apa pun yang sedang kamu hadapi."
    },
    {
      id: "lili",
      name: "Lili Lembah",
      meaning: "Harapan baru yang lembut",
      whisper: "Semoga tahun baru dalam hidupmu dipenuhi kabar baik, langkah ringan, dan tawa yang tulus."
    },
    {
      id: "lavender",
      name: "Lavender Senja",
      meaning: "Rasa nyaman yang menetap",
      whisper: "Di dekatmu, hal-hal sederhana selalu terasa seperti rumah yang hangat."
    },
    {
      id: "aster",
      name: "Aster Musim Semi",
      meaning: "Kesetiaan pada hal-hal baik",
      whisper: "Terima kasih sudah bertahan dan menjadi dirimu sendiri sampai hari ini."
    }
  ],

  // Bagian F: Pemutar Musik
  // Letakkan file MP3 lokal di: public/assets/music/lagu-ulang-tahun.mp3
  // Jika file belum tersedia, pemutar akan memberi tahu dan menyediakan melodi kotak musik bawaan.
  music: {
    title: "Lagu Spesial",
    artist: "Melodi Taman Kecil",
    src: "/assets/music/lagu-ulang-tahun.mp3"
  },

  // Bagian G: Pesan Khusus
  specialMessageMeta: {
    eyebrow: "Inti dari Taman Ini"
  },
  specialMessage:
    "Terima kasih sudah menjadi bagian paling tenang sekaligus paling berharga dalam cerita ini. Aku tidak pernah menyesal meluangkan waktu untuk merayakanmu.",
  specialSubnote:
    "Semoga semua doa baik yang kamu bisikkan dalam diam menemukan jalannya satu per satu.",

  // Bagian H: Penutup
  closingMessage:
    "Selamat merayakan bertambahnya usia. Semoga kebahagiaan, kesehatan, dan kedamaian selalu menyertaimu ke mana pun kamu melangkah.",
  closingSignaturePrefix: "Selalu dari taman kecil ini,"
};
