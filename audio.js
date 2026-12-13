window.GAME = window.GAME || {};

window.GAME.Audio = (() => {
  let ctx = null;
  let muted = false;
  let bgmTimer = null;
  let bgmStep = 0;
  let currentMood = null;

  // Мелодии/паттерны под разные ситуации и локации
  const MOODS = {
    intro: {
      interval: 420,
      type: 'triangle',
      vol: 0.036,
      notes: [261.6, 329.6, 392.0, 493.9, 392.0, 329.6, 293.7, 349.2, 440.0, 523.3, 440.0, 349.2]
    },
    cozy_room: {
      interval: 460,
      type: 'triangle',
      vol: 0.028,
      notes: [329.6, 0, 392.0, 440.0, 392.0, 0, 293.7, 329.6, 392.0, 0, 329.6, 293.7]
    },
    bridge: {
      interval: 340,
      type: 'sine',
      vol: 0.03,
      notes: [220.0, 277.2, 329.6, 415.3, 493.9, 415.3, 329.6, 277.2, 246.9, 311.1, 369.9, 466.2]
    },
    cyber: {
      interval: 210,
      type: 'square',
      vol: 0.022,
      notes: [330.0, 0, 392.0, 493.9, 587.3, 493.9, 392.0, 330.0, 293.7, 349.2, 440.0, 523.3]
    },
    night_work: {
      interval: 500,
      type: 'triangle',
      vol: 0.025,
      notes: [196.0, 246.9, 293.7, 246.9, 220.0, 277.2, 329.6, 277.2]
    },
    snow: {
      interval: 430,
      type: 'sine',
      vol: 0.032,
      notes: [392.0, 493.9, 587.3, 523.3, 493.9, 392.0, 329.6, 392.0]
    },
    road_square: {
      interval: 380,
      type: 'triangle',
      vol: 0.032,
      notes: [293.7, 369.9, 440.0, 554.4, 440.0, 369.9, 329.6, 392.0, 493.9, 392.0, 329.6, 293.7]
    },
    battle: {
      interval: 165,
      type: 'square',
      vol: 0.032,
      notes: [220.0, 220.0, 261.6, 293.7, 329.6, 293.7, 261.6, 196.0, 220.0, 246.9, 293.7, 349.2]
    }
  };

  function ensure() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, dur = 0.05, type = 'square', vol = 0.05, slideTo = null, delay = 0) {
    if (!freq || freq <= 0) return;
    const c = ensure();
    if (!c) return;
    try {
      const startAt = c.currentTime + Math.max(0, delay);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startAt);
      if (slideTo !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(35, slideTo), startAt + dur);
      }
      gain.gain.setValueAtTime(vol, startAt);
      gain.gain.exponentialRampToValueAtTime(0.0008, startAt + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(startAt);
      osc.stop(startAt + dur + 0.01);
    } catch (e) {}
  }

  // Короткий шум для топота, шуршания бумаги, ветра и открытия банта
  function noiseBurst(dur = 0.06, filterFreq = 900, vol = 0.035, delay = 0) {
    const c = ensure();
    if (!c) return;
    try {
      const len = Math.max(1, Math.floor(c.sampleRate * dur));
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = c.createBufferSource();
      src.buffer = buf;

      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(filterFreq, c.currentTime + delay);
      filter.Q.setValueAtTime(1.4, c.currentTime + delay);

      const gain = c.createGain();
      gain.gain.setValueAtTime(vol, c.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.0008, c.currentTime + delay + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start(c.currentTime + Math.max(0, delay));
      src.stop(c.currentTime + Math.max(0, delay) + dur + 0.01);
    } catch (e) {}
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    currentMood = null;
  }

  function setMood(moodName) {
    if (muted) {
      currentMood = moodName;
      return;
    }
    if (!moodName || !MOODS[moodName]) {
      stopBgm();
      return;
    }
    if (currentMood === moodName && bgmTimer) return;
    stopBgm();
    currentMood = moodName;
    bgmStep = 0;
    const cfg = MOODS[moodName];
    bgmTimer = setInterval(() => {
      if (muted || currentMood !== moodName) return;
      const n = cfg.notes[bgmStep % cfg.notes.length];
      if (n > 0) {
        tone(n, (cfg.interval / 1000) * 0.85, cfg.type, cfg.vol);
      }
      bgmStep++;
    }, cfg.interval);
  }

  function toggleMute() {
    muted = !muted;
    if (muted) {
      if (bgmTimer) {
        clearInterval(bgmTimer);
        bgmTimer = null;
      }
    } else if (currentMood) {
      const m = currentMood;
      currentMood = null;
      setMood(m);
    }
    return muted;
  }

  return {
    unlock: () => {
      ensure();
      if (!muted && currentMood && !bgmTimer) {
        const m = currentMood;
        currentMood = null;
        setMood(m);
      }
    },
    isMuted: () => muted,
    toggleMute,
    setMood,
    stopBgm,
    startIntroMusic: () => setMood('intro'),
    stopIntroMusic: () => stopBgm(),

    // Голоса персонажей в диалогах
    voiceArina: () => tone(510 + Math.random() * 50, 0.035, 'triangle', 0.055),
    voiceTim: () => tone(235 + Math.random() * 25, 0.04, 'square', 0.038),
    voiceSys: () => tone(350 + Math.random() * 15, 0.03, 'square', 0.032),

    // Звуки животных
    barkMolka: () => {
      tone(780, 0.06, 'square', 0.05, 1220, 0);
      tone(960, 0.05, 'triangle', 0.04, 640, 0.045);
      noiseBurst(0.03, 1800, 0.02, 0);
    },
    yappyMolka: () => {
      tone(820, 0.05, 'square', 0.048, 1280, 0);
      tone(880, 0.05, 'square', 0.048, 1340, 0.09);
      tone(950, 0.06, 'triangle', 0.042, 700, 0.18);
    },
    voiceCat: () => {
      tone(640, 0.11, 'triangle', 0.048, 420, 0);
    },
    purrNil: () => {
      // Мягкое вибрационное мурлыканье кота
      for (let i = 0; i < 6; i++) {
        tone(68 + (i % 2) * 8, 0.08, 'sawtooth', 0.022, 74, i * 0.075);
      }
    },
    pigeonCoo: () => {
      tone(340, 0.09, 'sine', 0.04, 380, 0);
      tone(310, 0.14, 'sine', 0.038, 270, 0.1);
    },
    titmouseChirp: () => {
      tone(1480, 0.05, 'sine', 0.04, 1920, 0);
      tone(1760, 0.05, 'sine', 0.038, 1380, 0.065);
      tone(1850, 0.06, 'triangle', 0.035, 2100, 0.13);
    },

    // Топот и шаги по разным поверхностям
    step: () => {
      tone(125 + Math.random() * 25, 0.022, 'triangle', 0.022, 75);
      noiseBurst(0.02, 700, 0.015);
    },
    trot: () => {
      // Быстрый топот лапок/шагов (например, утка метается или бег)
      tone(190 + Math.random() * 40, 0.025, 'square', 0.025, 110, 0);
      noiseBurst(0.025, 1100, 0.02, 0);
    },
    snowStep: () => {
      // Хруст снега под ногами
      noiseBurst(0.055, 2400 + Math.random() * 600, 0.03, 0);
      tone(160, 0.02, 'triangle', 0.015, 90, 0);
    },

    // Бытовые и сюжетные звуки
    move: () => tone(480, 0.028, 'square', 0.035),
    select: () => tone(740, 0.06, 'square', 0.05),
    cancel: () => tone(300, 0.05, 'square', 0.04),
    ping: () => {
      tone(880, 0.07, 'sine', 0.055, null, 0);
      tone(1174, 0.13, 'sine', 0.055, null, 0.08);
    },
    chatSend: () => tone(920, 0.05, 'sine', 0.045),
    paperRustle: () => {
      noiseBurst(0.07, 1500, 0.035, 0);
      noiseBurst(0.06, 1900, 0.025, 0.07);
    },
    giftUnwrap: () => {
      noiseBurst(0.06, 1700, 0.035, 0);
      tone(587.3, 0.08, 'triangle', 0.05, 880, 0.05);
      tone(880, 0.14, 'sine', 0.05, 1174.7, 0.13);
    },
    door: () => {
      tone(220, 0.08, 'triangle', 0.05, 140, 0);
      tone(310, 0.1, 'triangle', 0.05, 420, 0.09);
    },
    heal: () => {
      tone(523.3, 0.08, 'triangle', 0.06, null, 0);
      tone(659.3, 0.08, 'triangle', 0.06, null, 0.075);
      tone(784.0, 0.14, 'triangle', 0.06, null, 0.15);
    },
    hurt: () => tone(140, 0.16, 'sawtooth', 0.065, 70),
    save: () => {
      tone(659.3, 0.09, 'sine', 0.065, null, 0);
      tone(880.0, 0.11, 'sine', 0.065, null, 0.09);
      tone(1046.5, 0.2, 'sine', 0.065, null, 0.18);
    }
  };
})();
