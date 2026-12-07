import { birthdayConfig } from '../data/content.js';

/**
 * Mengelola Galeri Kenangan editorial dan Lightbox yang aksesibel.
 * Pada mode pratinjau sebelum tanggal 9 Desember, hanya menampilkan pratinjau terkunci.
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

  if (previewOnly) {
    if (visitMemoryEl) visitMemoryEl.hidden = true;
    if (titleEl) titleEl.textContent = birthdayConfig.previewMode.galleryTeaserTitle;
    if (subtitleEl) subtitleEl.textContent = birthdayConfig.previewMode.galleryTeaserSubtitle;

    const previewCards = [
      {
        label: 'Kenangan Tersimpan 1',
        note: 'Foto dan cerita momen ini baru akan muncul pada 9 Desember 2026.'
      },
      {
        label: 'Kenangan Tersimpan 2',
        note: 'Masih dirapikan di dalam album taman sampai waktunya tiba.'
      }
    ];

    previewCards.forEach((card) => {
      const box = document.createElement('div');
      box.className = 'preview-memory-locked reveal-target';
      box.innerHTML = `
        <span class="memory-date-note">${card.label}</span>
        <p class="memory-caption">${card.note}</p>
      `;
      gridEl.appendChild(box);
    });
    return;
  }

  if (titleEl) titleEl.textContent = birthdayConfig.galleryMeta.sectionTitle;
  if (subtitleEl) subtitleEl.textContent = birthdayConfig.galleryMeta.sectionSubtitle;

  const memories = birthdayConfig.memories || [];
  if (memories.length === 0) {
    if (visitMemoryEl) visitMemoryEl.hidden = true;
    gridEl.innerHTML =
      '<p class="section-lead">Belum ada foto kenangan yang ditambahkan di src/data/content.js.</p>';
    return;
  }

  let currentIndex = 0;
  let lastTriggerEl = null;

  const resolvedSources = memories.map((item) => item.image);

  const renderLightboxSlide = (index) => {
    currentIndex = (index + memories.length) % memories.length;
    const slideIndex = currentIndex;
    const item = memories[slideIndex];
    if (lightboxImg) {
      lightboxImg.src = resolvedSources[currentIndex];
      lightboxImg.alt = item.alt;
      delete lightboxImg.dataset.fallbackApplied;
      lightboxImg.onerror = () => {
        if (item.placeholder && lightboxImg.dataset.fallbackApplied !== 'true') {
          lightboxImg.dataset.fallbackApplied = 'true';
          lightboxImg.src = item.placeholder;
          resolvedSources[slideIndex] = item.placeholder;
        }
      };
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
      `Buka foto kenangan pilihan ke-${visitMemoryIndex + 1}`
    );
    delete visitMemoryImg.dataset.fallbackApplied;
    visitMemoryImg.onerror = () => {
      if (visitMemory.placeholder && visitMemoryImg.dataset.fallbackApplied !== 'true') {
        visitMemoryImg.dataset.fallbackApplied = 'true';
        visitMemoryImg.src = visitMemory.placeholder;
        resolvedSources[visitMemoryIndex] = visitMemory.placeholder;
      }
    };
    visitMemoryImg.src = visitMemory.image;
    visitMemoryTrigger.onclick = () => openLightbox(visitMemoryIndex, visitMemoryTrigger);
  }

  memories.forEach((item, index) => {
    const figure = document.createElement('figure');
    figure.className = 'memory-figure reveal-target';
    figure.setAttribute('data-aspect', item.aspect || 'portrait');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'memory-trigger';
    trigger.setAttribute('aria-label', `Buka foto ke-${index + 1}`);

    const frame = document.createElement('div');
    frame.className = 'memory-frame';

    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.alt;
    img.loading = 'lazy';
    img.decoding = 'async';

    img.addEventListener('error', () => {
      if (item.placeholder && img.dataset.fallbackApplied !== 'true') {
        img.dataset.fallbackApplied = 'true';
        img.src = item.placeholder;
        resolvedSources[index] = item.placeholder;
      }
    });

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
