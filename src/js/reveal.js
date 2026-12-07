import gsap from 'gsap';
import { birthdayConfig } from '../data/content.js';
import { getKittyCharmSvg, getClosingIllustrationSvg } from './illustrations.js';

/**
 * Mengatur isi dan animasi seluruh pengalaman taman:
 * - Mode Taman Penantian (sebelum 9 Desember 2026): konten sederhana & tenang, kejutan masih tersegel.
 * - Mode Kejutan Penuh (mulai 9 Desember 2026 atau TEST_UNLOCK): gambar hero mekar penuh,
 *   koreografi animasi GSAP yang kaya, surat lengkap, galeri foto, bunga interaktif, dan musik.
 */
export function createRevealController({ garden, initGallery, initMusicPlayer }) {
  let hasUnlocked = false;
  let heroFloatTween = null;
  let listenersBound = false;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const populateContent = ({ previewOnly }) => {
    // Bagian B: Hero Pembukaan
    const openingEyebrow = document.getElementById('opening-eyebrow');
    const openingTitle = document.getElementById('opening-main-title');
    const openingRecipient = document.getElementById('opening-recipient');
    const openingMessage = document.getElementById('opening-message');
    const enterGardenBtn = document.getElementById('enter-garden-btn');
    const openingHeroImg = document.getElementById('opening-hero-img');
    const heroKittyFace = document.getElementById('hero-kitty-face');
    const heroKittyGreeting = document.getElementById('hero-kitty-greeting');

    if (heroKittyFace) heroKittyFace.innerHTML = getKittyCharmSvg();
    if (heroKittyGreeting) {
      heroKittyGreeting.textContent = `Hai, ${birthdayConfig.recipientName.split(' ')[0]}!`;
    }

    if (previewOnly) {
      if (openingEyebrow) openingEyebrow.textContent = birthdayConfig.previewMode.eyebrow;
      if (openingTitle) openingTitle.textContent = birthdayConfig.previewMode.title;
      if (openingRecipient) {
        openingRecipient.textContent = `Untuk ${birthdayConfig.recipientName}, yang sedang menanti hari istimewa`;
      }
      if (openingMessage) openingMessage.textContent = birthdayConfig.previewMode.description;
      if (enterGardenBtn) {
        enterGardenBtn.textContent = birthdayConfig.previewMode.ctaLabel;
        enterGardenBtn.setAttribute('href', '#bagian-taman');
      }
      if (openingHeroImg) {
        openingHeroImg.src = birthdayConfig.preUnlock.heroImage;
        openingHeroImg.alt = birthdayConfig.preUnlock.heroImageAlt;
      }
    } else {
      if (openingEyebrow) openingEyebrow.textContent = birthdayConfig.welcomeMessage;
      if (openingTitle) openingTitle.textContent = birthdayConfig.mainTitle;
      if (openingRecipient) openingRecipient.textContent = `Untuk ${birthdayConfig.recipientName}`;
      if (openingMessage) openingMessage.textContent = birthdayConfig.birthdayMessage;
      if (enterGardenBtn) {
        enterGardenBtn.textContent = birthdayConfig.enterGardenLabel;
        enterGardenBtn.setAttribute('href', '#bagian-surat');
      }
      if (openingHeroImg) {
        openingHeroImg.src = birthdayConfig.heroImage;
        openingHeroImg.alt = birthdayConfig.heroImageAlt;
      }
    }

    // Bagian C: Surat Personal
    const envelopeCard = document.getElementById('envelope-card');
    const closedFace = document.getElementById('envelope-closed-face');
    const letterPaper = document.getElementById('letter-paper');
    const letterSectionTitle = document.getElementById('letter-section-title');
    const letterSectionSubtitle = document.getElementById('letter-section-subtitle');
    const envelopeToLine = document.getElementById('envelope-to-line');
    const openLetterBtn = document.getElementById('open-letter-btn');
    const closeLetterBtn = document.getElementById('close-letter-btn');
    const letterDate = document.getElementById('letter-date');
    const letterSalutation = document.getElementById('letter-salutation');
    const letterBody = document.getElementById('letter-body');
    const letterClosingSal = document.getElementById('letter-closing-salutation');
    const letterSender = document.getElementById('letter-sender');
    const kittySealSlot = document.getElementById('letter-kitty-seal');

    // Reset state amplop setiap kali mode berpindah
    if (envelopeCard) envelopeCard.setAttribute('data-open', 'false');
    if (closedFace) closedFace.hidden = false;
    if (letterPaper) letterPaper.hidden = true;
    if (openLetterBtn) openLetterBtn.setAttribute('aria-expanded', 'false');

    if (kittySealSlot) kittySealSlot.innerHTML = getKittyCharmSvg();

    if (previewOnly) {
      if (letterSectionTitle) letterSectionTitle.textContent = 'Amplop Masih Tersegel';
      if (letterSectionSubtitle) {
        letterSectionSubtitle.textContent =
          'Surat lengkap baru akan dibuka tepat pada hari ulang tahunmu. Untuk saat ini hanya ada catatan pengantar.';
      }
      if (envelopeToLine) envelopeToLine.textContent = 'Tersegel hingga 9 Desember 2026';
      if (openLetterBtn) openLetterBtn.textContent = 'Lihat catatan pengantar';
      if (closeLetterBtn) closeLetterBtn.textContent = 'Tutup catatan';
      if (letterDate) letterDate.textContent = 'Taman Penantian';
      if (letterSalutation) letterSalutation.textContent = 'Belum waktunya dibuka,';
      if (letterClosingSal) letterClosingSal.textContent = 'Menunggu hari istimewamu,';
      if (letterSender) letterSender.textContent = birthdayConfig.brandName;
      if (letterBody) {
        letterBody.innerHTML = '';
        const p = document.createElement('p');
        p.textContent = birthdayConfig.previewMode.letterTeaser;
        letterBody.appendChild(p);
      }
    } else {
      if (letterSectionTitle) letterSectionTitle.textContent = birthdayConfig.letterMeta.sectionTitle;
      if (letterSectionSubtitle) letterSectionSubtitle.textContent = birthdayConfig.letterMeta.sectionSubtitle;
      if (envelopeToLine) {
        envelopeToLine.textContent = `${birthdayConfig.letterMeta.salutationPrefix} ${birthdayConfig.recipientName}`;
      }
      if (openLetterBtn) openLetterBtn.textContent = birthdayConfig.letterMeta.openButtonLabel;
      if (closeLetterBtn) closeLetterBtn.textContent = birthdayConfig.letterMeta.closeButtonLabel;
      if (letterDate) letterDate.textContent = birthdayConfig.letterMeta.dateLabel;
      if (letterSalutation) {
        letterSalutation.textContent = `${birthdayConfig.letterMeta.salutationPrefix} ${birthdayConfig.recipientName},`;
      }
      if (letterClosingSal) {
        letterClosingSal.textContent = birthdayConfig.letterMeta.closingSalutation;
      }
      if (letterSender) letterSender.textContent = birthdayConfig.senderName;

      if (letterBody) {
        letterBody.innerHTML = '';
        birthdayConfig.letterParagraphs.forEach((paragraphText) => {
          const p = document.createElement('p');
          p.textContent = paragraphText;
          letterBody.appendChild(p);
        });
      }
    }

    // Bagian G: Pesan Khusus
    const specialEyebrow = document.getElementById('special-eyebrow');
    const specialQuote = document.getElementById('special-quote');
    const specialSubnote = document.getElementById('special-subnote');

    if (previewOnly) {
      if (specialEyebrow) specialEyebrow.textContent = 'Catatan Penantian';
      if (specialQuote) specialQuote.textContent = birthdayConfig.previewMode.specialTeaserQuote;
      if (specialSubnote) specialSubnote.textContent = birthdayConfig.previewMode.specialTeaserSubnote;
    } else {
      if (specialEyebrow) specialEyebrow.textContent = birthdayConfig.specialMessageMeta.eyebrow;
      if (specialQuote) specialQuote.textContent = birthdayConfig.specialMessage;
      if (specialSubnote) specialSubnote.textContent = birthdayConfig.specialSubnote;
    }

    // Bagian H: Penutup
    const closingIllus = document.getElementById('closing-garden-illustration');
    const closingMessage = document.getElementById('closing-message');
    const closingSignature = document.getElementById('closing-signature');
    const closingKittyCharm = document.getElementById('closing-kitty-charm');

    if (closingIllus) closingIllus.innerHTML = getClosingIllustrationSvg();
    if (closingKittyCharm) closingKittyCharm.innerHTML = getKittyCharmSvg();

    if (previewOnly) {
      if (closingMessage) closingMessage.textContent = birthdayConfig.previewMode.closingTeaserMessage;
      if (closingSignature) closingSignature.textContent = 'Sampai bertemu pada 9 Desember 2026';
    } else {
      if (closingMessage) closingMessage.textContent = birthdayConfig.closingMessage;
      if (closingSignature) {
        closingSignature.textContent = `${birthdayConfig.closingSignaturePrefix} ${birthdayConfig.senderName}`;
      }
    }
  };

  const animateHeroSection = ({ rich = true } = {}) => {
    if (prefersReducedMotion) return;

    const heroStage = document.getElementById('hero-image-stage');
    const heroImg = document.getElementById('opening-hero-img');
    const kittyWalker = document.getElementById('hero-kitty-walker');

    if (heroFloatTween) {
      heroFloatTween.kill();
      heroFloatTween = null;
    }

    const tl = gsap.timeline();
    tl.fromTo(
      '.opening-copy > *',
      { opacity: 0, y: rich ? 26 : 14 },
      { opacity: 1, y: 0, duration: rich ? 0.85 : 0.6, stagger: rich ? 0.14 : 0.08, ease: 'power3.out' }
    );

    if (heroStage && heroImg) {
      tl.fromTo(
        heroStage,
        { opacity: 0, y: 20, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: rich ? 1.05 : 0.7, ease: 'power3.out' },
        '-=0.55'
      );

      if (rich) {
        tl.fromTo(
          heroImg,
          { scale: 1.07 },
          { scale: 1, duration: 1.3, ease: 'power2.out' },
          '<'
        );

        // Gerak napas melayang halus yang sinematik pada bingkai gambar hero
        heroFloatTween = gsap.to(heroStage, {
          y: -8,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }
    }

    if (kittyWalker) {
      kittyWalker.classList.remove('is-welcoming');
      void kittyWalker.offsetWidth;
      kittyWalker.classList.add('is-welcoming');
    }
  };

  const bindOnceInteractions = () => {
    if (listenersBound) return;
    listenersBound = true;

    // Interaksi buka/tutup surat
    const envelopeCard = document.getElementById('envelope-card');
    const closedFace = document.getElementById('envelope-closed-face');
    const letterPaper = document.getElementById('letter-paper');
    const openBtn = document.getElementById('open-letter-btn');
    const closeBtn = document.getElementById('close-letter-btn');

    if (envelopeCard && closedFace && letterPaper && openBtn && closeBtn) {
      openBtn.addEventListener('click', () => {
        envelopeCard.setAttribute('data-open', 'true');
        openBtn.setAttribute('aria-expanded', 'true');
        closedFace.hidden = true;
        letterPaper.hidden = false;

        const paragraphs = document.querySelectorAll('#letter-body p');
        if (!prefersReducedMotion) {
          gsap.fromTo(
            letterPaper,
            { opacity: 0, y: 24, scale: 0.98 },
            { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out' }
          );
          gsap.fromTo(
            paragraphs,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.55, stagger: 0.14, delay: 0.15, ease: 'power2.out' }
          );
        }
        closeBtn.focus();
      });

      closeBtn.addEventListener('click', () => {
        envelopeCard.setAttribute('data-open', 'false');
        openBtn.setAttribute('aria-expanded', 'false');
        letterPaper.hidden = true;
        closedFace.hidden = false;

        if (!prefersReducedMotion) {
          gsap.fromTo(
            closedFace,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
          );
        }
        openBtn.focus();
      });
    }

    // Parallax halus pada gambar hero saat kursor bergerak (desktop)
    const heroStage = document.getElementById('hero-image-stage');
    if (heroStage && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
      heroStage.addEventListener('mousemove', (event) => {
        if (!document.body.classList.contains('state-unlocked')) return;
        const rect = heroStage.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        gsap.to(heroStage, {
          rotationY: relX * 6,
          rotationX: -relY * 6,
          transformPerspective: 800,
          duration: 0.5,
          ease: 'power2.out'
        });
      });

      heroStage.addEventListener('mouseleave', () => {
        gsap.to(heroStage, {
          rotationY: 0,
          rotationX: 0,
          duration: 0.7,
          ease: 'power2.out'
        });
      });
    }

    // Navigasi mobile & tombol kembali ke hitung mundur pada mode pratinjau
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    const primaryNav = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.primary-nav a');

    if (toggleBtn && primaryNav) {
      toggleBtn.addEventListener('click', () => {
        const isOpen = primaryNav.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          primaryNav.classList.remove('is-open');
          toggleBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const backToCountdownBtn = document.getElementById('back-to-countdown-btn');
    if (backToCountdownBtn) {
      backToCountdownBtn.addEventListener('click', () => {
        if (hasUnlocked) return;
        const welcomeStage = document.getElementById('welcome-stage');
        const header = document.getElementById('site-header');
        const surpriseExperience = document.getElementById('surprise-experience');
        const musicDock = document.getElementById('music-dock');

        document.body.classList.remove('state-preview');
        document.body.classList.add('state-locked');

        if (header) {
          header.hidden = true;
          header.setAttribute('aria-hidden', 'true');
        }
        if (surpriseExperience) {
          surpriseExperience.hidden = true;
          surpriseExperience.setAttribute('aria-hidden', 'true');
        }
        if (musicDock) {
          musicDock.hidden = true;
          musicDock.setAttribute('aria-hidden', 'true');
        }
        if (welcomeStage) {
          welcomeStage.hidden = false;
          welcomeStage.removeAttribute('aria-hidden');
          welcomeStage.style.opacity = '1';
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    }

    // Highlight navigasi aktif sesuai bagian yang sedang dibaca
    const sections = document.querySelectorAll('#surprise-experience [id^="bagian-"]');
    if ('IntersectionObserver' in window && sections.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('is-active', matches);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );
      sections.forEach((section) => navObserver.observe(section));
    }
  };

  const observeRevealTargets = () => {
    const revealTargets = document.querySelectorAll('.reveal-target');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  };

  const mountMode = ({ previewOnly }) => {
    const header = document.getElementById('site-header');
    const previewStrip = document.getElementById('preview-status-strip');
    const surpriseExperience = document.getElementById('surprise-experience');
    const musicDock = document.getElementById('music-dock');

    populateContent({ previewOnly });
    initGallery({ previewOnly });
    garden.mountInteractiveGarden({ previewOnly });
    if (previewOnly) {
      garden.calmPetals();
    } else {
      garden.boostPetals();
    }
    initMusicPlayer({ locked: previewOnly });
    bindOnceInteractions();
    observeRevealTargets();

    document.body.classList.remove('state-locked');
    document.body.classList.toggle('state-preview', previewOnly);
    document.body.classList.toggle('state-unlocked', !previewOnly);

    if (previewStrip) previewStrip.hidden = !previewOnly;

    if (header) {
      header.hidden = false;
      header.removeAttribute('aria-hidden');
    }
    if (surpriseExperience) {
      surpriseExperience.hidden = false;
      surpriseExperience.removeAttribute('aria-hidden');
    }
    if (musicDock) {
      musicDock.hidden = false;
      musicDock.removeAttribute('aria-hidden');
    }
  };

  return {
    enterPreviewMode() {
      if (hasUnlocked) return;
      const welcomeStage = document.getElementById('welcome-stage');
      if (welcomeStage) {
        welcomeStage.hidden = true;
        welcomeStage.setAttribute('aria-hidden', 'true');
      }
      mountMode({ previewOnly: true });
      window.scrollTo({ top: 0, behavior: 'auto' });
      animateHeroSection({ rich: false });
    },

    unlockImmediately() {
      if (hasUnlocked) return;
      hasUnlocked = true;

      const welcomeStage = document.getElementById('welcome-stage');
      if (welcomeStage) {
        welcomeStage.hidden = true;
        welcomeStage.setAttribute('aria-hidden', 'true');
      }

      mountMode({ previewOnly: false });
      animateHeroSection({ rich: true });
    },

    unlockWithTransition() {
      if (hasUnlocked) return;
      hasUnlocked = true;

      const welcomeStage = document.getElementById('welcome-stage');
      const countdownGrid = document.getElementById('countdown-grid');
      const welcomeContent = document.querySelector('.welcome-content');

      // Jika sedang berada di halaman Taman Penantian, langsung transisi mekar ke mode penuh
      if (prefersReducedMotion || !welcomeStage || welcomeStage.hidden) {
        if (welcomeStage) {
          welcomeStage.hidden = true;
          welcomeStage.setAttribute('aria-hidden', 'true');
        }
        mountMode({ previewOnly: false });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        animateHeroSection({ rich: true });
        return;
      }

      welcomeStage.classList.add('is-blooming');
      garden.boostPetals();

      const tl = gsap.timeline({
        onComplete: () => {
          welcomeStage.hidden = true;
          welcomeStage.setAttribute('aria-hidden', 'true');
          mountMode({ previewOnly: false });
          window.scrollTo({ top: 0, behavior: 'auto' });
          animateHeroSection({ rich: true });
        }
      });

      if (countdownGrid) {
        tl.to(countdownGrid, { opacity: 0, y: -12, duration: 0.75, ease: 'power2.inOut' });
      }
      if (welcomeContent) {
        tl.to(welcomeContent, { opacity: 0, scale: 0.98, duration: 0.65, ease: 'power2.inOut' }, '+=0.15');
      }
      tl.to(welcomeStage, { opacity: 0, duration: 0.5, ease: 'power1.out' });
    }
  };
}
