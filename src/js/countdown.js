import { birthdayConfig, testConfig } from '../data/content.js';

/**
 * Mengatur logika hitung mundur menuju 9 Desember 2026 pukul 00.00 WIB,
 * memperbarui tampilan countdown utama maupun chip status pada mode Taman Penantian,
 * dan otomatis membuka kejutan penuh tepat saat waktu menyentuh nol.
 */
export function initCountdown({ onImmediateUnlock, onCountdownReachedZero }) {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const headerChipEl = document.getElementById('header-countdown-chip');

  const eyebrowEl = document.getElementById('preunlock-eyebrow');
  const headlineEl = document.getElementById('preunlock-headline');
  const descriptionEl = document.getElementById('preunlock-description');
  const senderCreditEl = document.getElementById('preunlock-sender-credit');
  const dateLabelEl = document.getElementById('target-date-label');
  const lockedHintEl = document.getElementById('preunlock-locked-hint');
  const enterPreviewBtn = document.getElementById('enter-preview-btn');
  const welcomeHeroImg = document.getElementById('welcome-hero-img');

  if (eyebrowEl) eyebrowEl.textContent = birthdayConfig.preUnlock.eyebrow;
  if (headlineEl) headlineEl.textContent = birthdayConfig.preUnlock.headline;
  if (descriptionEl) descriptionEl.textContent = birthdayConfig.preUnlock.description;
  if (senderCreditEl) {
    senderCreditEl.textContent = `Dibuat oleh ${birthdayConfig.senderName}`;
  }
  if (dateLabelEl) dateLabelEl.textContent = birthdayConfig.birthdayDateLabel;
  if (lockedHintEl) lockedHintEl.textContent = birthdayConfig.preUnlock.lockedHint;
  if (enterPreviewBtn) enterPreviewBtn.textContent = birthdayConfig.preUnlock.enterPreviewLabel;
  if (welcomeHeroImg) {
    welcomeHeroImg.src = birthdayConfig.preUnlock.heroImage;
    welcomeHeroImg.alt = birthdayConfig.preUnlock.heroImageAlt;
  }

  const targetTime = new Date(birthdayConfig.birthdayDate).getTime();

  const pad = (value) => String(Math.max(0, value)).padStart(2, '0');

  const renderDigits = (diffMs) => {
    const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = pad(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minutesEl) minutesEl.textContent = pad(minutes);
    if (secondsEl) secondsEl.textContent = pad(seconds);

    if (headerChipEl) {
      headerChipEl.textContent = `${birthdayConfig.previewMode.headerBadgePrefix} ${pad(days)}h ${pad(hours)}j ${pad(minutes)}m ${pad(seconds)}d`;
    }
  };

  // Mode pengujian melewati countdown, sedangkan pengunjung setelah tanggalnya tetap mendapat transisi mekar.
  const initialDiff = targetTime - Date.now();
  if (testConfig.TEST_UNLOCK) {
    renderDigits(0);
    onImmediateUnlock();
    return () => {};
  }

  if (initialDiff <= 0) {
    renderDigits(0);
    onCountdownReachedZero();
    return () => {};
  }

  // Sebelum waktu ulang tahun: tampilkan countdown dan pantau setiap 1 detik
  renderDigits(initialDiff);

  let unlocked = false;
  const intervalId = window.setInterval(() => {
    const remaining = targetTime - Date.now();
    if (remaining <= 0) {
      if (!unlocked) {
        unlocked = true;
        renderDigits(0);
        window.clearInterval(intervalId);
        onCountdownReachedZero();
      }
      return;
    }
    renderDigits(remaining);
  }, 1000);

  return () => window.clearInterval(intervalId);
}
