/**
 * Kumpulan ilustrasi SVG botani orisinal dan aksen segel kucing berpita yang lembut.
 * Semua aset dibuat lokal agar ringan dan tidak bergantung pada layanan eksternal.
 */

export function getWelcomeGardenArtSvg() {
  return `
    <svg class="botanical-sway" width="290" height="360" viewBox="0 0 290 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M55 360C60 280 78 215 112 145" stroke="#465542" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M98 360C102 300 120 245 152 195" stroke="#78866B" stroke-width="2" stroke-linecap="round"/>
      <path d="M75 268C44 260 28 232 36 205C60 212 76 236 75 268Z" fill="#78866B" opacity="0.72"/>
      <path d="M88 228C118 222 142 198 140 172C112 174 92 198 88 228Z" fill="#78866B" opacity="0.58"/>
      <path d="M124 272C154 268 174 246 172 222C148 224 128 244 124 272Z" fill="#465542" opacity="0.32"/>
      <circle cx="114" cy="138" r="19" fill="#D9B4AD"/>
      <circle cx="114" cy="138" r="7" fill="#B77D7C"/>
      <circle cx="155" cy="190" r="14" fill="#FFFEFA" stroke="#D9B4AD" stroke-width="2"/>
      <circle cx="155" cy="190" r="5" fill="#8A7764"/>
    </svg>
    <svg class="botanical-sway-delayed" width="290" height="360" viewBox="0 0 290 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M235 360C226 275 208 205 170 138" stroke="#465542" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M190 360C186 298 168 245 138 204" stroke="#78866B" stroke-width="2" stroke-linecap="round"/>
      <path d="M214 262C246 254 262 226 254 200C230 206 214 230 214 262Z" fill="#78866B" opacity="0.72"/>
      <path d="M196 220C166 212 144 188 146 162C174 166 194 190 196 220Z" fill="#78866B" opacity="0.55"/>
      <circle cx="168" cy="130" r="22" fill="#D9B4AD" opacity="0.9"/>
      <circle cx="168" cy="130" r="9" fill="#B77D7C"/>
      <circle cx="136" cy="198" r="13" fill="#FFFEFA" stroke="#B77D7C" stroke-width="1.8"/>
      <circle cx="136" cy="198" r="4.5" fill="#8A7764"/>
    </svg>
  `;
}

export function getOpeningBloomSvg() {
  return `
    <svg viewBox="0 0 420 460" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <circle cx="210" cy="220" r="172" fill="#FFFEFA" stroke="#D9B4AD" stroke-width="1.5"/>
      <circle cx="210" cy="220" r="154" stroke="#8A7764" stroke-width="0.9" stroke-dasharray="5 6" opacity="0.65"/>

      <g class="botanical-sway">
        <path d="M210 382C210 305 210 232 210 156" stroke="#465542" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M210 320C164 314 140 282 148 250C178 256 202 282 210 320Z" fill="#78866B"/>
        <path d="M210 286C256 280 280 248 272 216C242 222 218 248 210 286Z" fill="#78866B" opacity="0.86"/>
        <path d="M210 250C176 238 158 210 166 184C190 192 206 218 210 250Z" fill="#465542" opacity="0.72"/>

        <!-- Kelopak bunga utama -->
        <path d="M210 92C228 92 242 114 242 138C242 162 227 178 210 178C193 178 178 162 178 138C178 114 192 92 210 92Z" fill="#D9B4AD"/>
        <path d="M162 128C184 118 206 134 212 156C218 178 200 194 176 188C154 182 142 162 148 144C151 135 156 131 162 128Z" fill="#B77D7C" opacity="0.82"/>
        <path d="M258 128C236 118 214 134 208 156C202 178 220 194 244 188C266 182 278 162 272 144C269 135 264 131 258 128Z" fill="#B77D7C" opacity="0.82"/>
        <circle cx="210" cy="152" r="14" fill="#FFFEFA" stroke="#8A7764" stroke-width="1.6"/>
        <circle cx="210" cy="152" r="5" fill="#B77D7C"/>
      </g>

      <!-- Tangkai pendamping -->
      <g class="botanical-sway-delayed">
        <path d="M164 365C148 310 138 258 132 210" stroke="#78866B" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="131" cy="204" r="13" fill="#FFFEFA" stroke="#D9B4AD" stroke-width="1.8"/>
        <circle cx="131" cy="204" r="4.5" fill="#B77D7C"/>

        <path d="M256 365C272 310 282 258 288 212" stroke="#78866B" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="289" cy="206" r="13" fill="#FFFEFA" stroke="#D9B4AD" stroke-width="1.8"/>
        <circle cx="289" cy="206" r="4.5" fill="#B77D7C"/>
      </g>
    </svg>
  `;
}

