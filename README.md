# 🌷 My Little Garden

<p align="center">
  <strong>A Little Garden, A Special Birthday, A Beautiful Memory.</strong>
  <br />
  Website kejutan ulang tahun yang hangat, romantis, dan personal.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
</p>

---

## 🌸 Tentang Proyek

**My Little Garden** adalah website kejutan ulang tahun statis bertema taman bunga yang dibuat sebagai bentuk perhatian dan ungkapan kasih sayang kepada seseorang yang spesial.

Website ini menghadirkan pengalaman romantis melalui perjalanan kecil di dalam taman bunga, mulai dari halaman penyambutan, hitung mundur, photobooth kenangan, surat personal, hingga bunga-bunga interaktif.

Website dirancang dengan konsep *birthday countdown experience*, sehingga seluruh kejutan akan terbuka secara otomatis ketika waktu yang telah ditentukan tiba.

### ✨ Konsep Utama

- 🌷 **Birthday Countdown** — Hitung mundur menuju hari ulang tahun.
- 🌱 **Waiting Garden** — Taman penantian yang dapat dikunjungi sebelum hari spesial.
- 📸 **Photobooth Kita** — Galeri berisi hingga 25 foto kenangan.
- 💌 **Personal Letter** — Surat khusus yang masih tersegel sebelum hari ulang tahun.
- 🌺 **Interactive Flowers** — Bunga interaktif dengan animasi yang lembut.
- 🎵 **Birthday Music** — Pemutar musik untuk menemani suasana taman.
- 💖 **Automatic Unlock** — Seluruh kejutan terbuka otomatis tanpa perlu memuat ulang halaman.

## 📅 Waktu Pembukaan Kejutan

| Informasi | Detail |
|---|---|
| Penerima | Adilah Defi Tilam Sari |
| Tanggal | 9 Desember 2026 |
| Waktu | 00.00 WIB |
| Konsep | Romantic Flower Garden |
| Bahasa | Bahasa Indonesia |
| Platform | Website Statis |

### 🔐 Sistem Hitung Mundur

Sebelum 9 Desember 2026 pukul 00.00 WIB:

- Pengunjung akan melihat halaman penyambutan dan hitung mundur.
- Taman Penantian tetap dapat diakses.
- Photobooth Kita tetap bisa dilihat.
- Surat utama, bunga interaktif penuh, dan lagu kejutan masih tersegel.

Ketika waktu mencapai nol:

- Taman mulai bermekaran.
- Animasi pembukaan kejutan berjalan secara bertahap.
- Surat utama terbuka.
- Bunga interaktif dan musik kejutan tersedia.
- Seluruh konten kejutan dapat dinikmati tanpa perlu melakukan refresh halaman.

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| HTML5 | Struktur dan elemen semantik website |
| CSS3 | Styling, animasi, dan responsive layout |
| JavaScript Vanilla | Logika dan interaksi website |
| JavaScript ES Modules | Modularisasi kode |
| GSAP | Transisi pembukaan dan animasi amplop |
| HTML5 Canvas API | Partikel kelopak bunga yang hemat daya |
| Vite | Development server dan production build |
| Fontsource | Pengelolaan font lokal |

### Typography

Website menggunakan tiga jenis font untuk menciptakan kesan romantis dan elegan:

- **Cormorant Garamond** — Tipografi elegan untuk judul.
- **Plus Jakarta Sans** — Tipografi modern untuk teks utama.
- **Dancing Script** — Sentuhan tulisan tangan untuk elemen dekoratif.

---

## 🚀 Instalasi dan Menjalankan Proyek

### Persyaratan

Pastikan perangkat sudah memiliki:

- Node.js
- npm
- Git (opsional)

### 1. Clone Repository

```bash
git clone https://github.com/username/my-little-garden.git
```

Masuk ke folder proyek:

