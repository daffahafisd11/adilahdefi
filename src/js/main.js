import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/dancing-script/500.css';

import '../css/style.css';
import '../css/animations.css';
import '../css/responsive.css';

import gsap from 'gsap';
import { getWelcomeGardenArtSvg } from './illustrations.js';
import { initGarden } from './garden.js';
import { initCountdown } from './countdown.js';
import { createRevealController } from './reveal.js';
import { initGallery } from './gallery.js';
import { initMusicPlayer } from './music.js';

document.addEventListener('DOMContentLoaded', () => {
  const welcomeArt = document.getElementById('welcome-garden-art');
  if (welcomeArt) {
    welcomeArt.innerHTML = getWelcomeGardenArtSvg();
  }

  const openingBackgroundArt = document.getElementById('opening-background-art');
  if (openingBackgroundArt) {
    openingBackgroundArt.innerHTML = getWelcomeGardenArtSvg();
  }

  const garden = initGarden();
  const revealController = createRevealController({
    garden,
    initGallery,
    initMusicPlayer
  });

  // Cegah akses hash langsung ke bagian kejutan saat masih terkunci
  if (window.location.hash && document.body.classList.contains('state-locked')) {
    history.replaceState(null, '', window.location.pathname);
  }

  // Tombol agar pengunjung tetap dapat membuka Taman Penantian sebelum tanggal 9 Desember
  const enterPreviewBtn = document.getElementById('enter-preview-btn');
  if (enterPreviewBtn) {
    enterPreviewBtn.addEventListener('click', () => {
      revealController.enterPreviewMode();
    });
  }

  // Animasi masuk lembut pada gambar hero halaman penyambutan
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.from('.welcome-hero-visual .hero-image-stage', {
      opacity: 0,
      y: 18,
      scale: 0.96,
      duration: 0.9,
      ease: 'power2.out'
    });
  }

  initCountdown({
    onImmediateUnlock: () => revealController.unlockImmediately(),
    onCountdownReachedZero: () => revealController.unlockWithTransition()
  });
});
