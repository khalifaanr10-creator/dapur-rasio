// Web Audio API sound effects & Surabaya Gubeng "Rek Ayo Rek (Jazz)" background music engine

const MUTE_STORAGE_KEY = 'pk_matematika_jatim_muted_v1';
const BACKSOUND_URL =
  `${import.meta.env.BASE_URL}assets/aistudio/LAGU_KEDATANGAN_STASIUN_SURABAYA_GUBENG____REK_AYO_REK__New_Version_-_Jazz__e78aec89.mp3`;
const BACKSOUND_VOLUME = 0.012; // Whisper-soft ambient volume so it stays faint and never distracts students

let sharedCtx: AudioContext | null = null;
let backsoundAudio: HTMLAudioElement | null = null;
let backsoundGain: GainNode | null = null;
let backsoundConnected = false;
let listenersAttached = false;
let visibilityListenerAttached = false;

function getAudioContext(): AudioContext | null {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedCtx) {
      sharedCtx = new AudioCtx();
    }
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function applyBacksoundGain(audio: HTMLAudioElement): void {
  if (backsoundConnected) {
    if (sharedCtx?.state === 'suspended') {
      void sharedCtx.resume();
    }
    if (backsoundGain && sharedCtx) {
      backsoundGain.gain.setValueAtTime(BACKSOUND_VOLUME, sharedCtx.currentTime);
    }
    audio.volume = 1;
    return;
  }
  const ctx = getAudioContext();
  if (!ctx) {
    audio.volume = BACKSOUND_VOLUME;
    return;
  }
  try {
    const source = ctx.createMediaElementSource(audio);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(BACKSOUND_VOLUME, ctx.currentTime);
    source.connect(gain);
    gain.connect(ctx.destination);
    backsoundGain = gain;
    backsoundConnected = true;
    audio.volume = 1;
  } catch {
    audio.volume = BACKSOUND_VOLUME;
  }
}

function getBacksoundAudio(): HTMLAudioElement | null {
  try {
    if (!backsoundAudio) {
      const audio = new Audio(BACKSOUND_URL);
      audio.loop = true;
      audio.volume = BACKSOUND_VOLUME;
      audio.preload = 'auto';
      backsoundAudio = audio;
    } else {
      backsoundAudio.volume = backsoundConnected ? 1 : BACKSOUND_VOLUME;
    }
    return backsoundAudio;
  } catch {
    return null;
  }
}

export function isSoundMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_STORAGE_KEY, muted ? 'true' : 'false');
  } catch {
    // ignore storage error
  }
  if (muted) {
    stopBacksound();
    stopAllCookingLoops();
  } else {
    startBacksound();
  }
}

export function toggleSoundMuted(): boolean {
  const next = !isSoundMuted();
  setSoundMuted(next);
  return next;
}

export function playClickSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.05);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);
  } catch {
    // ignore audio errors
  }
}

export function playCorrectSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + idx * 0.07;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  } catch {
    // ignore audio errors
  }
}

export function playIncomingMessageChime(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(1046.5, now);
    gain1.gain.setValueAtTime(0.18, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.26);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1318.5, now + 0.14);
    gain2.gain.setValueAtTime(0.2, now + 0.14);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.54);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.14);
    osc2.stop(now + 0.56);
  } catch {
    // ignore audio errors
  }
}

export function playSoftBellSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.14);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.44);
  } catch {
    // ignore audio errors
  }
}

// === Cooking & Vehicle SFX (100% crisp animation effects) ===
let activeCookingTimer: number | null = null;

export function stopAllCookingLoops(): void {
  if (activeCookingTimer !== null) {
    window.clearInterval(activeCookingTimer);
    activeCookingTimer = null;
  }
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/** Sizzling griddle sound for grilling Ledre */
export function playGrillingLedreSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, 0.38);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3400 + Math.random() * 1200, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.005, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.002, now + 0.36);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.38);
  } catch {
    // ignore audio errors
  }
}

export function startLedreGrillLoop(): void {
  stopAllCookingLoops();
  if (isSoundMuted()) return;
  playGrillingLedreSound();
  activeCookingTimer = window.setInterval(() => {
    playGrillingLedreSound();
  }, 340);
}

/** Bubbling broth sound for boiling Soto */
export function playBoilingSotoSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    // Two quick playful water-bubble pops + subtle steam hiss
    [0, 0.13].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startFreq = idx === 0 ? 340 + Math.random() * 140 : 480 + Math.random() * 160;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 1.9, now + offset + 0.08);

      gain.gain.setValueAtTime(0.14, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.11);
    });

    const hiss = ctx.createBufferSource();
    hiss.buffer = createNoiseBuffer(ctx, 0.25);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    const hissGain = ctx.createGain();
    hissGain.gain.setValueAtTime(0.035, now);
    hissGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    hiss.connect(filter);
    filter.connect(hissGain);
    hissGain.connect(ctx.destination);
    hiss.start(now);
    hiss.stop(now + 0.25);
  } catch {
    // ignore audio errors
  }
}

export function startSotoBoilLoop(): void {
  stopAllCookingLoops();
  if (isSoundMuted()) return;
  playBoilingSotoSound();
  activeCookingTimer = window.setInterval(() => {
    playBoilingSotoSound();
  }, 360);
}

