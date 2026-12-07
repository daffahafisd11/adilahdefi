import { birthdayConfig } from '../data/content.js';

const photoExtensions = ['jpg', 'jpeg', 'png', 'webp'];

const loadMemoryImage = (imageEl, item) => {
  let extensionIndex = 0;
  imageEl.onerror = () => {
    extensionIndex += 1;
    if (extensionIndex < photoExtensions.length) {
      imageEl.src = `${item.image}.${photoExtensions[extensionIndex]}`;
      return;
    }

    imageEl.onerror = null;
    if (item.placeholder) imageEl.src = item.placeholder;
  };
  imageEl.src = `${item.image}.${photoExtensions[extensionIndex]}`;
};

/**
 * Mengelola Photobooth Kita dan Lightbox yang aksesibel.
 * Foto tetap dapat dilihat pada mode pratinjau sebelum tanggal 9 Desember.
 */
export function initGallery({ previewOnly = false } = {}) {
  const titleEl = document.getElementById('gallery-section-title');
  const subtitleEl = document.getElementById('gallery-section-subtitle');
  const gridEl = document.getElementById('gallery-editorial-grid');
  const visitMemoryEl = document.getElementById('visit-memory');
  const visitMemoryTrigger = document.getElementById('visit-memory-trigger');
  const visitMemoryImg = document.getElementById('visit-memory-image');

  const lightboxEl = document.getElementById('gallery-lightbox');
  const lightboxFigure = document.querySelector('.lightbox-figure');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');

  if (!gridEl) return;
  gridEl.innerHTML = '';

  if (titleEl) titleEl.textContent = birthdayConfig.galleryMeta.sectionTitle;
  if (previewOnly) {
    if (subtitleEl) {
      subtitleEl.textContent =
        '25 foto kita bisa dilihat sekarang. Pilih foto untuk melihatnya lebih besar.';
    }
  } else if (subtitleEl) {
    subtitleEl.textContent = birthdayConfig.galleryMeta.sectionSubtitle;
  }

  const memories = birthdayConfig.memories || [];
  if (memories.length === 0) {
    if (visitMemoryEl) visitMemoryEl.hidden = true;
    gridEl.innerHTML =
      '<p class="section-lead">Belum ada foto photobooth yang ditambahkan di src/data/content.js.</p>';
    return;
  }

  let currentIndex = 0;
  let lastTriggerEl = null;

  const renderLightboxSlide = (index) => {
    currentIndex = (index + memories.length) % memories.length;
    const item = memories[currentIndex];
    if (lightboxImg) {
      lightboxImg.alt = item.alt;
      loadMemoryImage(lightboxImg, item);
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = `${currentIndex + 1} / ${memories.length}`;
    }
    if (lightboxFigure && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lightboxFigure.classList.remove('is-entering');
      void lightboxFigure.offsetWidth;
      lightboxFigure.classList.add('is-entering');
    }
  };

  const openLightbox = (index, triggerEl) => {
    if (!lightboxEl) return;
    lastTriggerEl = triggerEl || null;
    renderLightboxSlide(index);
    lightboxEl.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightboxEl || lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  };

  const visitMemoryIndex = Math.floor(Math.random() * memories.length);
  const visitMemory = memories[visitMemoryIndex];
  if (visitMemoryEl && visitMemoryTrigger && visitMemoryImg) {
    visitMemoryEl.hidden = false;
    visitMemoryTrigger.setAttribute(
      'aria-label',
      `Buka foto photobooth pilihan ke-${visitMemoryIndex + 1}`
    );
    visitMemoryImg.alt = visitMemory.alt;
    loadMemoryImage(visitMemoryImg, visitMemory);
    visitMemoryTrigger.onclick = () => openLightbox(visitMemoryIndex, visitMemoryTrigger);
  }

  memories.forEach((item, index) => {
    const figure = document.createElement('figure');
    figure.className = 'memory-figure reveal-target';
    figure.setAttribute('data-aspect', item.aspect || 'portrait');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'memory-trigger';
    trigger.setAttribute('aria-label', `Buka foto photobooth ke-${index + 1}`);

    const frame = document.createElement('div');
    frame.className = 'memory-frame';

    const img = document.createElement('img');
    img.alt = item.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    loadMemoryImage(img, item);

    frame.appendChild(img);
    trigger.appendChild(frame);
    trigger.addEventListener('click', () => openLightbox(index, trigger));

    figure.appendChild(trigger);
    gridEl.appendChild(figure);
  });

  if (!gridEl.dataset.lightboxBound) {
    gridEl.dataset.lightboxBound = 'true';
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => renderLightboxSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderLightboxSlide(currentIndex + 1));

    if (lightboxEl) {
      lightboxEl.addEventListener('click', (event) => {
        if (event.target === lightboxEl) {
          closeLightbox();
        }
      });
    }

    document.addEventListener('keydown', (event) => {
      if (!lightboxEl || lightboxEl.hidden) return;
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        renderLightboxSlide(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        renderLightboxSlide(currentIndex + 1);
      }
    });
  }
}
