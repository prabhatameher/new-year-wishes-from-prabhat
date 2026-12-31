/* ==========================================================================
   New Year 2027 — Professional Midnight Gala Interactive Engine
   Fixed jewel-toned colourful fireworks sky, floating fireworks button,
   realistic Web Audio foley, filterable fortune ticket, Release 2026 embers,
   Bespoke 2027 Greeting Card studio, 5-deck 2027 Bingo, Word of 2027,
   and dynamic sharer name (?from=Name). Prabhat kept only in URL fallback.
   ========================================================================== */

(() => {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const storage = {
    get(key, fallback) {
      try {
        const val = localStorage.getItem(key);
        return val === null ? fallback : JSON.parse(val);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
    },
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast-notif');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Realistic Pyrotechnic & Foley Web Audio Synthesizer ---------- */
  const audio = {
    enabled: false,
    ctx: null,
    master: null,
    noiseBuffer: null,
    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-16, this.ctx.currentTime);
        comp.knee.setValueAtTime(18, this.ctx.currentTime);
        comp.ratio.setValueAtTime(6, this.ctx.currentTime);
        comp.attack.setValueAtTime(0.004, this.ctx.currentTime);
        comp.release.setValueAtTime(0.18, this.ctx.currentTime);
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.84, this.ctx.currentTime);
        comp.connect(gain);
        gain.connect(this.ctx.destination);
        this.master = comp;

        const len = this.ctx.sampleRate * 2;
        this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    },
    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.init();
        this.playClick(1.1);
      }
      return this.enabled;
    },
    createPanner(pan = 0) {
      if (this.ctx && typeof this.ctx.createStereoPanner === 'function') {
        const p = this.ctx.createStereoPanner();
        p.pan.setValueAtTime(Math.max(-0.9, Math.min(0.9, pan)), this.ctx.currentTime);
        p.connect(this.master);
        return p;
      }
      return this.master;
    },
    playLaunch(pan = 0) {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      const out = this.createPanner(pan);

      const thump = this.ctx.createOscillator();
      const tg = this.ctx.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(118, now);
      thump.frequency.exponentialRampToValueAtTime(42, now + 0.14);
      tg.gain.setValueAtTime(0.2, now);
      tg.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      thump.connect(tg);
      tg.connect(out);
      thump.start(now);
      thump.stop(now + 0.18);

      const hiss = this.ctx.createBufferSource();
      hiss.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(3.2, now);
      bp.frequency.setValueAtTime(1100, now);
      bp.frequency.exponentialRampToValueAtTime(2800, now + 0.36);
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(0.001, now);
      hg.gain.linearRampToValueAtTime(0.085, now + 0.06);
      hg.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      hiss.connect(bp);
      bp.connect(hg);
      hg.connect(out);
      hiss.start(now, Math.random() * 0.8, 0.42);
    },
    playBoom(scale = 1, pan = 0) {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      const out = this.createPanner(pan);

      const snap = this.ctx.createBufferSource();
      snap.buffer = this.noiseBuffer;
      const sbp = this.ctx.createBiquadFilter();
      sbp.type = 'bandpass';
      sbp.frequency.setValueAtTime(2100 + Math.random() * 600, now);
      sbp.Q.setValueAtTime(0.9, now);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.4 * scale, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      snap.connect(sbp);
      sbp.connect(sg);
      sg.connect(out);
      snap.start(now, Math.random() * 0.5, 0.11);

      const sub = this.ctx.createOscillator();
      const subG = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(92 + Math.random() * 24, now);
      sub.frequency.exponentialRampToValueAtTime(26, now + 0.46);
      subG.gain.setValueAtTime(0.48 * scale, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
      sub.connect(subG);
      subG.connect(out);
      sub.start(now);
      sub.stop(now + 0.55);

      const roar = this.ctx.createBufferSource();
      roar.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2400, now);
      lp.frequency.exponentialRampToValueAtTime(190, now + 1.05);
      const rg = this.ctx.createGain();
      rg.gain.setValueAtTime(0.36 * scale, now);
      rg.gain.exponentialRampToValueAtTime(0.001, now + 1.15);
      roar.connect(lp);
      lp.connect(rg);
      rg.connect(out);
      roar.start(now, Math.random() * 0.4, 1.2);

      const echo = this.ctx.createBufferSource();
      echo.buffer = this.noiseBuffer;
      const elp = this.ctx.createBiquadFilter();
      elp.type = 'lowpass';
      elp.frequency.setValueAtTime(520, now + 0.2);
      elp.frequency.exponentialRampToValueAtTime(140, now + 1.15);
      const eg = this.ctx.createGain();
      eg.gain.setValueAtTime(0.001, now);
      eg.gain.setValueAtTime(0.11 * scale, now + 0.21);
      eg.gain.exponentialRampToValueAtTime(0.001, now + 1.18);
      echo.connect(elp);
      elp.connect(eg);
      eg.connect(this.createPanner(-pan * 0.5));
      echo.start(now + 0.19, Math.random() * 0.5, 1.05);
    },
    playCrackleShower(count = 12, intensity = 0.72, basePan = 0) {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      for (let i = 0; i < count; i++) {
        const start = this.ctx.currentTime + 0.14 + Math.random() * 0.72;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(2400 + Math.random() * 3400, start);
        bp.Q.setValueAtTime(1.6 + Math.random() * 1.4, start);
        const dur = 0.016 + Math.random() * 0.028;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime((0.09 + Math.random() * 0.15) * intensity, start);
        g.gain.exponentialRampToValueAtTime(0.001, start + dur);
        src.connect(bp);
        bp.connect(g);
        g.connect(this.createPanner(basePan + (Math.random() - 0.5) * 0.85));
        src.start(start, Math.random() * 1.4, dur + 0.01);
      }
    },
    playChime(freq = 880, vol = 0.065) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.62);
      osc.connect(g);
      g.connect(this.master || this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.65);
    },
    playStamp() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.exponentialRampToValueAtTime(66, now + 0.08);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(g);
      g.connect(this.master || this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
      setTimeout(() => this.playChime(1046, 0.035), 35);
    },
    playClink() {
      if (!this.enabled || !this.ctx) return;
      this.playChime(2180, 0.08);
      setTimeout(() => this.playChime(2740, 0.06), 35);
      setTimeout(() => this.playChime(1920, 0.05), 90);
      setTimeout(() => this.playCrackleShower(8, 0.28, 0), 80);
    },
    playWhoosh() {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      const strike = this.ctx.createBufferSource();
      strike.buffer = this.noiseBuffer;
      const sbp = this.ctx.createBiquadFilter();
      sbp.type = 'bandpass';
      sbp.frequency.setValueAtTime(3400, now);
      sbp.Q.setValueAtTime(2.2, now);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.24, now);
      sg.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      strike.connect(sbp);
      sbp.connect(sg);
      sg.connect(this.master || this.ctx.destination);
      strike.start(now, Math.random() * 0.5, 0.09);

      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(380, now + 0.04);
      filter.frequency.exponentialRampToValueAtTime(2100, now + 0.42);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.22, now + 0.14);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.64);
      noise.connect(filter);
      filter.connect(g);
      g.connect(this.master || this.ctx.destination);
      noise.start(now + 0.03, Math.random() * 0.5, 0.66);
      this.playCrackleShower(13, 0.58, 0);
    },
    playScratch() {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2900 + Math.random() * 1400, now);
      bp.Q.setValueAtTime(2.6, now);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.085, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.master || this.ctx.destination);
      src.start(now, Math.random() * 1.4, 0.06);
    },
    playCardRiffle() {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      for (let i = 0; i < 4; i++) {
        const t = this.ctx.currentTime + i * 0.045;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1600 + i * 320, t);
        bp.Q.setValueAtTime(1.5, t);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.13, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        src.connect(bp);
        bp.connect(g);
        g.connect(this.master || this.ctx.destination);
        src.start(t, Math.random() * 1.2, 0.055);
      }
    },
    playShutter() {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      [0, 0.065].forEach((offset, idx) => {
        const t = this.ctx.currentTime + offset;
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(idx === 0 ? 1800 : 1400, t);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(idx === 0 ? 0.22 : 0.14, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.032);
        src.connect(hp);
        hp.connect(g);
        g.connect(this.master || this.ctx.destination);
        src.start(t, Math.random() * 1.1, 0.04);
      });
      setTimeout(() => this.playChime(1318, 0.055), 110);
    },
    playClick(pitch = 1) {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520 * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(160 * pitch, now + 0.045);
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(g);
      g.connect(this.master || this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    },
    playFanfare() {
      if (!this.enabled || !this.ctx) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        setTimeout(() => this.playChime(freq, 0.075), i * 80);
      });
      setTimeout(() => this.playCrackleShower(9, 0.4, 0), 180);
    },
  };

  let userMuted = false;
  function unlockAudioOnce() {
    if (userMuted || audio.enabled) return;
    audio.enabled = true;
    audio.init();
    const sb = $('#sound-toggle');
    if (sb) {
      sb.setAttribute('aria-pressed', 'true');
      sb.title = 'Sound on';
      const lbl = $('#sound-label');
      if (lbl) lbl.textContent = 'Sound On';
      $('#sound-icon-on')?.classList.remove('hidden');
      $('#sound-icon-off')?.classList.add('hidden');
    }
  }
  document.addEventListener('pointerdown', (e) => {
    if (e.target && e.target.closest('#sound-toggle')) return;
    unlockAudioOnce();
  }, { passive: true });

  /* ---------- Subtle Header Scroll & Sound Toggle ---------- */
  const header = $('#site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  const soundBtn = $('#sound-toggle');
  soundBtn.addEventListener('click', () => {
    const on = audio.toggle();
    userMuted = !on;
    soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.title = on ? 'Sound on' : 'Sound off';
    $('#sound-label').textContent = on ? 'Sound On' : 'Sound';
    $('#sound-icon-on').classList.toggle('hidden', !on);
    $('#sound-icon-off').classList.toggle('hidden', on);
    showToast(on ? 'Sound effects enabled' : 'Sound muted');
  });

  /* ---------- Dynamic Sharer Name (?from=Name) ---------- */
  const params = new URLSearchParams(window.location.search);
  const fromParam = (params.get('from') || '').trim().slice(0, 32);

  if (fromParam) {
    document.title = `New Year Wishes from ${fromParam} — 2027`;
    const pn = $('#personal-note');
    pn.textContent = `${fromParam} sent you New Year 2027 wishes`;
    pn.classList.remove('hidden');
    $('#hero-eyebrow').textContent = `WISHES FROM ${fromParam.toUpperCase()} · 2027`;
  }

  /* ---------- Refined Animated Header Wishes ---------- */
  const headerWishEl = $('#header-wish-text');
  const brandMarkEl = $('#brand-mark');
  const HEADER_WISHES = fromParam
    ? [
        `Wishes from ${fromParam}`,
        'Happy New Year 2027',
        `Cheers from ${fromParam}`,
        'Here’s to 2027',
      ]
    : [
        'Happy New Year 2027',
        'New Year Wishes',
        'Cheers to 2027',
        'Here’s to 2027',
      ];

  let wishIdx = 0;
  if (headerWishEl) {
    headerWishEl.textContent = HEADER_WISHES[0];
    if (!prefersReduced) {
      setInterval(() => {
        headerWishEl.classList.remove('pop-in');
        headerWishEl.classList.add('pop-out');
        setTimeout(() => {
          wishIdx = (wishIdx + 1) % HEADER_WISHES.length;
          headerWishEl.textContent = HEADER_WISHES[wishIdx];
          headerWishEl.classList.remove('pop-out');
          void headerWishEl.offsetWidth;
          headerWishEl.classList.add('pop-in');
        }, 220);
      }, 3200);
    }
  }
  if (brandMarkEl) {
    brandMarkEl.addEventListener('click', () => {
      audio.playClick(1.1);
      launchSalvo(2);
    });
  }

  /* ---------- Subtle Gold & Jewel Confetti Overlay ---------- */
  const confCanvas = $('#confetti-canvas');
  const confCtx = confCanvas.getContext('2d');
  const CONF_COLORS = ['#dfb971', '#f2dab0', '#cf6f5e', '#6aa8d6', '#52b788', '#a288d6'];
  let confW = 0;
  let confH = 0;
  const confPieces = [];
  let confRunning = false;

  function resizeConfetti() {
    confW = window.innerWidth;
    confH = window.innerHeight;
    confCanvas.width = confW;
    confCanvas.height = confH;
  }
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);

  function shootConfetti(x = confW / 2, y = confH * 0.4, count = 42) {
    if (prefersReduced) return;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 3 + Math.random() * 9;
      confPieces.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 3,
        w: 5 + Math.random() * 6,
        h: 2.5 + Math.random() * 3.5,
        color: CONF_COLORS[Math.floor(Math.random() * CONF_COLORS.length)],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        life: 1,
        decay: 0.011 + Math.random() * 0.008,
      });
    }
    if (!confRunning) { confRunning = true; requestAnimationFrame(tickConfetti); }
  }

  function tickConfetti() {
    confCtx.clearRect(0, 0, confW, confH);
    for (let i = confPieces.length - 1; i >= 0; i--) {
      const p = confPieces[i];
      p.vx *= 0.985;
      p.vy += 0.24;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= p.decay;
      if (p.life <= 0 || p.y > confH + 40) { confPieces.splice(i, 1); continue; }
      confCtx.save();
      confCtx.translate(p.x, p.y);
      confCtx.rotate(p.rot);
      confCtx.globalAlpha = Math.min(1, p.life);
      confCtx.fillStyle = p.color;
      confCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confCtx.restore();
    }
    if (confPieces.length > 0) requestAnimationFrame(tickConfetti);
    else confRunning = false;
  }

  /* ---------- Fixed Midnight Sky Colourful Jewel-Tone Fireworks ---------- */
  const skyCanvas = $('#sky-canvas');
  const skyCtx = skyCanvas.getContext('2d');
  let skyW = 0;
  let skyH = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const rockets = [];
  const sparks = [];
  const flashes = [];
  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.85,
    r: 0.6 + Math.random() * 1.25,
    phase: Math.random() * Math.PI * 2,
  }));

  // Rich jewel-toned pyrotechnic palettes (vibrant yet refined against dark night sky)
  const FW_PALETTES = [
    ['#f2dab0', '#dfb971', '#ffffff'], // Champagne Gold
    ['#e05a6d', '#f29cb0', '#fff0f3'], // Ruby Rose
    ['#5aa9e6', '#9fd3f7', '#eef8ff'], // Sapphire Blue
    ['#52b788', '#95d5b2', '#ecfdf5'], // Emerald Mint
    ['#a288d6', '#cbb8f5', '#f5f0ff'], // Amethyst Violet
    ['#e8945e', '#f7c59f', '#fff6ed'], // Warm Copper Amber
  ];

  let fireworksCount = storage.get('ny2027_fw_count', 0);
  $('#fireworks-count').textContent = fireworksCount.toLocaleString();

  function resizeSky() {
    skyW = window.innerWidth;
    skyH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    skyCanvas.width = skyW * dpr;
    skyCanvas.height = skyH * dpr;
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeSky();
  window.addEventListener('resize', resizeSky);

  function createBurst(x, y, playSound = true) {
    const pal = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
    const pal2 = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
    const style = Math.random() > 0.72 ? 'ring' : Math.random() > 0.4 ? 'willow' : 'chrysanthemum';
    const count = style === 'ring' ? 42 : 62;
    const isDual = Math.random() > 0.45;

    flashes.push({ x, y, r: 8, maxR: 135 + Math.random() * 55, alpha: 0.36, color: pal[0] });

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (style === 'ring' ? 0 : (Math.random() - 0.5) * 0.14);
      const speed = style === 'ring' ? 4.2 : style === 'willow' ? 1.8 + Math.random() * 3.8 : 2.1 + Math.random() * 5.0;
      const color = isDual && i % 2 === 0 ? pal2[0] : pal[Math.floor(Math.random() * pal.length)];
      sparks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: style === 'willow' ? 1.5 + Math.random() * 1.4 : 1.7 + Math.random() * 1.9,
        color,
        life: 1,
        decay: style === 'willow' ? 0.0085 + Math.random() * 0.006 : 0.012 + Math.random() * 0.01,
        gravity: style === 'willow' ? 0.062 : 0.044,
        drag: 0.968,
        trail: [],
      });
    }

    fireworksCount += 1;
    $('#fireworks-count').textContent = fireworksCount.toLocaleString();
    storage.set('ny2027_fw_count', fireworksCount);

    if (playSound) {
      const pan = skyW > 0 ? ((x / skyW) * 2 - 1) * 0.78 : 0;
      audio.playBoom(0.75 + Math.random() * 0.35, pan);
      audio.playCrackleShower(13, 0.78, pan);
    }
  }

  function launchRocket(tx, ty, playSound = true) {
    const sx = tx + (Math.random() - 0.5) * 140;
    const sy = skyH + 14;
    const life = 28 + Math.floor(Math.random() * 12);
    rockets.push({
      x: sx, y: sy,
      vx: (tx - sx) / life,
      vy: (ty - sy) / life,
      life,
      trail: [],
    });
    if (playSound) {
      const pan = skyW > 0 ? ((tx / skyW) * 2 - 1) * 0.7 : 0;
      audio.playLaunch(pan);
    }
  }

  function launchSalvo(n = 5) {
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        launchRocket(skyW * (0.12 + Math.random() * 0.76), skyH * (0.12 + Math.random() * 0.42), true);
      }, i * 240);
    }
  }

  // Dedicated fireworks triggers (no intrusive fire-on-every-touch while reading/scrolling!)
  $('#btn-launch-salvo')?.addEventListener('click', () => {
    if (audio.enabled) audio.init();
    launchSalvo(6);
  });
  $('#fab-fireworks')?.addEventListener('click', () => {
    if (audio.enabled) audio.init();
    launchSalvo(4);
  });

  function tickSky() {
    skyCtx.clearRect(0, 0, skyW, skyH);
    const t = performance.now() * 0.001;

    for (const s of stars) {
      const a = 0.2 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.6 + s.phase));
      skyCtx.fillStyle = `rgba(244, 241, 234, ${a})`;
      skyCtx.beginPath();
      skyCtx.arc(s.x * skyW, s.y * skyH, s.r, 0, Math.PI * 2);
      skyCtx.fill();
    }

    skyCtx.save();
    skyCtx.globalCompositeOperation = 'lighter';

    for (let i = flashes.length - 1; i >= 0; i--) {
      const f = flashes[i];
      f.r += (f.maxR - f.r) * 0.14;
      f.alpha -= 0.032;
      if (f.alpha <= 0.01) { flashes.splice(i, 1); continue; }
      const g = skyCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
      g.addColorStop(0, f.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      skyCtx.globalAlpha = f.alpha;
      skyCtx.fillStyle = g;
      skyCtx.beginPath();
      skyCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      skyCtx.fill();
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 9) r.trail.shift();
      r.x += r.vx;
      r.y += r.vy;
      r.life -= 1;

      if (r.trail.length > 1) {
        skyCtx.strokeStyle = '#dfb971';
        skyCtx.globalAlpha = 0.6;
        skyCtx.lineWidth = 2;
        skyCtx.beginPath();
        skyCtx.moveTo(r.trail[0].x, r.trail[0].y);
        for (let j = 1; j < r.trail.length; j++) skyCtx.lineTo(r.trail[j].x, r.trail[j].y);
        skyCtx.stroke();
      }
      skyCtx.globalAlpha = 0.95;
      skyCtx.fillStyle = '#fff9e6';
      skyCtx.beginPath();
      skyCtx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
      skyCtx.fill();

      if (r.life <= 0) {
        createBurst(r.x, r.y, true);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 7) p.trail.shift();

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0.02) { sparks.splice(i, 1); continue; }

      if (p.trail.length > 1) {
        skyCtx.strokeStyle = p.color;
        skyCtx.globalAlpha = p.life * 0.52;
        skyCtx.lineWidth = p.size * 0.95;
        skyCtx.beginPath();
        skyCtx.moveTo(p.trail[0].x, p.trail[0].y);
        for (let j = 1; j < p.trail.length; j++) skyCtx.lineTo(p.trail[j].x, p.trail[j].y);
        skyCtx.stroke();
      }

      skyCtx.globalAlpha = p.life;
      skyCtx.fillStyle = p.color;
      skyCtx.beginPath();
      skyCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      skyCtx.fill();
    }

    skyCtx.restore();
    requestAnimationFrame(tickSky);
  }
  requestAnimationFrame(tickSky);

  if (!prefersReduced) {
    setTimeout(() => launchSalvo(3), 450);
    setInterval(() => {
      if (sparks.length < 220) {
        launchRocket(skyW * (0.1 + Math.random() * 0.8), skyH * (0.12 + Math.random() * 0.42), false);
      }
    }, 2800);
  }

  /* ---------- Scroll Reveal Observer ---------- */
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Section 01: Filterable Brushed-Gold Fortune Ticket ---------- */
  const FORTUNES = [
    { cat: 'life', kicker: 'PLOT TWIST', text: 'You finally book the trip you kept calling "maybe next year" — and it resets your entire perspective.', vibe: 'Passport Gold', luck: '96%' },
    { cat: 'career', kicker: 'UNEXPECTED WIN', text: 'Work you shipped quietly months ago reaches the exact right desk and opens a major door.', vibe: 'Quiet Leverage', luck: '95%' },
    { cat: 'life', kicker: 'RHYTHM', text: 'You build a morning routine that sticks without forcing it — and wonder why you waited so long.', vibe: 'Clarity', luck: '91%' },
    { cat: 'career', kicker: 'COMPOUNDING', text: 'A single disciplined habit you start in January outperforms every complicated plan from last year.', vibe: 'Momentum', luck: '94%' },
    { cat: 'life', kicker: 'CORE MEMORY', text: 'An unscheduled weekend with the right people becomes the defining story of your year.', vibe: 'Spontaneous', luck: '97%' },
    { cat: 'career', kicker: 'NEGOTIATION', text: 'Asking plainly for what your work is worth turns out to be easier — and more rewarding — than expected.', vibe: 'Audacity', luck: '93%' },
    { cat: 'life', kicker: 'REUNION', text: 'A conversation with someone you lost touch with picks up right where the best chapter left off.', vibe: 'Full Circle', luck: '92%' },
    { cat: 'career', kicker: 'FOCUS', text: 'Saying no to three mediocre commitments frees the exact space for your strongest project yet.', vibe: 'Precision', luck: '96%' },
    { cat: 'life', kicker: 'UNHURRIED', text: 'Your camera roll holds more golden-hour horizons and real dinners than screenshots this year.', vibe: 'Present', luck: '90%' },
    { cat: 'career', kicker: 'CRAFT', text: 'Something that felt intimidating in December becomes your effortless baseline by August.', vibe: 'Mastery', luck: '95%' },
    { cat: 'career', kicker: 'FINANCIAL CALM', text: 'Automated saving and fewer impulse bets quietly put you ahead of your own target by autumn.', vibe: 'Steady Growth', luck: '94%' },
    { cat: 'life', kicker: 'NEW CITY', text: 'A city you never had on your shortlist surprises you into wanting to return before you leave.', vibe: 'Discovery', luck: '91%' },
  ];

  let activeFortuneCat = 'all';
  let currentFortune = FORTUNES[0];
  const scratchCanvas = $('#scratch-canvas');
  const scratchCtx = scratchCanvas.getContext('2d', { willReadFrequently: true });
  let isScratching = false;
  let foilRevealed = false;
  let hasScratchedAny = false;
  let scratchW = 0;
  let scratchH = 0;
  let lastScratchPoint = null;
  let checkThrottle = 0;

  function pickFortune(cat = activeFortuneCat) {
    const pool = cat === 'all' ? FORTUNES : FORTUNES.filter((f) => f.cat === cat);
    let next = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && next === currentFortune) {
      next = pool[(pool.indexOf(currentFortune) + 1) % pool.length];
    }
    currentFortune = next;
    $('#ticket-serial').textContent = `NO. 2027-${1000 + Math.floor(Math.random() * 8999)}`;
    $('#fortune-kicker').textContent = next.kicker;
    $('#fortune-text').textContent = next.text;
    $('#fortune-vibe').textContent = next.vibe;
    $('#fortune-luck').textContent = next.luck;
  }

  function paintGoldFoil() {
    const rect = $('#scratch-stage').getBoundingClientRect();
    scratchW = Math.max(260, Math.round(rect.width));
    scratchH = Math.max(260, Math.round(rect.height));
    scratchCanvas.width = scratchW;
    scratchCanvas.height = scratchH;
    scratchCanvas.classList.remove('revealed');
    foilRevealed = false;
    $('#scratch-status').textContent = 'Scratch to reveal — 0%';
    $('#btn-reveal-all').classList.remove('hidden');

    const g = scratchCtx.createLinearGradient(0, 0, scratchW, scratchH);
    g.addColorStop(0, '#c89b44');
    g.addColorStop(0.28, '#f0d79a');
    g.addColorStop(0.55, '#c69135');
    g.addColorStop(0.82, '#edd291');
    g.addColorStop(1, '#b6832e');
    scratchCtx.globalCompositeOperation = 'source-over';
    scratchCtx.fillStyle = g;
    scratchCtx.fillRect(0, 0, scratchW, scratchH);

    scratchCtx.strokeStyle = 'rgba(255, 250, 232, 0.16)';
    scratchCtx.lineWidth = 1.5;
    for (let x = -scratchH; x < scratchW + scratchH; x += 14) {
      scratchCtx.beginPath();
      scratchCtx.moveTo(x, 0);
      scratchCtx.lineTo(x + scratchH, scratchH);
      scratchCtx.stroke();
    }

    scratchCtx.strokeStyle = 'rgba(54, 38, 12, 0.34)';
    scratchCtx.lineWidth = 1.5;
    scratchCtx.strokeRect(14, 14, scratchW - 28, scratchH - 28);

    scratchCtx.fillStyle = 'rgba(42, 28, 7, 0.85)';
    scratchCtx.textAlign = 'center';
    scratchCtx.font = '600 12px "JetBrains Mono", monospace';
    scratchCtx.fillText('SCRATCH TO REVEAL', scratchW / 2, scratchH / 2 - 14);
    scratchCtx.font = '500 22px "Fraunces", Georgia, serif';
    scratchCtx.fillText('Your 2027 Forecast', scratchW / 2, scratchH / 2 + 18);
  }

  function revealFortuneCompletely() {
    if (foilRevealed) return;
    foilRevealed = true;
    scratchCanvas.classList.add('revealed');
    $('#btn-reveal-all').classList.add('hidden');
    $('#scratch-status').textContent = 'Revealed — save as a Story card below';
    audio.playFanfare();
    const r = $('#scratch-stage').getBoundingClientRect();
    shootConfetti(r.left + r.width / 2, r.top + r.height / 2, 34);
  }

  function measureScratchProgress() {
    const data = scratchCtx.getImageData(0, 0, scratchW, scratchH).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total++;
      if (data[i] < 120) cleared++;
    }
    const pct = Math.min(100, Math.round((cleared / total) * 100));
    $('#scratch-status').textContent = `Scratch to reveal — ${pct}%`;
    if (pct >= 46) revealFortuneCompletely();
  }

  function scratchAt(cx, cy) {
    if (foilRevealed) return;
    const rect = scratchCanvas.getBoundingClientRect();
    const x = ((cx - rect.left) / rect.width) * scratchW;
    const y = ((cy - rect.top) / rect.height) * scratchH;
    scratchCtx.globalCompositeOperation = 'destination-out';
    scratchCtx.lineCap = 'round';
    scratchCtx.lineJoin = 'round';
    scratchCtx.lineWidth = 46;
    scratchCtx.beginPath();
    if (lastScratchPoint) {
      scratchCtx.moveTo(lastScratchPoint.x, lastScratchPoint.y);
      scratchCtx.lineTo(x, y);
      scratchCtx.stroke();
    } else {
      scratchCtx.arc(x, y, 25, 0, Math.PI * 2);
      scratchCtx.fill();
    }
    lastScratchPoint = { x, y };
    const now = performance.now();
    if (now - checkThrottle > 75) {
      checkThrottle = now;
      audio.playScratch();
      measureScratchProgress();
    }
  }

  scratchCanvas.addEventListener('pointerdown', (e) => {
    hasScratchedAny = true;
    isScratching = true;
    lastScratchPoint = null;
    scratchCanvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });
  scratchCanvas.addEventListener('pointermove', (e) => { if (isScratching) scratchAt(e.clientX, e.clientY); });
  const endScratch = () => { isScratching = false; lastScratchPoint = null; if (!foilRevealed) measureScratchProgress(); };
  scratchCanvas.addEventListener('pointerup', endScratch);
  scratchCanvas.addEventListener('pointercancel', endScratch);

  $('#btn-reveal-all').addEventListener('click', revealFortuneCompletely);
  $('#btn-new-fortune').addEventListener('click', () => {
    hasScratchedAny = false;
    pickFortune();
    paintGoldFoil();
    audio.playCardRiffle();
    showToast('New ticket ready');
  });

  document.querySelectorAll('#fortune-tabs .deck-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#fortune-tabs .deck-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeFortuneCat = tab.dataset.fcat;
      hasScratchedAny = false;
      pickFortune(activeFortuneCat);
      paintGoldFoil();
      audio.playCardRiffle();
    });
  });

  pickFortune('all');
  paintGoldFoil();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { if (!foilRevealed && !hasScratchedAny) paintGoldFoil(); });
  }

  /* ---------- Section 02: Release 2026 Ledger ---------- */
  const emberCanvas = $('#ember-canvas');
  const emberCtx = emberCanvas.getContext('2d');
  let embers = [];
  let emberAnimId = null;
  let burnCount = storage.get('ny2027_burn_count', 0);
  $('#burn-counter').textContent = `${burnCount} ${burnCount === 1 ? 'item' : 'items'} released`;

  const BURN_LINES = [
    ['Released into embers.', '2027 has no room reserved for that.'],
    ['Cleared from the slate.', 'You enter January lighter already.'],
    ['Left behind for good.', 'Carry forward only what sharpens you.'],
  ];

  document.querySelectorAll('.chip[data-burn]').forEach((chip) => {
    chip.addEventListener('click', () => {
      audio.playClick(1.1);
      $('#burn-input').value = chip.dataset.burn;
      $('#burn-input').focus();
    });
  });

  function animateEmbers() {
    emberCtx.clearRect(0, 0, emberCanvas.width, emberCanvas.height);
    for (let i = embers.length - 1; i >= 0; i--) {
      const e = embers[i];
      e.x += e.vx + Math.sin(e.y * 0.04) * 0.45;
      e.y += e.vy;
      e.life -= e.decay;
      if (e.life <= 0) { embers.splice(i, 1); continue; }
      emberCtx.globalAlpha = e.life;
      emberCtx.fillStyle = e.color;
      emberCtx.beginPath();
      emberCtx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      emberCtx.fill();
    }
    emberCtx.globalAlpha = 1;
    emberAnimId = embers.length > 0 ? requestAnimationFrame(animateEmbers) : null;
  }

  $('#btn-ignite').addEventListener('click', () => {
    const input = $('#burn-input');
    const text = input.value.trim();
    if (!text) { showToast('Write something or select a suggestion first'); input.focus(); return; }
    const card = $('#burn-card');
    const rect = card.getBoundingClientRect();
    emberCanvas.width = rect.width;
    emberCanvas.height = rect.height;

    card.classList.add('burning');
    $('#burn-card-content').classList.add('ash');
    audio.playWhoosh();
    embers = Array.from({ length: 85 }, () => ({
      x: Math.random() * rect.width,
      y: rect.height * (0.35 + Math.random() * 0.65),
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(1.5 + Math.random() * 3.8),
      r: 1.5 + Math.random() * 3.1,
      life: 1,
      decay: 0.008 + Math.random() * 0.011,
      color: Math.random() > 0.36 ? '#df8358' : '#f2dab0',
    }));
    if (!emberAnimId) animateEmbers();

    burnCount += 1;
    storage.set('ny2027_burn_count', burnCount);
    $('#burn-counter').textContent = `${burnCount} ${burnCount === 1 ? 'item' : 'items'} released`;
    const msg = BURN_LINES[burnCount % BURN_LINES.length];
    $('#burn-result-title').textContent = msg[0];
    $('#burn-result-sub').textContent = `"${text}" — ${msg[1]}`;

    setTimeout(() => {
      $('#burn-result').classList.remove('hidden');
      $('#btn-ignite').disabled = true;
      $('#btn-ignite').style.opacity = '0.45';
    }, 520);
  });

  $('#btn-burn-another').addEventListener('click', () => {
    audio.playCardRiffle();
    $('#burn-card').classList.remove('burning');
    $('#burn-card-content').classList.remove('ash');
    $('#burn-result').classList.add('hidden');
    $('#burn-input').value = '';
    $('#btn-ignite').disabled = false;
    $('#btn-ignite').style.opacity = '1';
    $('#burn-input').focus();
  });

  /* ---------- Section 03: Bespoke 2027 Greeting Card Creator ---------- */
  const TONE_NOTES = {
    warm: [
      'Wishing you a year defined by calm mornings, meaningful conversations, and milestones that genuinely feel like yours.',
      'May 2027 bring steady health, loyal company, and moments worth remembering long after December.',
      'Here is to a gentler pace, brighter mornings, and everything good quietly finding its way to you.',
    ],
    ambitious: [
      'May 2027 reward your conviction with sharper focus, bolder opportunities, and work you are proud to sign your name to.',
      'Wishing you a year of decisive action, compounding wins, and rooms that challenge you to rise higher.',
      'Here is to building deliberately, letting go of noise, and turning long-standing plans into real milestones.',
    ],
    gratitude: [
      'Thank you for being part of the year behind us. Wishing you a 2027 filled with peace, reciprocity, and good health.',
      'Grateful for the conversations, patience, and laughter that made 2026 lighter. Wishing you the very best in 2027.',
      'Some people make a year memorable simply by being in it. Wishing you warmth and clarity throughout 2027.',
    ],
    witty: [
      'May your 2027 flights depart on time, your unread emails stay below ten, and your coffee never arrive lukewarm.',
      'Wishing you fewer meetings that could have been emails and noticeably more Fridays worth celebrating.',
      'Here is to realistic resolutions, surprising upgrades, and pretending we had everything planned all along.',
    ],
  };

  let activeTone = 'warm';
  let noteIdx = 0;
  let activeAccent = 'gold';
  let activeWord = 'Clarity';
  const ACCENT_HEX = { gold: '#dfb971', copper: '#cf6f5e', sapphire: '#6aa8d6', emerald: '#52b788', amethyst: '#a288d6' };

  function syncGreetingCard() {
    const toVal = $('#card-to').value.trim();
    const customMsg = $('#card-message').value.trim();
    const sender = ($('#sender-name')?.value || '').trim() || fromParam || '';
    $('#greeting-to').textContent = toVal ? `Dear ${toVal},` : 'To someone worth celebrating,';
    $('#greeting-body').textContent = customMsg || TONE_NOTES[activeTone][noteIdx % TONE_NOTES[activeTone].length];
    $('#greeting-word-tag').textContent = `INTENTION: ${activeWord.toUpperCase()}`;
    $('#greeting-from').textContent = sender ? `Warmly, ${sender}` : 'With warm wishes';
  }

  document.querySelectorAll('#tone-tabs .deck-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#tone-tabs .deck-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeTone = tab.dataset.tone;
      $('#card-message').value = '';
      noteIdx = 0;
      audio.playCardRiffle();
      syncGreetingCard();
    });
  });

  $('#btn-shuffle-note').addEventListener('click', () => {
    noteIdx = (noteIdx + 1) % TONE_NOTES[activeTone].length;
    $('#card-message').value = '';
    audio.playCardRiffle();
    syncGreetingCard();
  });

  $('#card-to').addEventListener('input', syncGreetingCard);
  $('#card-message').addEventListener('input', syncGreetingCard);

  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      activeAccent = sw.dataset.accent;
      const pv = $('#greeting-preview');
      pv.className = `greeting-preview accent-${activeAccent}`;
      audio.playClick(1.15);
    });
  });

  /* ---------- Section 04: 5-Deck Minimal 2027 Bingo ---------- */
  const BINGO_DECKS = {
    main: {
      label: 'Ambition',
      items: ['Book the overdue trip', 'Protect morning focus', 'Negotiate higher value', 'Build three months cushion', 'FREE: Momentum', 'Say no without guilt', 'Finish one major project', 'Mentor someone new', 'Upgrade daily routine'],
    },
    career: {
      label: 'Career & Craft',
      items: ['Ship portfolio work', 'Speak on a panel', 'Learn a hard skill', 'Clean inbox zero', 'FREE: Mastery', 'Find a sharp mentor', 'Automate one chore', 'Take a real vacation', 'Close a flagship deal'],
    },
    travel: {
      label: 'Travel & Culture',
      items: ['New country stamp', 'Solo weekend away', 'Live concert night', 'Museum afternoon', 'FREE: Horizon', 'Learn 50 new phrases', 'Golden hour hike', 'Local food discovery', 'Analog photo roll'],
    },
    chaos: {
      label: 'Spontaneous',
      items: ['Last-minute flight', 'Unplanned dinner party', 'New haircut', 'Midnight street food', 'FREE: Plot Twist', 'Mute noisy group chat', 'Overdress for coffee', 'Zero-plan Sunday', 'Adopt a bold hobby'],
    },
    soft: {
      label: 'Balance',
      items: ['Consistent 8h sleep', 'Read 8 real books', 'Screen-free Sunday', 'Cook from scratch', 'FREE: Stillness', 'Daily evening walk', 'Keep plants thriving', 'Cancel plans kindly', 'Journal 30 days'],
    },
  };

  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  let activeDeck = 'main';
  let stampedMap = storage.get('ny2027_bingo_v2', { main: [4], career: [4], travel: [4], chaos: [4], soft: [4] });
  let hadBingoAlready = false;

  function getWinningIndices(stamped) {
    const winSet = new Set();
    for (const line of WIN_LINES) {
      if (line.every((i) => stamped.includes(i))) line.forEach((i) => winSet.add(i));
    }
    return winSet;
  }

  function renderBingo() {
    const grid = $('#bingo-grid');
    grid.innerHTML = '';
    const deck = BINGO_DECKS[activeDeck];
    const stamped = stampedMap[activeDeck] || [];
    const winSet = getWinningIndices(stamped);

    deck.items.forEach((text, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bingo-cell';
      if (stamped.includes(i)) btn.classList.add('stamped');
      if (winSet.has(i)) btn.classList.add('winning');
      btn.setAttribute('aria-pressed', String(stamped.includes(i)));

      const span = document.createElement('span');
      span.textContent = text;
      btn.appendChild(span);

      const stamp = document.createElement('span');
      stamp.className = 'bingo-stamp-mark';
      stamp.setAttribute('aria-hidden', 'true');
      stamp.textContent = '2027';
      btn.appendChild(stamp);

      btn.addEventListener('click', () => {
        const current = stampedMap[activeDeck] || [];
        const exists = current.indexOf(i);
        if (exists >= 0) current.splice(exists, 1);
        else { current.push(i); audio.playStamp(); }
        stampedMap[activeDeck] = current;
        storage.set('ny2027_bingo_v2', stampedMap);

        const nowWin = getWinningIndices(current).size > 0;
        if (nowWin && !hadBingoAlready) {
          showToast('Bingo — celebratory salvo launched');
          audio.playFanfare();
          launchSalvo(4);
        }
        hadBingoAlready = nowWin;
        renderBingo();
      });
      grid.appendChild(btn);
    });

    const status = $('#bingo-status');
    if (winSet.size > 0) {
      status.textContent = `${stamped.length} / 9 marked — Bingo achieved`;
      status.classList.add('win');
    } else {
      status.textContent = `${stamped.length} / 9 marked · Complete a line for a celebratory salvo`;
      status.classList.remove('win');
    }
  }

  document.querySelectorAll('#bingo .deck-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#bingo .deck-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeDeck = tab.dataset.deck;
      hadBingoAlready = getWinningIndices(stampedMap[activeDeck] || []).size > 0;
      audio.playCardRiffle();
      renderBingo();
    });
  });

  $('#btn-clear-bingo').addEventListener('click', () => {
    stampedMap[activeDeck] = [];
    hadBingoAlready = false;
    storage.set('ny2027_bingo_v2', stampedMap);
    audio.playClick(0.85);
    renderBingo();
    showToast('Board reset');
  });

  renderBingo();

  /* ---------- Section 05: Word of 2027 Selector ---------- */
  document.querySelectorAll('#word-grid .word-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('#word-grid .word-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      activeWord = card.dataset.word;
      const hue = card.dataset.hue;
      const blob1 = document.querySelector('.blob-1');
      if (blob1) blob1.style.background = `radial-gradient(circle, ${hue} 0%, transparent 70%)`;
      syncGreetingCard();
      audio.playChime(659.25, 0.06);
      setTimeout(() => audio.playChime(987.77, 0.045), 65);
      showToast(`2027 intention set to ${activeWord}`);
    });
  });

  /* ---------- High-Res Editorial PNG Exports ---------- */
  const exportCanvas = $('#export-canvas');
  const ex = exportCanvas.getContext('2d');

  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = w;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function downloadExport(filename, w = 1080, h = 1920) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
    audio.playShutter();
    showToast(`Saved ${w}x${h} card image`);
  }

  function paintEditorialCanvas(W, H, accent = '#dfb971') {
    exportCanvas.width = W;
    exportCanvas.height = H;
    const bg = ex.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0d101b');
    bg.addColorStop(0.55, '#07090f');
    bg.addColorStop(1, '#100c15');
    ex.fillStyle = bg;
    ex.fillRect(0, 0, W, H);

    const glow = ex.createRadialGradient(W * 0.8, H * 0.14, 30, W * 0.8, H * 0.14, W * 0.55);
    glow.addColorStop(0, accent + '30');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ex.fillStyle = glow;
    ex.fillRect(0, 0, W, H);

    ex.strokeStyle = accent + '70';
    ex.lineWidth = 2;
    ex.strokeRect(48, 48, W - 96, H - 96);
  }

  function getOwner() {
    return $('#sender-name').value.trim() || fromParam || '';
  }

  $('#btn-save-fortune-story').addEventListener('click', () => {
    const owner = getOwner();
    paintEditorialCanvas(1080, 1920, '#dfb971');

    ex.textAlign = 'center';
    ex.fillStyle = '#dfb971';
    ex.font = '500 26px "JetBrains Mono", monospace';
    ex.fillText(owner ? `WISHES FROM ${owner.toUpperCase()}  ·  2027` : 'NEW YEAR FORECAST  ·  2027', 540, 220);

    ex.fillStyle = '#f4f1ea';
    ex.font = '500 84px "Fraunces", Georgia, serif';
    ex.fillText(owner ? `${owner}'s` : 'My 2027', 540, 370);
    ex.fillStyle = '#f2dab0';
    ex.font = 'italic 400 76px "Fraunces", Georgia, serif';
    ex.fillText('Forecast Ticket', 540, 456);

    ex.fillStyle = '#f6f2ea';
    ex.beginPath();
    ex.roundRect(108, 600, 864, 720, 28);
    ex.fill();
    ex.strokeStyle = 'rgba(25,22,18,0.16)';
    ex.setLineDash([12, 10]);
    ex.lineWidth = 2.5;
    ex.strokeRect(148, 640, 784, 640);
    ex.setLineDash([]);

    ex.fillStyle = '#9e4b3c';
    ex.font = '600 24px "JetBrains Mono", monospace';
    ex.fillText(currentFortune.kicker, 540, 790);

    ex.fillStyle = '#191612';
    ex.font = '500 48px "Fraunces", Georgia, serif';
    wrapLines(ex, currentFortune.text, 690).forEach((line, idx) => ex.fillText(line, 540, 910 + idx * 66));

    ex.fillStyle = '#6e6559';
    ex.font = '500 24px "JetBrains Mono", monospace';
    ex.fillText(`THEME: ${currentFortune.vibe.toUpperCase()}   ·   FORECAST: ${currentFortune.luck}`, 540, 1210);

    ex.fillStyle = '#82889c';
    ex.font = '500 26px "JetBrains Mono", monospace';
    ex.fillText(window.location.host || 'new-year-wishes-with-prabhat.vercel.app', 540, 1660);

    downloadExport('2027-fortune-story.png', 1080, 1920);
  });

  $('#btn-download-greeting').addEventListener('click', () => {
    const accent = ACCENT_HEX[activeAccent] || '#dfb971';
    const toVal = $('#card-to').value.trim();
    const body = $('#card-message').value.trim() || TONE_NOTES[activeTone][noteIdx % TONE_NOTES[activeTone].length];
    const sender = getOwner();

    paintEditorialCanvas(1080, 1350, accent);
    ex.textAlign = 'left';
    ex.fillStyle = accent;
    ex.font = '500 22px "JetBrains Mono", monospace';
    ex.fillText('NEW YEAR’S NOTE  ·  2027', 112, 160);

    ex.fillStyle = '#c0c4d1';
    ex.font = 'italic 400 46px "Fraunces", Georgia, serif';
    ex.fillText(toVal ? `Dear ${toVal},` : 'To someone worth celebrating,', 112, 340);

    ex.fillStyle = '#f4f1ea';
    ex.font = '500 54px "Fraunces", Georgia, serif';
    wrapLines(ex, body, 856).forEach((ln, idx) => ex.fillText(ln, 112, 470 + idx * 78));

    ex.strokeStyle = 'rgba(255,255,255,0.14)';
    ex.lineWidth = 1.5;
    ex.beginPath();
    ex.moveTo(112, 1080);
    ex.lineTo(968, 1080);
    ex.stroke();

    ex.fillStyle = accent;
    ex.font = '500 22px "JetBrains Mono", monospace';
    ex.fillText(`INTENTION: ${activeWord.toUpperCase()}`, 112, 1140);

    ex.textAlign = 'right';
    ex.fillStyle = '#f4f1ea';
    ex.font = 'italic 400 38px "Fraunces", Georgia, serif';
    ex.fillText(sender ? `Warmly, ${sender}` : 'With warm wishes', 968, 1145);

    ex.textAlign = 'center';
    ex.fillStyle = '#82889c';
    ex.font = '500 20px "JetBrains Mono", monospace';
    ex.fillText(window.location.host || 'new-year-wishes-with-prabhat.vercel.app', 540, 1255);

    downloadExport('2027-greeting-card.png', 1080, 1350);
  });

  $('#btn-download-bingo').addEventListener('click', () => {
    const deck = BINGO_DECKS[activeDeck];
    const stamped = stampedMap[activeDeck] || [];
    const owner = getOwner();
    paintEditorialCanvas(1080, 1920, '#dfb971');

    ex.textAlign = 'center';
    ex.fillStyle = '#dfb971';
    ex.font = '500 24px "JetBrains Mono", monospace';
    ex.fillText(`2027 BINGO  ·  ${deck.label.toUpperCase()}`, 540, 200);

    ex.fillStyle = '#f4f1ea';
    ex.font = '500 84px "Fraunces", Georgia, serif';
    ex.fillText(owner ? `${owner}'s` : 'My 2027', 540, 326);
    ex.fillStyle = '#f2dab0';
    ex.font = 'italic 400 70px "Fraunces", Georgia, serif';
    ex.fillText('Year Ahead', 540, 408);

    const gridSize = 900;
    const startX = (1080 - gridSize) / 2;
    const startY = 540;
    const gap = 22;
    const cell = (gridSize - gap * 2) / 3;

    deck.items.forEach((label, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = startX + col * (cell + gap);
      const y = startY + row * (cell + gap);
      const isStamped = stamped.includes(i);

      ex.fillStyle = isStamped ? '#f2ece0' : 'rgba(255,255,255,0.05)';
      ex.beginPath();
      ex.roundRect(x, y, cell, cell, 22);
      ex.fill();
      ex.strokeStyle = isStamped ? '#dfb971' : 'rgba(255,255,255,0.14)';
      ex.lineWidth = isStamped ? 3 : 2;
      ex.stroke();

      ex.fillStyle = isStamped ? '#191612' : '#f4f1ea';
      ex.font = '600 27px "Plus Jakarta Sans", sans-serif';
      const lines = wrapLines(ex, label, cell - 46);
      const top = y + cell / 2 - ((lines.length - 1) * 34) / 2;
      lines.forEach((ln, li) => ex.fillText(ln, x + cell / 2, top + li * 34));
    });

    ex.fillStyle = '#82889c';
    ex.font = '500 26px "JetBrains Mono", monospace';
    ex.fillText(window.location.host || 'new-year-wishes-with-prabhat.vercel.app', 540, 1660);

    downloadExport(`2027-bingo-${activeDeck}.png`, 1080, 1920);
  });

  /* ---------- Toast & Share ---------- */
  let cheersCount = storage.get('ny2027_cheers', 0);
  $('#cheers-count').textContent = `${cheersCount} ${cheersCount === 1 ? 'toast' : 'toasts'} raised`;
  const TOAST_MSGS = [
    'To clarity, good health, and bold decisions in 2027.',
    'To meaningful work and unhurried evenings ahead.',
    'To loyal friendships and well-earned milestones.',
  ];

  $('#btn-cheers').addEventListener('click', () => {
    const stage = $('#clink-stage');
    stage.classList.remove('clinking');
    void stage.offsetWidth;
    stage.classList.add('clinking');
    audio.playClink();
    shootConfetti(window.innerWidth / 2, stage.getBoundingClientRect().top + 40, 32);
    cheersCount += 1;
    storage.set('ny2027_cheers', cheersCount);
    $('#cheers-count').textContent = `${cheersCount} ${cheersCount === 1 ? 'toast' : 'toasts'} raised`;
    $('#toast-message').textContent = TOAST_MSGS[cheersCount % TOAST_MSGS.length];
    setTimeout(() => stage.classList.remove('clinking'), 900);
  });

  const senderInput = $('#sender-name');
  function buildShareUrl() {
    const base = window.location.origin + window.location.pathname;
    const name = senderInput.value.trim();
    if (!name) return base;
    const url = new URL(base);
    url.searchParams.set('from', name);
    return url.toString();
  }
  function updateSharePreview() {
    $('#share-preview-url').textContent = buildShareUrl();
    syncGreetingCard();
  }
  senderInput.addEventListener('input', updateSharePreview);
  updateSharePreview();

  function getShareMessage() {
    const name = getOwner();
    const link = buildShareUrl();
    const intro = name ? `Happy New Year 2027 from ${name}.` : 'Happy New Year 2027.';
    return `${intro}\n\nExplore the interactive fireworks, fortune ticket, greeting card creator, and 2027 Bingo:\n${link}`;
  }

  $('#btn-copy-link').addEventListener('click', async () => {
    const link = buildShareUrl();
    try {
      await navigator.clipboard.writeText(link);
      audio.playClick(1.25);
      showToast('Link copied to clipboard');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('Link copied');
    }
  });

  $('#btn-whatsapp-share').addEventListener('click', () => {
    audio.playClick(1.15);
    window.open(`https://wa.me/?text=${encodeURIComponent(getShareMessage())}`, '_blank', 'noopener,noreferrer');
  });

  $('#btn-native-share').addEventListener('click', async () => {
    const link = buildShareUrl();
    const name = getOwner();
    if (navigator.share) {
      try {
        await navigator.share({
          title: name ? `New Year Wishes from ${name}` : 'Happy New Year 2027',
          text: name ? `${name} sent you an interactive New Year 2027 keepsake.` : 'An interactive New Year 2027 keepsake.',
          url: link,
        });
      } catch { /* cancelled */ }
    } else {
      try {
        await navigator.clipboard.writeText(link);
        showToast('Link copied for Instagram or messages');
      } catch {
        showToast('Copy the link above to share');
      }
    }
  });

  document.querySelectorAll('.chapter-link, .header-share-btn').forEach((el) => {
    el.addEventListener('click', () => audio.playClick(1.06));
  });
})();