/** Deeper rich kluwek simmering sound for cooking Rawon */
export function playSimmeringRawonSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    [0, 0.16].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startFreq = idx === 0 ? 210 + Math.random() * 90 : 280 + Math.random() * 110;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, now + offset);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 1.65, now + offset + 0.1);

      gain.gain.setValueAtTime(0.15, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.13);
    });

    const simmer = ctx.createBufferSource();
    simmer.buffer = createNoiseBuffer(ctx, 0.28);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now);
    const sGain = ctx.createGain();
    sGain.gain.setValueAtTime(0.05, now);
    sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    simmer.connect(filter);
    filter.connect(sGain);
    sGain.connect(ctx.destination);
    simmer.start(now);
    simmer.stop(now + 0.28);
  } catch {
    // ignore audio errors
  }
}

export function startRawonSimmerLoop(): void {
  stopAllCookingLoops();
  if (isSoundMuted()) return;
  playSimmeringRawonSound();
  activeCookingTimer = window.setInterval(() => {
    playSimmeringRawonSound();
  }, 390);
}

/** Moving truck engine chug + playful horn beep */
export function playTruckMovingSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;

    // Gentle low engine rumble accelerating smoothly
    const engine = ctx.createOscillator();
    const engineGain = ctx.createGain();
    engine.type = 'sawtooth';
    engine.frequency.setValueAtTime(68, now);
    engine.frequency.linearRampToValueAtTime(108, now + 0.55);
    engine.frequency.linearRampToValueAtTime(86, now + 1.25);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(240, now);

    engineGain.gain.setValueAtTime(0.01, now);
    engineGain.gain.linearRampToValueAtTime(0.14, now + 0.12);
    engineGain.gain.setValueAtTime(0.12, now + 0.9);
    engineGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

    engine.connect(lowpass);
    lowpass.connect(engineGain);
    engineGain.connect(ctx.destination);
    engine.start(now);
    engine.stop(now + 1.38);

    // Friendly double truck horn ("tin-tin!")
    [0.18, 0.36].forEach((offset) => {
      const horn = ctx.createOscillator();
      const hGain = ctx.createGain();
      horn.type = 'triangle';
      horn.frequency.setValueAtTime(440, now + offset);
      hGain.gain.setValueAtTime(0.14, now + offset);
      hGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);
      horn.connect(hGain);
      hGain.connect(ctx.destination);
      horn.start(now + offset);
      horn.stop(now + offset + 0.14);
    });
  } catch {
    // ignore audio errors
  }
}

/** Soft granular/liquid pouring sound when adding ingredients */
export function playPourSound(isLiquid = false): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = createNoiseBuffer(ctx, 0.24);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    if (isLiquid) {
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.exponentialRampToValueAtTime(1850, now + 0.22);
      filter.Q.setValueAtTime(2.4, now);
    } else {
      filter.frequency.setValueAtTime(2600, now);
      filter.frequency.exponentialRampToValueAtTime(1700, now + 0.22);
      filter.Q.setValueAtTime(1.2, now);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.004, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.24);
  } catch {
    // ignore audio errors
  }
}

/** Crisp subtle wooden tick when extending the map scale ruler */
export function playRulerTickSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(980, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.025);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.032);
  } catch {
    // ignore audio errors
  }
}

/** Playful "cha-ching!" bell chime when an online store order pops in */
export function playCashRegisterSound(): void {
  if (isSoundMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = [
      { freq: 987.77, delay: 0, dur: 0.14, vol: 0.14 }, // B5
      { freq: 1318.51, delay: 0.07, dur: 0.34, vol: 0.18 }, // E6
      { freq: 1975.53, delay: 0.075, dur: 0.38, vol: 0.09 }, // B6 overtone
    ];
    notes.forEach(({ freq, delay, dur, vol }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(vol, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    });
  } catch {
    // ignore audio errors
  }
}

export function startBacksound(): void {
  if (!visibilityListenerAttached) {
    visibilityListenerAttached = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        backsoundAudio?.pause();
      } else if (!isSoundMuted()) {
        const audio = getBacksoundAudio();
        if (audio) {
          applyBacksoundGain(audio);
          if (audio.paused) {
            void audio.play().catch(() => {});
          }
        }
      }
    });
  }

  if (isSoundMuted() || document.hidden) return;
  const audio = getBacksoundAudio();
  if (!audio) return;
  applyBacksoundGain(audio);
  if (audio.paused) {
    void audio.play().catch(() => {
      // Browser autoplay restriction before user interaction; pointer/keydown will retry cleanly
    });
  }
}

export function stopBacksound(): void {
  if (backsoundAudio && !backsoundAudio.paused) {
    backsoundAudio.pause();
  }
}

export function setupGlobalSoundListeners(): () => void {
  if (listenersAttached) {
    return () => {};
  }
  listenersAttached = true;

  const handlePointerDown = (e: PointerEvent) => {
    if (!isSoundMuted()) {
      startBacksound();
    }
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const clickable = target.closest('button, [role="button"], select, a');
    if (clickable) {
      if ((clickable as HTMLButtonElement).disabled) return;
      playClickSound();
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, [role="button"]') && !(target as HTMLButtonElement).disabled) {
        if (!isSoundMuted()) {
          startBacksound();
        }
        playClickSound();
      }
    }
  };

  document.addEventListener('pointerdown', handlePointerDown, true);
  document.addEventListener('keydown', handleKeyDown, true);

  return () => {
    document.removeEventListener('pointerdown', handlePointerDown, true);
    document.removeEventListener('keydown', handleKeyDown, true);
    stopAllCookingLoops();
    listenersAttached = false;
  };
}
