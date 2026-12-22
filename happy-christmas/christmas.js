/* EcrioniX Happy Christmas 2026 — Global Community Tree (Road to 1,000,000 Lights!)
 * Uses EcrioniX's existing Firebase Firestore project (`ecrionix`) for real live counts.
 * Zero login required, zero PII stored, honest counts (never faked), strict +1 increments.
 */
(function () {
  'use strict';

  const TARGET_LIGHTS = 1000000;
  const MAX_FREE_TAPS = 5;
  const TAP_COOLDOWN_MS = 280;
  const LS_PREFIX = 'ecrionix_xmas2026_';
  const STORAGE = {
    taps: LS_PREFIX + 'taps',
    shareBonus: LS_PREFIX + 'share_bonus',
    visited: LS_PREFIX + 'visited',
    name: LS_PREFIX + 'name',
    localLights: LS_PREFIX + 'local_lights',
    localVisits: LS_PREFIX + 'local_visits',
    localShares: LS_PREFIX + 'local_shares',
    localRecent: LS_PREFIX + 'local_recent'
  };

  const MILESTONES = [
    { count: 1,       label: 'First Spark',     badge: 'SPARK',    desc: 'The tree wakes up!' },
    { count: 100,     label: 'Fairy Lights',    badge: '100',      desc: 'Warm golden garland glows' },
    { count: 1000,    label: 'Ornaments',       badge: '1K',       desc: 'Baubles shimmer across branches' },
    { count: 10000,   label: 'Northern Lights', badge: '10K',      desc: 'Aurora sweeps the night sky' },
    { count: 100000,  label: 'Star Shower',     badge: '100K',     desc: 'Shooting stars & gift sparkles' },
    { count: 1000000, label: 'Santa Arrives!',  badge: '1M',       desc: 'Santa flies across the sky with fireworks!' }
  ];

  const BULB_COLORS = ['#fbbf24', '#fb7185', '#34d399', '#38bdf8', '#c084fc', '#f97316'];
  const GIFTS_WISHES = [
    'May your 2027 compile with zero errors, zero timing violations, and endless joy! 🎁',
    'Wishing you warm cocoa, bright mornings, and breakthroughs in everything you build! ☕',
    'May every wish you send today come back multiplied like a voltage tripler! ⚡✨',
    'Peace, good health, great friends, and a year where every bug turns into a feature! 🌟',
    'May your life stay bright, joyful, and full of magic — from all of us at EcrioniX! 🎄'
  ];

  // 55 bulb positions inside tiered Christmas tree SVG (viewBox 0 0 420 500)
  const BULBS = [
    // Tier 1 (top)
    [210, 114], [192, 134], [228, 134], [178, 156], [210, 152], [242, 156],
    // Tier 2
    [164, 184], [194, 180], [226, 180], [256, 184],
    [150, 212], [182, 206], [210, 214], [238, 206], [270, 212],
    // Tier 3
    [136, 242], [168, 236], [200, 244], [232, 236], [264, 242], [284, 248],
    [122, 274], [156, 268], [190, 276], [226, 268], [260, 274], [296, 278],
    // Tier 4
    [110, 308], [146, 302], [180, 310], [214, 302], [248, 308], [282, 304], [310, 310],
    [98, 342],  [134, 336], [170, 344], [208, 336], [244, 344], [280, 336], [318, 342],
    // Tier 5 (base)
    [88, 376],  [124, 370], [160, 378], [196, 370], [232, 378], [268, 370], [304, 376], [332, 378],
    [104, 398], [148, 400], [192, 398], [236, 400], [278, 398], [316, 400]
  ];

  const state = {
    lights: 0,
    visits: 0,
    shares: 0,
    recent: [],
    myTaps: 0,
    shareBonusLeft: 0,
    lastTapAt: 0,
    soundOn: true,
    previewSanta: false,
    santaLaunched: false,
    dbConnected: false,
    dbStatusText: 'Connecting to live tree…',
    myName: '',
    fromName: ''
  };

  let db = null;
  let statsRef = null;
  let audioCtx = null;
  let snowCanvas = null;
  let snowCtx = null;
  let snowflakes = [];
  let fireworks = [];

  /* ── Helpers ────────────────────────────────────────────────────────── */
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, String(v)); } catch (e) {} };
  const num = n => Number(n || 0).toLocaleString('en-US');

  function sanitizeName(raw) {
    return String(raw || '').replace(/[^a-zA-Z0-9 ._-]/g, '').trim().slice(0, 20);
  }

  function formatCompact(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(2) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return String(n);
  }

  /* ── Web Audio Chimes (zero external MP3!) ──────────────────────────── */
  function playChime(freq, dur, vol) {
    if (!state.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol || 0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + (dur || 0.42));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (dur || 0.42));
    } catch (e) {}
  }

  function playSparkChord(tapNum) {
    const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    playChime(notes[tapNum % notes.length], 0.45, 0.09);
  }

  function playSantaFanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      setTimeout(() => playChime(f, 0.7, 0.085), i * 110);
    });
  }

  /* ── Tree SVG Generation ────────────────────────────────────────────── */
  function buildTreeSVG() {
    const host = document.getElementById('xmas-tree-host');
    if (!host) return;
    const bulbsSvg = BULBS.map(([x, y], i) => {
      const col = BULB_COLORS[i % BULB_COLORS.length];
      return `<g class="tree-bulb" data-idx="${i}" data-col="${col}">
        <circle class="bulb-glow" cx="${x}" cy="${y}" r="13" fill="${col}" opacity="0"/>
        <circle class="bulb-core" cx="${x}" cy="${y}" r="4.8" fill="#334155" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
      </g>`;
    }).join('');

    host.innerHTML = `<svg id="xmas-tree-svg" viewBox="0 0 420 490" role="img" aria-label="Interactive Global Community Christmas Tree">
      <defs>
        <linearGradient id="treeG1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#166534"/><stop offset="100%" stop-color="#052e16"/></linearGradient>
        <linearGradient id="treeG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#15803d"/><stop offset="100%" stop-color="#064e3b"/></linearGradient>
        <radialGradient id="starGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/></radialGradient>
        <linearGradient id="trunkG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#451a03"/><stop offset="50%" stop-color="#78350f"/><stop offset="100%" stop-color="#451a03"/></linearGradient>
      </defs>
      <!-- Ground Snow Mound -->
      <ellipse cx="210" cy="456" rx="175" ry="26" fill="rgba(226,232,240,0.16)"/>
      <ellipse cx="210" cy="459" rx="150" ry="18" fill="rgba(248,250,252,0.22)"/>
      <!-- Trunk -->
      <rect x="186" y="405" width="48" height="48" rx="6" fill="url(#trunkG)"/>
      <!-- 5 Evergreen Tiers -->
      <polygon points="210,304 60,412 360,412" fill="url(#treeG1)" stroke="#14532d" stroke-width="2"/>
      <polygon points="210,248 76,356 344,356" fill="url(#treeG2)" stroke="#14532d" stroke-width="2"/>
      <polygon points="210,192 98,296 322,296" fill="url(#treeG1)" stroke="#14532d" stroke-width="2"/>
      <polygon points="210,136 124,234 296,234" fill="url(#treeG2)" stroke="#14532d" stroke-width="2"/>
      <polygon points="210,76 154,174 266,174" fill="url(#treeG1)" stroke="#166534" stroke-width="2"/>
      <!-- Golden Tinsel Garland (revealed at 1,000+) -->
      <g id="tree-tinsel" opacity="0.12" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round">
        <path d="M 164 158 Q 210 176 254 154"/>
        <path d="M 134 218 Q 210 246 286 214"/>
        <path d="M 106 282 Q 210 318 314 278"/>
        <path d="M 80 350 Q 210 392 340 344"/>
      </g>
      <!-- Bulbs -->
      ${bulbsSvg}
      <!-- Star Topper -->
      <g id="tree-star" transform="translate(210,66)">
        <circle class="star-halo" cx="0" cy="0" r="38" fill="url(#starGlow)" opacity="0.35"/>
        <polygon id="star-poly" points="0,-24 6.5,-8.5 23,-7 10.5,4 14.2,20.5 0,11.5 -14.2,20.5 -10.5,4 -23,-7 -6.5,-8.5" fill="#fde047" stroke="#f59e0b" stroke-width="1.6"/>
      </g>
      <!-- PCB Mini Gift Silhouette Under Tree -->
      <rect x="118" y="424" width="38" height="32" rx="4" fill="#be123c" stroke="#fda4af" stroke-width="1.2"/>
      <rect x="134" y="424" width="6" height="32" fill="#fde047"/><rect x="118" y="437" width="38" height="6" fill="#fde047"/>
      <rect x="260" y="428" width="42" height="28" rx="4" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.2"/>
      <rect x="278" y="428" width="6" height="28" fill="#fde047"/><rect x="260" y="439" width="42" height="6" fill="#fde047"/>
      <rect x="228" y="434" width="26" height="22" rx="3" fill="#15803d" stroke="#86efac" stroke-width="1.1"/>
      <rect x="239" y="434" width="4" height="22" fill="#fb7185"/>
    </svg>`;
  }

  function updateTreeGlow() {
    const effective = state.previewSanta ? TARGET_LIGHTS : state.lights;
    // Always light at least 1 bulb per click up to 55, scaled nicely toward 1M
    const litCount = effective >= TARGET_LIGHTS
      ? BULBS.length
      : effective === 0
        ? 0
        : Math.min(BULBS.length, Math.max(effective, Math.round((Math.log10(effective + 1) / 6) * BULBS.length)));

    document.querySelectorAll('.tree-bulb').forEach((g, i) => {
      const glow = g.querySelector('.bulb-glow');
      const core = g.querySelector('.bulb-core');
      const col = g.dataset.col;
      if (i < litCount) {
        glow.setAttribute('opacity', i % 2 === 0 ? '0.68' : '0.45');
        core.setAttribute('fill', col);
        g.classList.add('lit');
      } else {
        glow.setAttribute('opacity', '0');
        core.setAttribute('fill', '#334155');
        g.classList.remove('lit');
      }
    });

    const tinsel = document.getElementById('tree-tinsel');
    if (tinsel) tinsel.setAttribute('opacity', effective >= 1000 ? '0.88' : (effective >= 100 ? '0.35' : '0.12'));

    const halo = document.querySelector('#tree-star .star-halo');
    if (halo) halo.setAttribute('opacity', effective >= TARGET_LIGHTS ? '1' : effective >= 100 ? '0.7' : '0.35');

    document.body.classList.toggle('tier-aurora', effective >= 10000);
    document.body.classList.toggle('tier-stars', effective >= 100000);
    document.body.classList.toggle('tier-santa', effective >= TARGET_LIGHTS);

    const banner = document.getElementById('santa-sky-banner');
    if (banner) {
      if (state.previewSanta) {
        banner.style.display = 'flex';
        banner.textContent = 'PREVIEW MODE — This is what unlocks for everyone at 1,000,000 lights! Share to make it real!';
      } else if (state.lights >= TARGET_LIGHTS) {
        banner.style.display = 'flex';
        banner.textContent = 'HO HO HO! WE HIT 1,000,000 LIGHTS — SANTA HAS ARRIVED!';
      } else {
        banner.style.display = 'none';
      }
    }

    if (effective >= TARGET_LIGHTS && !state.santaLaunched) {
      state.santaLaunched = true;
      launchFireworksBurst(7);
      playSantaFanfare();
    } else if (effective < TARGET_LIGHTS) {
      state.santaLaunched = false;
    }
  }

  /* ── Snow + Fireworks Canvas ────────────────────────────────────────── */
  function initSnowCanvas() {
    snowCanvas = document.getElementById('snowCanvas');
    if (!snowCanvas) return;
    snowCtx = snowCanvas.getContext('2d');
    const resize = () => {
      snowCanvas.width = window.innerWidth;
      snowCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    snowflakes = Array.from({ length: 75 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.45 + Math.random() * 1.15,
      vx: -0.35 + Math.random() * 0.7,
      a: 0.35 + Math.random() * 0.55
    }));

    function frame() {
      if (!snowCtx) return;
      const w = snowCanvas.width, h = snowCanvas.height;
      snowCtx.clearRect(0, 0, w, h);
      const effective = state.previewSanta ? TARGET_LIGHTS : state.lights;

      // Snow
      for (let i = 0; i < snowflakes.length; i++) {
        const s = snowflakes[i];
        s.y += s.vy * (effective >= 100000 ? 1.45 : 1);
        s.x += s.vx + Math.sin(s.y * 0.015) * 0.35;
        if (s.y > h + 6) { s.y = -6; s.x = Math.random() * w; }
        if (s.x > w + 6) s.x = -6;
        if (s.x < -6) s.x = w + 6;
        snowCtx.fillStyle = `rgba(255,255,255,${s.a})`;
        snowCtx.beginPath();
        snowCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        snowCtx.fill();
      }

      // Fireworks particles
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const p = fireworks[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.life -= p.decay;
        if (p.life <= 0) { fireworks.splice(i, 1); continue; }
        snowCtx.fillStyle = p.color;
        snowCtx.globalAlpha = Math.max(0, p.life);
        snowCtx.beginPath();
        snowCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        snowCtx.fill();
        snowCtx.globalAlpha = 1;
      }

      // Periodic extra fireworks when Santa is flying!
      if (effective >= TARGET_LIGHTS && Math.random() < 0.03) {
        spawnBurst(Math.random() * w * 0.8 + w * 0.1, Math.random() * h * 0.38 + 40, 26);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function spawnBurst(cx, cy, count) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      const spd = 1.6 + Math.random() * 4.2;
      fireworks.push({
        x: cx, y: cy,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 0.8,
        r: 2 + Math.random() * 2.5,
        color: BULB_COLORS[Math.floor(Math.random() * BULB_COLORS.length)],
        life: 1, decay: 0.015 + Math.random() * 0.015
      });
    }
  }

  function launchFireworksBurst(n) {
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        spawnBurst(window.innerWidth * (0.15 + Math.random() * 0.7), window.innerHeight * (0.16 + Math.random() * 0.32), 28);
      }, i * 260);
    }
  }

  function floatSpark(text) {
    const el = document.createElement('div');
    el.className = 'spark-pop';
    el.textContent = text;
    el.style.left = (46 + Math.random() * 14) + '%';
    el.style.top = '48%';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  /* ── Countdown to Christmas 2026 ────────────────────────────────────── */
  function updateCountdown() {
    const el = document.getElementById('xmas-countdown');
    if (!el) return;
    const target = new Date('2026-12-25T00:00:00').getTime();
    const diff = target - Date.now();
    if (diff <= 0) {
      el.textContent = 'Merry Christmas! Keep lighting the tree!';
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.textContent = `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s until Christmas`;
  }

  /* ── Render Live Counters, Milestones & Recent Wall ─────────────────── */
  function renderUI() {
    const effective = state.previewSanta ? TARGET_LIGHTS : state.lights;
    const pct = Math.min(100, (effective / TARGET_LIGHTS) * 100);
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };

    set('stat-lights', num(state.lights));
    set('stat-visits', num(state.visits));
    set('stat-shares', num(state.shares));
    set('stat-left', num(Math.max(0, TARGET_LIGHTS - state.lights)));
    set('prog-pct', pct < 0.01 && effective > 0 ? '<0.01%' : pct.toFixed(pct >= 1 ? 1 : 2) + '%');
    set('db-status-chip', state.dbConnected ? 'LIVE GLOBAL DB' : state.dbStatusText);
    const chip = document.getElementById('db-status-chip');
    if (chip) chip.classList.toggle('online', state.dbConnected);

    const fill = document.getElementById('prog-fill');
    if (fill) fill.style.width = Math.max(effective > 0 ? 1.5 : 0, pct) + '%';

    const leftTaps = Math.max(0, MAX_FREE_TAPS - state.myTaps) + state.shareBonusLeft;
    const btn = document.getElementById('btn-light-tree');
    const tapHint = document.getElementById('tap-remaining');
    if (btn && tapHint) {
      if (leftTaps > 0) {
        btn.textContent = state.myTaps === 0 ? 'Light a Bulb on the Tree!' : `Light Another Bulb! (${leftTaps} left)`;
        tapHint.textContent = `You have ${leftTaps} spark${leftTaps === 1 ? '' : 's'} left. Share to earn +1 bonus spark!`;
      } else {
        btn.textContent = 'Share to Unlock +1 Bonus Spark!';
        tapHint.textContent = 'You lit all your bulbs! Share your personal link below so friends light the tree to 1,000,000!';
      }
    }

    // Milestones strip
    const mHost = document.getElementById('milestone-grid');
    if (mHost) {
      mHost.innerHTML = MILESTONES.map(ms => {
        const done = effective >= ms.count;
        return `<div class="ms-card ${done ? 'unlocked' : ''}">
          <div class="ms-badge">${done ? 'UNLOCKED' : ms.badge}</div>
          <div class="ms-lbl">${ms.label}</div>
          <div class="ms-desc">${ms.desc}</div>
        </div>`;
      }).join('');
    }

    // Recent lighters wall (XSS-safe via textContent!)
    const wall = document.getElementById('recent-wall');
    if (wall) {
      wall.textContent = '';
      if (!state.recent.length) {
        const em = document.createElement('span');
        em.className = 'recent-empty';
        em.textContent = 'Be the first to put your name on the Global Tree!';
        wall.appendChild(em);
      } else {
        state.recent.slice(0, 14).forEach(item => {
          const pill = document.createElement('span');
          pill.className = 'recent-pill';
          const dot = document.createElement('span');
          dot.className = 'r-dot';
          dot.style.background = /^#[0-9a-fA-F]{6}$/.test(item.color) ? item.color : '#fbbf24';
          const txt = document.createTextNode(sanitizeName(item.name) || 'Friend');
          pill.appendChild(dot);
          pill.appendChild(txt);
          wall.appendChild(pill);
        });
      }
    }

    // Personal share URL preview
    const urlEl = document.getElementById('my-share-url');
    if (urlEl) urlEl.value = buildShareUrl();

    const prevBtn = document.getElementById('btn-preview-santa');
    if (prevBtn) prevBtn.textContent = state.previewSanta ? 'Exit Santa Preview' : 'Preview 1M Santa Finale';

    updateTreeGlow();
  }

  function buildShareUrl() {
    const base = 'https://ecrionix.org/happy-christmas/';
    const nm = sanitizeName(state.myName);
    return nm ? `${base}?from=${encodeURIComponent(nm)}` : base;
  }

  function buildShareMessage() {
    const nm = sanitizeName(state.myName);
    const intro = nm ? `${nm} just lit a bulb on the Global Christmas Tree!` : `I just lit a bulb on the Global Christmas Tree!`;
    return `${intro}\nWe're at ${num(state.lights)} / 1,000,000 lights — if we hit 1 Million before Christmas, Santa flies across the sky!\nLight yours & pass it on:\n${buildShareUrl()}`;
  }

  /* ── Firestore Integration (Graceful Fallback) ──────────────────────── */
  let visitCounted = false;
  let dbFailed = false;

  function loadLocalFallback() {
    state.lights = parseInt(lsGet(STORAGE.localLights, '0'), 10) || 0;
    state.visits = parseInt(lsGet(STORAGE.localVisits, '0'), 10) || 0;
    state.shares = parseInt(lsGet(STORAGE.localShares, '0'), 10) || 0;
    try {
      const r = JSON.parse(lsGet(STORAGE.localRecent, '[]'));
      if (Array.isArray(r)) state.recent = r.slice(0, 14);
    } catch (e) {}
  }

  function saveLocalFallback() {
    lsSet(STORAGE.localLights, state.lights);
    lsSet(STORAGE.localVisits, state.visits);
    lsSet(STORAGE.localShares, state.shares);
    try { lsSet(STORAGE.localRecent, JSON.stringify(state.recent.slice(0, 14))); } catch (e) {}
  }

  function recordVisitOnce() {
    if (visitCounted) return;
    visitCounted = true;
    if (!lsGet(STORAGE.visited, '')) {
      lsSet(STORAGE.visited, '1');
      incField('visits');
    }
  }

  function initFirebase() {
    loadLocalFallback();
    if (typeof firebase === 'undefined' || !window.ECRIONIX_FB_CONFIG) {
      state.dbConnected = false;
      dbFailed = true;
      state.dbStatusText = 'OFFLINE / LOCAL MODE';
      recordVisitOnce();
      renderUI();
      return;
    }

    try {
      if (!firebase.apps.length) firebase.initializeApp(window.ECRIONIX_FB_CONFIG);
      db = firebase.firestore();
      statsRef = db.collection('christmas2026').doc('stats');

      statsRef.onSnapshot(snap => {
        if (dbFailed) return;
        state.dbConnected = true;
        if (snap.exists) {
          const d = snap.data() || {};
          state.lights = Number(d.lights || 0);
          state.visits = Number(d.visits || 0);
          state.shares = Number(d.shares || 0);
          saveLocalFallback();
        } else {
          // Document not created yet — keep 0 from global DB & initialize visit cleanly
          state.lights = 0;
          state.visits = 0;
          state.shares = 0;
        }
        recordVisitOnce();
        renderUI();
      }, err => {
        state.dbConnected = false;
        dbFailed = true;
        state.dbStatusText = 'LOCAL PREVIEW (DB RULES PENDING)';
        loadLocalFallback();
        recordVisitOnce();
        renderUI();
        console.warn('Christmas DB listener fallback:', err && err.code);
      });

      // Listen to recent lighters
      db.collection('christmas2026_recent')
        .orderBy('ts', 'desc')
        .limit(14)
        .onSnapshot(q => {
          if (dbFailed) return;
          state.recent = q.docs.map(d => d.data());
          saveLocalFallback();
          renderUI();
        }, () => {});
    } catch (e) {
      state.dbConnected = false;
      dbFailed = true;
      state.dbStatusText = 'LOCAL PREVIEW';
      loadLocalFallback();
      recordVisitOnce();
      renderUI();
    }
  }

  function incField(field) {
    // Immediate optimistic update + localStorage persistence (prevents reset/flash on reload)
    state[field] += 1;
    saveLocalFallback();
    if (state.dbConnected && !dbFailed && statsRef && typeof firebase !== 'undefined') {
      const payload = { updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
      payload[field] = firebase.firestore.FieldValue.increment(1);
      statsRef.set(payload, { merge: true }).catch(() => {
        state.dbConnected = false;
        dbFailed = true;
        state.dbStatusText = 'LOCAL PREVIEW (DB RULES PENDING)';
        renderUI();
      });
    }
  }

  function pushRecentLighter(name) {
    const clean = sanitizeName(name);
    if (!clean) return;
    const color = BULB_COLORS[Math.floor(Math.random() * BULB_COLORS.length)];
    // Show instantly in UI & persist locally
    state.recent = [{ name: clean, color }, ...state.recent.filter(r => r.name !== clean)].slice(0, 14);
    saveLocalFallback();
    if (state.dbConnected && !dbFailed && db && typeof firebase !== 'undefined') {
      db.collection('christmas2026_recent').add({
        name: clean,
        color,
        ts: firebase.firestore.FieldValue.serverTimestamp()
      }).catch(() => {});
    }
  }

  /* ── User Actions ───────────────────────────────────────────────────── */
  function lightTree() {
    const now = Date.now();
    if (now - state.lastTapAt < TAP_COOLDOWN_MS) return;
    state.lastTapAt = now;

    const leftFree = Math.max(0, MAX_FREE_TAPS - state.myTaps);
    if (leftFree <= 0 && state.shareBonusLeft <= 0) {
      const shareCard = document.getElementById('share-section');
      if (shareCard) shareCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      floatSpark('Share for +1!');
      return;
    }

    if (leftFree > 0) { state.myTaps += 1; lsSet(STORAGE.taps, state.myTaps); }
    else { state.shareBonusLeft -= 1; lsSet(STORAGE.shareBonus, state.shareBonusLeft); }

    const inp = document.getElementById('name-input');
    if (inp && inp.value.trim()) {
      state.myName = sanitizeName(inp.value);
      lsSet(STORAGE.name, state.myName);
      if (state.myTaps === 1 || state.shareBonusLeft >= 0) pushRecentLighter(state.myName);
    }

    incField('lights');

    playSparkChord(state.myTaps);
    spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.34, 22);
    floatSpark('+1 LIGHT!');
    renderUI();
  }

  function saveName() {
    const inp = document.getElementById('name-input');
    if (!inp) return;
    state.myName = sanitizeName(inp.value);
    lsSet(STORAGE.name, state.myName);
    renderUI();
    const toast = document.getElementById('share-toast');
    if (toast) {
      toast.textContent = state.myName ? `Personal link ready for ${state.myName}!` : 'Generic link ready!';
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2200);
    }
  }

  function awardShareBonus(channel) {
    incField('shares');
    // Award +1 bonus spark (capped sensibly so people don't farm infinitely without sharing)
    if (state.shareBonusLeft < 3) {
      state.shareBonusLeft += 1;
      lsSet(STORAGE.shareBonus, state.shareBonusLeft);
    }
    const toast = document.getElementById('share-toast');
    if (toast) {
      toast.textContent = `Shared via ${channel}! +1 Bonus Spark unlocked!`;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2800);
    }
    renderUI();
  }

  function shareWhatsApp() {
    const msg = encodeURIComponent(buildShareMessage());
    awardShareBonus('WhatsApp');
    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank', 'noopener');
  }

  function shareLinkedIn() {
    const url = encodeURIComponent(buildShareUrl());
    awardShareBonus('LinkedIn');
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener');
  }

  function copyShareLink() {
    const url = buildShareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    } else {
      const inp = document.getElementById('my-share-url');
      if (inp) { inp.select(); try { document.execCommand('copy'); } catch (e) {} }
    }
    awardShareBonus('Copy Link');
  }

  function openGift(idx) {
    const wish = GIFTS_WISHES[idx % GIFTS_WISHES.length];
    const out = document.getElementById('gift-wish-out');
    if (out) { out.textContent = wish; out.style.display = 'block'; }
    document.querySelectorAll('.gift-box').forEach((g, i) => g.classList.toggle('opened', i === idx));
    playChime(880, 0.5, 0.08);
    spawnBurst(window.innerWidth * 0.5, window.innerHeight * 0.62, 18);
  }

  function togglePreviewSanta() {
    state.previewSanta = !state.previewSanta;
    renderUI();
  }

  function toggleSound() {
    state.soundOn = !state.soundOn;
    const b = document.getElementById('btn-sound');
    if (b) b.textContent = state.soundOn ? 'Sound: ON' : 'Sound: OFF';
  }

  /* ── Init ───────────────────────────────────────────────────────────── */
  function init() {
    state.myTaps = parseInt(lsGet(STORAGE.taps, '0'), 10) || 0;
    state.shareBonusLeft = parseInt(lsGet(STORAGE.shareBonus, '0'), 10) || 0;
    state.myName = sanitizeName(lsGet(STORAGE.name, ''));

    const params = new URLSearchParams(window.location.search);
    const fromRaw = params.get('from');
    if (fromRaw) {
      state.fromName = sanitizeName(fromRaw);
      const fb = document.getElementById('from-banner');
      if (fb && state.fromName) {
        fb.textContent = '';
        const strong = document.createElement('strong');
        strong.textContent = state.fromName;
        fb.appendChild(strong);
        fb.appendChild(document.createTextNode(' sent you a Christmas spark! Light your bulb & help reach 1,000,000 to unlock Santa!'));
        fb.style.display = 'block';
      }
    }

    const inp = document.getElementById('name-input');
    if (inp && state.myName) inp.value = state.myName;

    buildTreeSVG();
    loadLocalFallback();
    initSnowCanvas();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    renderUI();
    initFirebase();
  }

  window.XmasTree = {
    lightTree,
    saveName,
    shareWhatsApp,
    shareLinkedIn,
    copyShareLink,
    openGift,
    togglePreviewSanta,
    toggleSound,
    getState: () => ({ ...state })
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