/**
 * Ilustrasi karakter kucing kecil berpita bergaya garis botani (aksen halus & dewasa).
 * Terinspirasi oleh nuansa lembut Hello Kitty tanpa menyalin karakter berhak cipta secara persis.
 */
export function getKittyCharmSvg() {
  return `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <path d="M16 26L14 12L25 19C27.2 18.4 29.5 18 32 18C34.5 18 36.8 18.4 39 19L50 12L48 26C50.5 29.2 52 33 52 37C52 46.5 43.2 52 32 52C20.8 52 12 46.5 12 37C12 33 13.5 29.2 16 26Z" fill="#FFFEFA" stroke="#465542" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Pita lembut di telinga kanan -->
      <path d="M40 16C42 13 47 13 48.5 16.5C49.5 18.8 46.5 21 43 20.5" fill="#D9B4AD" stroke="#8F5756" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M46 21C49.5 21 52 24 50 26.5C48 28.5 44.5 26.5 43.5 23.5" fill="#D9B4AD" stroke="#8F5756" stroke-width="1.4" stroke-linecap="round"/>
      <circle cx="43.5" cy="20.5" r="2.8" fill="#B77D7C" stroke="#8F5756" stroke-width="1.2"/>
      <!-- Mata & hidung minimalis -->
      <circle cx="24.5" cy="36" r="1.9" fill="#465542"/>
      <circle cx="39.5" cy="36" r="1.9" fill="#465542"/>
      <ellipse cx="32" cy="40" rx="2.3" ry="1.5" fill="#D9B4AD" stroke="#8A7764" stroke-width="1"/>
      <!-- Kumis halus -->
      <path d="M10 35H17M10 40H17M47 35H54M47 40H54" stroke="#8A7764" stroke-width="1.3" stroke-linecap="round"/>
    </svg>
  `;
}

export function getClosingIllustrationSvg() {
  return `
    <svg viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <path d="M22 86C58 64 122 64 158 86" stroke="#78866B" stroke-width="2" stroke-linecap="round"/>
      <path d="M90 96V34" stroke="#465542" stroke-width="2" stroke-linecap="round"/>
      <path d="M90 76C70 72 58 58 62 44C76 48 86 60 90 76Z" fill="#78866B" opacity="0.8"/>
      <path d="M90 72C110 68 122 54 118 40C104 44 94 56 90 72Z" fill="#78866B" opacity="0.65"/>
      <circle cx="90" cy="30" r="12" fill="#D9B4AD"/>
      <circle cx="90" cy="30" r="4.5" fill="#B77D7C"/>
      <circle cx="52" cy="64" r="6" fill="#FFFEFA" stroke="#D9B4AD" stroke-width="1.6"/>
      <circle cx="128" cy="64" r="6" fill="#FFFEFA" stroke="#D9B4AD" stroke-width="1.6"/>
    </svg>
  `;
}

/**
 * Menghasilkan SVG bunga individual untuk Taman Bunga Interaktif
 */