```bash
cd my-little-garden
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Jalankan Development Server

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan oleh Vite, biasanya:

```text
http://127.0.0.1:5173
```

### 4. Build Production

```bash
npm run build
```

Hasil build akan tersimpan di folder `dist/`.

Untuk melihat hasil build secara lokal:

```bash
npm run preview
```

---

## ⚙️ Konfigurasi Konten Personal

Seluruh pengaturan teks personal, daftar foto, dan musik dipusatkan dalam satu file:

```text
src/data/content.js
```

Dengan demikian, konten website dapat diubah tanpa harus mengedit banyak file.

### 1. Mengganti Nama Penerima

Ubah properti `recipientName`:

```javascript
recipientName: "Adilah Defi Tilam Sari",
```

### 2. Mengganti Nama Pengirim

Ubah properti `senderName`:

```javascript
senderName: "Nama Kamu",
```

### 3. Mengganti Surat

Edit array `letterParagraphs`:

```javascript
letterParagraphs: [
  "Paragraf pertama suratmu...",
  "Paragraf kedua suratmu...",
  "Paragraf ketiga suratmu..."
],
```

Setiap elemen string akan ditampilkan sebagai satu paragraf pada surat.

Kamu juga dapat mengubah judul bagian, tanggal surat, dan kalimat penutup melalui properti `letterMeta`.

### 4. Mengganti Ucapan Ulang Tahun

Sesuaikan beberapa properti berikut:

| Properti | Fungsi |
|---|---|
| `mainTitle` | Judul utama |
| `welcomeMessage` | Pesan penyambutan |
| `birthdayMessage` | Ucapan ulang tahun |
| `specialMessage` | Pesan spesial |
| `specialSubnote` | Pesan tambahan |
| `closingMessage` | Pesan penutup |

### 5. Mengganti Foto Kenangan

Photobooth mendukung hingga **25 foto**.

Langkah-langkah:

1. Siapkan maksimal 25 foto.
2. Gunakan format JPG, JPEG, PNG, atau WEBP.
3. Optimalkan ukuran gambar agar website tetap ringan.
4. Masukkan foto ke folder:

```text
public/assets/images/memories/
```

5. Beri nama file sesuai nomor slot:

```text
foto-1.jpg
foto-2.png
foto-3.jpg
...
foto-25.webp
```

**Catatan:**
- Foto ditampilkan tanpa caption atau deskripsi.
- Setiap foto dapat dibuka dalam tampilan lebih besar.
- Slot foto yang belum diisi akan menampilkan ilustrasi placeholder.
- Satu foto pilihan juga akan ditampilkan secara acak pada halaman pembukaan.
- Pemilihan foto acak tidak menyimpan data pengunjung.

### 6. Mengganti Musik

Simpan file musik berformat MP3 di:

```text
public/assets/music/lagu-ulang-tahun.mp3
```

Kemudian ubah konfigurasi `music` di `src/data/content.js`:

```javascript
music: {
  title: "Judul Lagu Pilihan",
  artist: "Nama Penyanyi",
  src: "/assets/music/lagu-ulang-tahun.mp3"
}
```

**Catatan musik:**

- Musik tidak diputar otomatis ketika halaman dibuka.
- Pengunjung harus menekan tombol putar.
- Jika file MP3 belum tersedia, pemutar musik akan menampilkan pemberitahuan dan menyediakan melodi kotak musik bawaan agar tetap bisa dicoba.

---

## 🧪 Mode Pengujian

Kamu dapat membuka seluruh fitur kejutan sebelum tanggal ulang tahun menggunakan konfigurasi pengujian.

Buka:

```text
src/data/content.js
```

Ubah `TEST_UNLOCK` menjadi `true`:

```javascript
export const testConfig = {
  TEST_UNLOCK: true
};
```

Simpan perubahan dan buka kembali website melalui development server.

### ⚠️ Penting Sebelum Deployment

Sebelum website dipublikasikan, pastikan `TEST_UNLOCK` dikembalikan menjadi `false`.

```javascript
export const testConfig = {
  TEST_UNLOCK: false
};
```

| Nilai | Perilaku |
|---|---|
| `true` | Seluruh kejutan langsung terbuka untuk pengujian |
| `false` | Mengikuti jadwal hitung mundur ulang tahun |

> **Perhatian:** Jangan melakukan deployment dengan `TEST_UNLOCK: true`, karena seluruh kejutan akan langsung terbuka bagi pengunjung sebelum tanggal yang ditentukan.

---

## ☁️ Deployment ke Vercel

Website ini menggunakan Vite dan dapat di-deploy sebagai website statis tanpa backend maupun database.

### Langkah Deployment

1. Pastikan seluruh konfigurasi dan konten sudah benar.
2. Pastikan `TEST_UNLOCK` bernilai `false`.
3. Push repository ke GitHub, GitLab, atau Bitbucket.
4. Buka [Vercel](https://vercel.com/).
5. Pilih **Add New Project**.
6. Impor repository proyek My Little Garden.
7. Gunakan konfigurasi berikut:

| Pengaturan | Nilai |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

8. Klik **Deploy**.

Setelah proses deployment selesai, website akan tersedia melalui URL yang diberikan oleh Vercel.

---

## 📁 Struktur Folder

Gambaran direktori utama proyek:

```text
my-little-garden/
│
├── public/
│   └── assets/
│       ├── images/
│       │   └── memories/
│       │       ├── foto-1.jpg
│       │       ├── foto-2.jpg
│       │       └── ...
│       │
│       └── music/
│           └── lagu-ulang-tahun.mp3
│
├── src/
│   ├── data/
│   │   └── content.js
│   │
│   └── ...
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Catatan: Struktur di atas merupakan gambaran direktori utama, bukan daftar seluruh file proyek.*

---

## 💗 Filosofi Proyek

> "Some flowers take time to bloom, and some feelings are worth waiting for."

My Little Garden dibuat bukan sekadar sebagai website, melainkan sebagai sebuah hadiah digital yang menyimpan kenangan, perhatian, dan perasaan.

Setiap bunga, foto, surat, dan animasi memiliki cerita tersendiri.

Karena terkadang, hadiah paling sederhana adalah sesuatu yang dibuat dengan sepenuh hati.

---

<p align="center">
  Made with 💗 and a little bit of magic.
  <br />
  <strong>My Little Garden © 2026</strong>
</p>