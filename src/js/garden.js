import { birthdayConfig } from '../data/content.js';
import { getInteractiveFlowerSvg } from './illustrations.js';

/**
 * Mengelola kanvas partikel kelopak bunga yang ringan serta taman bunga interaktif.
 */
export function initGarden() {
  const canvas = document.getElementById('garden-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let petalsEnabled = !prefersReducedMotion;
  let intensityMultiplier = 1;
  let rafId = null;
  let particles = [];

  const petalPalette = ['#D9B4AD', '#B77D7C', '#FFFEFA', '#E7CCC6'];

  const getTargetCount = () => {
    if (!petalsEnabled || prefersReducedMotion) return 0;
    const isMobile = window.innerWidth < 720;
    const base = isMobile ? 11 : 22;
    return Math.round(base * intensityMultiplier);
  };

  const createParticle = (startFromTop = false) => ({
    x: Math.random() * window.innerWidth,
    y: startFromTop ? -20 - Math.random() * 80 : Math.random() * window.innerHeight,
    size: 4 + Math.random() * 6,
    speedY: 0.45 + Math.random() * 0.75,
    speedX: -0.3 + Math.random() * 0.6,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.025,
    swayPhase: Math.random() * Math.PI * 2,
    opacity: 0.42 + Math.random() * 0.4,
    color: petalPalette[Math.floor(Math.random() * petalPalette.length)]
  });

  const resizeCanvas = () => {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const syncParticlePool = () => {
    const target = getTargetCount();
    while (particles.length < target) {
      particles.push(createParticle(false));
    }
    if (particles.length > target) {
      particles.length = target;
    }
  };

  const drawFrame = () => {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    if (!petalsEnabled || document.hidden || prefersReducedMotion) {
      rafId = null;
      return;
    }

    for (const p of particles) {
      p.swayPhase += 0.018;
      p.x += p.speedX + Math.sin(p.swayPhase) * 0.38;
      p.y += p.speedY;
      p.angle += p.spin;

      if (p.y > window.innerHeight + 24) {
        Object.assign(p, createParticle(true));
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = window.requestAnimationFrame(drawFrame);
  };

  const startLoop = () => {
    if (!canvas || !ctx || prefersReducedMotion || !petalsEnabled) return;
    syncParticlePool();
    if (rafId === null && !document.hidden) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  };

  const stopLoop = () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (ctx) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  };

  resizeCanvas();
  window.addEventListener('resize', () => {
    resizeCanvas();
    syncParticlePool();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (petalsEnabled) {
      startLoop();
    }
  });

  // Mulai kelopak lembut (lebih tenang sebelum tanggal 9)
  intensityMultiplier = 0.45;
  startLoop();

  const mountInteractiveGarden = ({ previewOnly = false } = {}) => {
    const titleEl = document.getElementById('garden-section-title');
    const subtitleEl = document.getElementById('garden-section-subtitle');
    const stageEl = document.getElementById('garden-flowers-stage');
    const bloomAllBtn = document.getElementById('bloom-all-btn');
    const breezeBtn = document.getElementById('petal-breeze-btn');

    const whisperNameEl = document.getElementById('whisper-flower-name');
    const whisperMeaningEl = document.getElementById('whisper-flower-meaning');
    const whisperTextEl = document.getElementById('whisper-flower-text');

    if (titleEl) {
      titleEl.textContent = previewOnly
        ? birthdayConfig.previewMode.gardenTeaserTitle
        : birthdayConfig.gardenMeta.sectionTitle;
    }
    if (subtitleEl) {
      subtitleEl.textContent = previewOnly
        ? birthdayConfig.previewMode.gardenTeaserSubtitle
        : birthdayConfig.gardenMeta.sectionSubtitle;
    }

    if (!stageEl) return;
    stageEl.innerHTML = '';

    const flowerButtons = [];

    const selectFlower = (flower, button) => {
      flowerButtons.forEach((btn) => btn.classList.remove('is-selected'));
      button.classList.add('is-selected');

      if (previewOnly) {
        if (whisperNameEl) whisperNameEl.textContent = `${flower.name} (Masih Kuncup)`;
        if (whisperMeaningEl) whisperMeaningEl.textContent = 'Menunggu 9 Desember 2026';
        if (whisperTextEl) whisperTextEl.textContent = birthdayConfig.previewMode.gardenBudMessage;
        return;
      }

      button.setAttribute('data-bloomed', 'true');
      if (whisperNameEl) whisperNameEl.textContent = flower.name;
      if (whisperMeaningEl) whisperMeaningEl.textContent = flower.meaning;
      if (whisperTextEl) whisperTextEl.textContent = flower.whisper;
    };

    birthdayConfig.gardenFlowers.forEach((flower, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'flower-spot';
      btn.setAttribute('data-bloomed', !previewOnly && index === 0 ? 'true' : 'false');
      btn.setAttribute(
        'aria-label',
        previewOnly ? `Lihat kuncup ${flower.name}` : `Mekarkan bunga ${flower.name}`
      );
      btn.innerHTML = `
        <span class="flower-svg-wrap">${getInteractiveFlowerSvg(index)}</span>
        <span class="flower-name-tag">${flower.name}</span>
      `;
      btn.addEventListener('click', () => selectFlower(flower, btn));
      stageEl.appendChild(btn);
      flowerButtons.push(btn);
    });

    if (birthdayConfig.gardenFlowers.length > 0 && flowerButtons[0]) {
      selectFlower(birthdayConfig.gardenFlowers[0], flowerButtons[0]);
    }

    if (bloomAllBtn) {
      if (previewOnly) {
        bloomAllBtn.disabled = true;
        bloomAllBtn.textContent = 'Mekar Penuh pada 9 Des 2026';
      } else {
        bloomAllBtn.disabled = false;
        bloomAllBtn.textContent = 'Mekarkan Semua Bunga';
        bloomAllBtn.onclick = () => {
          flowerButtons.forEach((btn, idx) => {
            window.setTimeout(() => {
              btn.setAttribute('data-bloomed', 'true');
            }, idx * 110);
          });
        };
      }
    }

    if (breezeBtn) {
      const syncBreezeLabel = () => {
        breezeBtn.setAttribute('aria-pressed', String(petalsEnabled));
        breezeBtn.textContent = petalsEnabled
          ? 'Kelopak Jatuh: Aktif'
          : 'Kelopak Jatuh: Hening';
      };

      if (prefersReducedMotion) {
        petalsEnabled = false;
        breezeBtn.textContent = 'Kelopak Jatuh: Mengikuti Preferensi Gerak';
        breezeBtn.disabled = true;
      } else {
        breezeBtn.disabled = false;
        syncBreezeLabel();
        breezeBtn.onclick = () => {
          petalsEnabled = !petalsEnabled;
          syncBreezeLabel();
          if (petalsEnabled) {
            startLoop();
          } else {
            stopLoop();
          }
        };
      }
    }
  };

  return {
    boostPetals() {
      intensityMultiplier = 1.2;
      if (!prefersReducedMotion && petalsEnabled) {
        startLoop();
      }
    },
    calmPetals() {
      intensityMultiplier = 0.35;
      syncParticlePool();
    },
    mountInteractiveGarden
  };
}
