/* =====================================================================
   Audio FX Engine (Web Audio API — zero external assets needed)
   ===================================================================== */
const SoundFX = (() => {
  let ctx = null;
  let muted = localStorage.getItem('ipas_stem_muted') === '1';

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration = 0.12, type = 'sine', volume = 0.12, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted() {
      return muted;
    },
    toggle() {
      muted = !muted;
      localStorage.setItem('ipas_stem_muted', muted ? '1' : '0');
      if (!muted) tone(587.33, 0.1, 'triangle', 0.1);
      return muted;
    },
    click() {
      tone(520, 0.06, 'sine', 0.08);
    },
    correct() {
      tone(523.25, 0.12, 'triangle', 0.12, 0);
      tone(659.25, 0.14, 'triangle', 0.12, 0.08);
      tone(783.99, 0.22, 'triangle', 0.13, 0.16);
    },
    wrong() {
      tone(280, 0.14, 'sawtooth', 0.08, 0);
      tone(220, 0.22, 'sawtooth', 0.08, 0.1);
    },
    complete() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        tone(f, 0.22, 'triangle', 0.12, idx * 0.09);
      });
    },
    launch() {
      tone(260, 0.08, 'sine', 0.08, 0);
      tone(390, 0.09, 'sine', 0.08, 0.07);
      tone(560, 0.12, 'triangle', 0.09, 0.14);
    }
  };
})();
