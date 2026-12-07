# My Little Garden

Website kejutan ulang tahun bertema taman bunga yang hangat, lembut, dan personal dalam Bahasa Indonesia.

## 1. Deskripsi Website

**My Little Garden** adalah website statis romantis yang dirancang sebagai perjalanan kecil di dalam taman bunga. Sebelum tanggal ulang tahun (**9 Desember 2026 pukul 00.00 WIB**), pengunjung melihat halaman penyambutan dan hitung mundur yang tenang, serta tetap dapat masuk ke mode **Taman Penantian** yang lebih sederhana. Foto di Photobooth Kita tetap bisa dilihat, sementara surat utama, bunga interaktif penuh, dan lagu kejutan masih tersegel. Tepat saat waktu menyentuh nol, taman perlahan bermekaran dan membuka seluruh isi kejutan secara otomatis tanpa perlu memuat ulang halaman.

## 2. Teknologi yang Digunakan

- HTML5 semantik
- CSS3 modular (variabel warna, animasi halus, dan layout responsif mobile-first)
- JavaScript Vanilla (ES Modules)
- GSAP untuk transisi pembukaan dan animasi amplop surat
- HTML5 Canvas API untuk partikel kelopak bunga yang hemat daya
- Font lokal (`@fontsource/cormorant-garamond`, `@fontsource/plus-jakarta-sans`, `@fontsource/dancing-script`)
- Vite sebagai development server dan build tool statis (siap deploy ke Vercel)

## 3. Cara Menjalankan Website Secara Lokal

Pastikan Node.js sudah terpasang, lalu jalankan perintah berikut di folder proyek:

```bash
npm install
npm run dev
```

Setelah server berjalan, buka alamat lokal yang ditampilkan Vite di peramban (umumnya `http://127.0.0.1:5173`).

---

## Panduan Mengganti Konten Personal

Seluruh teks personal, daftar foto, dan pengaturan lagu terpusat di satu file:

`src/data/content.js`

### 4. Cara Mengganti Nama Penerima

Buka `src/data/content.js`, lalu ubah nilai `recipientName`:

```js
recipientName: "Adilah Defi Tilam Sari",
```

### 5. Cara Mengganti Nama Pengirim

Di file yang sama (`src/data/content.js`), ubah nilai `senderName`:

```js
senderName: "Nama Kamu",
```

### 6. Cara Mengganti Surat

Ubah daftar paragraf di dalam `letterParagraphs` pada `src/data/content.js`. Setiap elemen string mewakili satu paragraf pada kertas surat:

```js
letterParagraphs: [
  "Paragraf pertama suratmu...",
  "Paragraf kedua suratmu..."
],
```

Kamu juga dapat mengubah judul bagian, tanggal surat, atau kalimat penutup di properti `letterMeta`.

### 7. Cara Mengganti Ucapan

Pada `src/data/content.js`, sesuaikan:
- `mainTitle`: ucapan utama (misalnya `"Selamat Ulang Tahun"`).
- `welcomeMessage`: kalimat pembuka singkat.
- `birthdayMessage`: pesan utama di halaman pembukaan.
- `specialMessage` dan `specialSubnote`: pesan inti emosional.
- `closingMessage`: pesan penutup di bagian akhir taman.

### 8. Cara Mengganti Foto

1. Siapkan 25 foto dan optimalkan ukurannya. Format `.jpg`, `.jpeg`, `.png`, dan `.webp` didukung.
2. Letakkan foto ke dalam folder:
   `public/assets/images/memories/`
3. Beri nama file `foto-1` sampai `foto-25`, lalu tambahkan ekstensi sesuai format, misalnya `foto-1.jpg`, `foto-2.png`, dan `foto-3.jpg`.
4. Photobooth menampilkan 25 foto dan setiap foto bisa dibuka dalam tampilan besar. Slot yang belum memiliki file akan menampilkan ilustrasi placeholder.
5. Halaman pembukaan juga menampilkan satu foto pilihan secara acak. Pilihan ini tidak menyimpan data pengunjung.

### 9. Photobooth

Foto ditampilkan tanpa caption atau deskripsi. Teks alternatif singkat tetap tersedia agar foto bisa dikenali oleh teknologi bantu.

### 10. Cara Mengganti Musik

1. Siapkan file audio berformat `.mp3` yang bebas digunakan secara pribadi.
2. Simpan file tersebut di:
   `public/assets/music/lagu-ulang-tahun.mp3`
3. Buka `src/data/content.js` dan ubah `title` serta `artist` pada bagian `music`:

```js
music: {
  title: "Judul Lagu Pilihan",
  artist: "Nama Penyanyi",
  src: "/assets/music/lagu-ulang-tahun.mp3"
}
```

Catatan: Pemutar musik tidak akan memutar lagu secara otomatis saat halaman dibuka. Lagu hanya berputar ketika pengunjung menekan tombol putar. Jika file `.mp3` belum ditambahkan, pemutar musik akan menampilkan pemberitahuan dan menyediakan melodi kotak musik bawaan agar tetap bisa dicoba.

---

## Pengujian dan Deployment

### 11. Cara Menguji Halaman Kejutan Sebelum 9 Desember 2026

Buka `src/data/content.js` dan ubah `TEST_UNLOCK` menjadi `true`:

```js
export const testConfig = {
  TEST_UNLOCK: true
};
```

Simpan file tersebut, lalu periksa tampilan seluruh bagian kejutan di browser lokal.

### 12. Pastikan `TEST_UNLOCK` Nonaktif untuk Pengunjung

> **PERINGATAN PENTING SEBELUM DEPLOYMENT:**
> Nilai normal `TEST_UNLOCK` adalah `false`. Pastikan nilainya tetap `false` sebelum build atau deploy agar pengunjung melihat hitung mundur dan kejutan hanya terbuka pada tanggalnya:
>
> ```js
> export const testConfig = {
>   TEST_UNLOCK: false
> };
> ```
>
> Jika nilainya tetap `true`, halaman kejutan akan langsung terbuka bagi siapa saja sebelum 9 Desember 2026 pukul 00.00 WIB.

### 13. Cara Melakukan Build Produksi

Jalankan perintah berikut untuk memastikan tidak ada error kompilasi:

```bash
npm run build
```

Hasil build statis siap pakai akan tersimpan di folder `dist/`. Kamu dapat meninjau hasil build dengan:

```bash
npm run preview
```

### 14. Cara Deploy ke Vercel

1. Pastikan `TEST_UNLOCK` bernilai `false` di `src/data/content.js`.
2. Unggah repositori proyek ini ke GitHub, GitLab, atau Bitbucket (atau gunakan Vercel CLI).
3. Di dashboard Vercel, pilih **Add New Project** dan impor repositori proyek ini.
4. Vercel akan otomatis mendeteksi proyek **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Klik **Deploy**. Website statis akan langsung aktif tanpa memerlukan backend atau database.
