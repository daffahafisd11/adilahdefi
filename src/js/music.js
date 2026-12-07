import { birthdayConfig } from '../data/content.js';
import { getMusicPlayIcon, getMusicVolumeIcon } from './illustrations.js';

/**
 * Pemutar musik taman yang terintegrasi, tidak autoplay, persisten selama navigasi.
 * Pada mode pratinjau sebelum tanggal 9 Desember, pemutar berada dalam keadaan terkunci.
 */
export function initMusicPlayer({ locked = false } = {}) {
  const dock = document.getElementById('music-dock');
  const playBtn = document.getElementById('music-play-btn');
  const playIcon = document.getElementById('music-play-icon');
  const titleEl = document.getElementById('music-title');
  const artistEl = document.getElementById('music-artist');
  const visualizerEl = document.getElementById('music-visualizer');
  const seekEl = document.getElementById('music-seek');
  const currentTimeEl = document.getElementById('music-current-time');
  const durationEl = document.getElementById('music-duration');
  const muteBtn = document.getElementById('music-mute-btn');
  const volumeEl = document.getElementById('music-volume');
  const statusBanner = document.getElementById('music-status-banner');
  const statusText = document.getElementById('music-status-text');
  const dismissBtn = document.getElementById('music-dismiss-btn');

  if (!dock || !playBtn) return;

  const musicMeta = birthdayConfig.music || {};

  const syncPlayUI = (playing) => {
    playBtn.setAttribute('aria-pressed', String(playing));
    playBtn.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
    if (playIcon) playIcon.innerHTML = getMusicPlayIcon(playing);
    if (visualizerEl) visualizerEl.classList.toggle('is-playing', playing);
  };

  const syncMuteUI = (muted) => {
    if (!muteBtn) return;
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.innerHTML = getMusicVolumeIcon(muted);
  };

  syncPlayUI(false);
  syncMuteUI(false);

  if (locked) {
    if (titleEl) titleEl.textContent = 'Musik Kejutan (Terkunci)';
    if (artistEl) artistEl.textContent = birthdayConfig.previewMode.musicLockedText;
    if (durationEl) durationEl.textContent = '--:--';
    if (currentTimeEl) currentTimeEl.textContent = '--:--';
    playBtn.disabled = true;
    if (seekEl) seekEl.disabled = true;
    if (muteBtn) muteBtn.disabled = true;
    if (volumeEl) volumeEl.disabled = true;
    if (statusBanner) statusBanner.hidden = true;
    return;
  }

  playBtn.disabled = false;
  if (seekEl) seekEl.disabled = false;
  if (muteBtn) muteBtn.disabled = false;
  if (volumeEl) volumeEl.disabled = false;

  if (dock.dataset.playerInitialized === 'true') return;
  dock.dataset.playerInitialized = 'true';

  if (titleEl) titleEl.textContent = musicMeta.title || 'Lagu Spesial';
  if (artistEl) artistEl.textContent = musicMeta.artist || 'Musik Taman';

  const audio = new Audio();
  audio.preload = 'metadata';
  audio.volume = volumeEl ? Number(volumeEl.value) : 0.7;

  let isUsingFallback = false;
  let audioAvailable = Boolean(musicMeta.src);
  let fallbackPlaying = false;
  let fallbackTimer = null;
  let fallbackElapsed = 0;
  const fallbackDuration = 48;
  let audioCtx = null;
  let masterGain = null;
  let noteStep = 0;
  let noteInterval = null;

  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  };

  const handleMissingAudioFile = () => {
    audioAvailable = false;
    isUsingFallback = true;
    if (artistEl) {
      artistEl.textContent = 'File MP3 belum dipasang · Tekan putar untuk melodi bawaan';
    }
    if (durationEl) durationEl.textContent = formatTime(fallbackDuration);
  };

  const musicBoxScale = [523.25, 659.25, 783.99, 987.77, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46, 587.33, 523.25];

  const playChimeNote = (freq) => {
    if (!audioCtx || !masterGain) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.18, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

    osc.connect(env);
    env.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.9);
  };

  const stopFallbackMusic = () => {
    fallbackPlaying = false;
    if (noteInterval) {
      window.clearInterval(noteInterval);
      noteInterval = null;
    }
    if (fallbackTimer) {
      window.clearInterval(fallbackTimer);
      fallbackTimer = null;
    }
    syncPlayUI(false);
  };

  const startFallbackMusic = async () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      if (statusBanner) statusBanner.hidden = false;
      if (statusText) {
        statusText.textContent = 'Peramban ini tidak mendukung pemutaran melodi bawaan.';
      }
      return;
    }

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = audio.muted ? 0 : audio.volume;
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === 'suspended') {
      await audioCtx.resume();
    }

    isUsingFallback = true;
    fallbackPlaying = true;
    if (titleEl) titleEl.textContent = `${musicMeta.title || 'Lagu Spesial'} (Kotak Musik)`;
    if (durationEl) durationEl.textContent = formatTime(fallbackDuration);
    if (statusBanner && statusText) {
      statusBanner.hidden = false;
      statusText.textContent =
        'File MP3 belum ditemukan di public/assets/music/lagu-ulang-tahun.mp3. Memutar melodi kotak musik bawaan.';
    }

    syncPlayUI(true);
    playChimeNote(musicBoxScale[noteStep % musicBoxScale.length]);
    noteStep += 1;

    noteInterval = window.setInterval(() => {
      if (!fallbackPlaying) return;
      playChimeNote(musicBoxScale[noteStep % musicBoxScale.length]);
      noteStep += 1;
    }, 620);

    fallbackTimer = window.setInterval(() => {
      if (!fallbackPlaying) return;
      fallbackElapsed = (fallbackElapsed + 1) % fallbackDuration;
      if (currentTimeEl) currentTimeEl.textContent = formatTime(fallbackElapsed);
      if (seekEl) seekEl.value = String((fallbackElapsed / fallbackDuration) * 100);
    }, 1000);
  };

  if (musicMeta.src) {
    audio.src = musicMeta.src;
  } else {
    handleMissingAudioFile();
  }

  audio.addEventListener('loadedmetadata', () => {
    audioAvailable = true;
    isUsingFallback = false;
    if (durationEl) durationEl.textContent = formatTime(audio.duration);
    if (artistEl) artistEl.textContent = musicMeta.artist || 'Musik Taman';
    if (statusBanner) statusBanner.hidden = true;
  });

  audio.addEventListener('timeupdate', () => {
    if (isUsingFallback || !audio.duration) return;
    if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
    if (seekEl) seekEl.value = String((audio.currentTime / audio.duration) * 100);
  });

  audio.addEventListener('ended', () => {
    syncPlayUI(false);
    if (seekEl) seekEl.value = '0';
    if (currentTimeEl) currentTimeEl.textContent = '0:00';
  });

  audio.addEventListener('error', () => {
    handleMissingAudioFile();
    syncPlayUI(false);
  });

  playBtn.addEventListener('click', async () => {
    if (isUsingFallback || !audioAvailable) {
      if (fallbackPlaying) {
        stopFallbackMusic();
      } else {
        await startFallbackMusic();
      }
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        syncPlayUI(true);
      } catch {
        handleMissingAudioFile();
        await startFallbackMusic();
      }
    } else {
      audio.pause();
      syncPlayUI(false);
    }
  });

  if (dismissBtn && statusBanner) {
    dismissBtn.addEventListener('click', () => {
      statusBanner.hidden = true;
    });
  }

  if (seekEl) {
    seekEl.addEventListener('input', () => {
      const pct = Number(seekEl.value) / 100;
      if (isUsingFallback) {
        fallbackElapsed = Math.floor(pct * fallbackDuration);
        if (currentTimeEl) currentTimeEl.textContent = formatTime(fallbackElapsed);
        return;
      }
      if (audio.duration) {
        audio.currentTime = pct * audio.duration;
      }
    });
  }

  if (volumeEl) {
    volumeEl.addEventListener('input', () => {
      const vol = Number(volumeEl.value);
      audio.volume = vol;
      audio.muted = vol === 0;
      if (masterGain) masterGain.gain.value = audio.muted ? 0 : vol;
      syncMuteUI(audio.muted);
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      audio.muted = !audio.muted;
      if (masterGain) {
        masterGain.gain.value = audio.muted ? 0 : audio.volume;
      }
      syncMuteUI(audio.muted);
    });
  }
}