export function getInteractiveFlowerSvg(index) {
  const styles = [
    // 0: Mawar Lembut
    {
      petal: '#D9B4AD',
      inner: '#B77D7C',
      stem: '#465542',
      leaf: '#78866B',
      head: `
        <circle cx="50" cy="48" r="22" fill="#D9B4AD"/>
        <path d="M50 32C60 32 66 40 66 48C66 56 58 63 50 63C42 63 34 56 34 48C34 40 40 32 50 32Z" fill="#B77D7C" opacity="0.82"/>
        <circle cx="50" cy="48" r="7" fill="#FFFEFA" opacity="0.88"/>
      `
    },
    // 1: Kamomil Pagi
    {
      petal: '#FFFEFA',
      inner: '#D9B4AD',
      stem: '#56644B',
      leaf: '#78866B',
      head: `
        <g stroke="#D9B4AD" stroke-width="1.2">
          <ellipse cx="50" cy="27" rx="6" ry="12" fill="#FFFEFA"/>
          <ellipse cx="50" cy="69" rx="6" ry="12" fill="#FFFEFA"/>
          <ellipse cx="29" cy="48" rx="12" ry="6" fill="#FFFEFA"/>
          <ellipse cx="71" cy="48" rx="12" ry="6" fill="#FFFEFA"/>
          <ellipse cx="35" cy="33" rx="6" ry="11" transform="rotate(-45 35 33)" fill="#FFFEFA"/>
          <ellipse cx="65" cy="63" rx="6" ry="11" transform="rotate(-45 65 63)" fill="#FFFEFA"/>
          <ellipse cx="65" cy="33" rx="6" ry="11" transform="rotate(45 65 33)" fill="#FFFEFA"/>
          <ellipse cx="35" cy="63" rx="6" ry="11" transform="rotate(45 35 63)" fill="#FFFEFA"/>
        </g>
        <circle cx="50" cy="48" r="9.5" fill="#D9B4AD" stroke="#8A7764" stroke-width="1.2"/>
      `
    },
    // 2: Lili Lembah
    {
      petal: '#FFFEFA',
      inner: '#78866B',
      stem: '#465542',
      leaf: '#78866B',
      head: `
        <path d="M36 44C36 33 44 26 54 28C63 30 68 39 66 49C62 52 54 50 50 56C44 50 36 52 36 44Z" fill="#FFFEFA" stroke="#B77D7C" stroke-width="1.6"/>
        <circle cx="44" cy="54" r="7" fill="#FFFEFA" stroke="#D9B4AD" stroke-width="1.4"/>
        <circle cx="58" cy="57" r="6" fill="#FFFEFA" stroke="#D9B4AD" stroke-width="1.4"/>
      `
    },
    // 3: Lavender Senja
    {
      petal: '#B77D7C',
      inner: '#D9B4AD',
      stem: '#56644B',
      leaf: '#78866B',
      head: `
        <ellipse cx="50" cy="24" rx="6" ry="9" fill="#B77D7C"/>
        <ellipse cx="43" cy="35" rx="6" ry="8" fill="#D9B4AD"/>
        <ellipse cx="57" cy="35" rx="6" ry="8" fill="#D9B4AD"/>
        <ellipse cx="44" cy="48" rx="6.5" ry="8" fill="#B77D7C" opacity="0.88"/>
        <ellipse cx="56" cy="48" rx="6.5" ry="8" fill="#B77D7C" opacity="0.88"/>
        <ellipse cx="50" cy="59" rx="6" ry="7" fill="#D9B4AD"/>
      `
    },
    // 4: Aster Musim Semi
    {
      petal: '#D9B4AD',
      inner: '#8A7764',
      stem: '#465542',
      leaf: '#78866B',
      head: `
        <circle cx="50" cy="31" r="9" fill="#D9B4AD"/>
        <circle cx="65" cy="41" r="9" fill="#D9B4AD"/>
        <circle cx="60" cy="58" r="9" fill="#B77D7C" opacity="0.82"/>
        <circle cx="40" cy="58" r="9" fill="#B77D7C" opacity="0.82"/>
        <circle cx="35" cy="41" r="9" fill="#D9B4AD"/>
        <circle cx="50" cy="47" r="8" fill="#FFFEFA" stroke="#8A7764" stroke-width="1.4"/>
      `
    }
  ];

  const item = styles[index % styles.length];

  return `
    <svg viewBox="0 0 100 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M50 172C50 135 50 96 50 56" stroke="${item.stem}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M50 138C34 134 26 120 29 108C40 110 48 122 50 138Z" fill="${item.leaf}" opacity="0.88"/>
      <path d="M50 120C66 116 74 102 71 90C60 92 52 104 50 120Z" fill="${item.leaf}" opacity="0.72"/>
      <g class="flower-head">
        ${item.head}
      </g>
    </svg>
  `;
}

export function getMusicPlayIcon(isPlaying) {
  if (isPlaying) {
    return `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <rect x="3" y="2.5" width="3.5" height="11" rx="1"/>
        <rect x="9.5" y="2.5" width="3.5" height="11" rx="1"/>
      </svg>
    `;
  }
  return `
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M4 2.5L13.5 8L4 13.5V2.5Z"/>
    </svg>
  `;
}

export function getMusicVolumeIcon(isMuted) {
  if (isMuted) {
    return `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M11 5L6 9H2v6h4l5 4V5z"/>
        <path d="M22 9l-6 6M16 9l6 6"/>
      </svg>
    `;
  }
  return `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5z"/>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
    </svg>
  `;
}
