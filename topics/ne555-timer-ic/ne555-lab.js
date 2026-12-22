/* ==========================================================================
   EcrioniX — NE555 Timer IC (8-Pin PDIP) Interactive Lab Engine
   1. 8-Pin PDIP Pinout Explorer (TI SLFS022I datasheet-accurate)
   2. 4-Layer Chip Teardown & X-Ray Die (25 Transistors, 2 Diodes, 15 Resistors)
   3. Live Dual-Trace Oscilloscope: Astable, Monostable (One-Shot Trigger) &
      Bistable (SR Latch) with real RC exponential charging between 1/3 & 2/3 VCC
   ========================================================================== */
(function () {
  'use strict';

  const PINS = {
    1: {
      name: 'GND', group: 'power',
      role: '0V Ground Reference',
      rating: '0 V common return for timing network & up to 200 mA load sink',
      desc: 'Reference ground for the three internal 5 kΩ resistors, comparators, SR flip-flop, discharge NPN transistor, and output stage.',
      tip: 'Place a 100 nF + 10 µF decoupling pair close between Pin 8 (VCC) and Pin 1 (GND) to suppress bipolar shoot-through spikes!'
    },
    2: {
      name: 'TRIG', group: 'timing',
      role: 'Trigger Input (Active < 1/3 VCC)',
      rating: 'Lower Comparator (−) input · typ I_trig ≈ 0.5 µA (bipolar)',
      desc: 'When voltage on Pin 2 drops BELOW 1/3 VCC, the lower comparator SETS the internal SR flip-flop → OUT (Pin 3) jumps HIGH and DISCH (Pin 7) turns OFF so C can charge.',
      tip: 'In Astable mode, tie Pin 2 directly to Pin 6 (THRES) so the cap bounces automatically between 1/3 and 2/3 VCC!'
    },
    3: {
      name: 'OUT', group: 'output',
      role: 'Push-Pull Output (±200 mA)',
      rating: 'Sources or sinks up to 200 mA · V_OH ≈ VCC − 1.3 to 1.7 V (bipolar)',
      desc: 'High-current totem-pole output stage capable of directly driving LEDs, piezo buzzers, small relays (add flyback diode!), or TTL/CMOS logic inputs.',
      tip: 'Because bipolar NE555 uses NPN Darlington pull-up, output HIGH stops ~1.5 V below VCC (CMOS LMC555 swings rail-to-rail!).'
    },
    4: {
      name: 'RESET', group: 'control',
      role: 'Active-LOW Master Reset',
      rating: 'Pull below ~0.7 V to override & force OUT LOW',
      desc: 'Immediately overrides TRIG and THRES to reset the SR flip-flop → OUT goes LOW and DISCH conducts to drain the timing capacitor.',
      tip: 'Never leave Pin 4 floating in noisy builds — always tie it straight to Pin 8 (VCC) if unused!'
    },
    5: {
      name: 'CONT', group: 'control',
      role: 'Control Voltage (2/3 VCC Node)',
      rating: 'Direct tap into internal 5k–5k–5k divider (~2/3 VCC)',
      desc: 'Lets an external voltage shift the upper comparator threshold (and lower threshold at half of V_CONT) — enabling PWM / FM modulation or VCO effects!',
      tip: 'When unused, bypass Pin 5 to GND with a 10 nF (0.01 µF) ceramic capacitor to block supply noise.'
    },
    6: {
      name: 'THRES', group: 'timing',
      role: 'Threshold Input (Active > 2/3 VCC)',
      rating: 'Upper Comparator (+) input · resets flip-flop above 2/3 VCC',
      desc: 'Monitors the rising exponential voltage on timing capacitor C. Once V_C exceeds 2/3 VCC, the upper comparator RESETS the SR flip-flop → OUT goes LOW and DISCH turns ON.',
      tip: 'Because both 1/3 and 2/3 thresholds scale with VCC, timing equations are remarkably independent of supply voltage!'
    },
    7: {
      name: 'DISCH', group: 'timing',
      role: 'Open-Collector Discharge Switch',
      rating: 'Internal NPN transistor pulling capacitor node to GND when OUT = LOW',
      desc: 'Sinks current from the external timing capacitor C through R2 (astable) or directly (monostable) whenever the internal flip-flop output Q_bar is HIGH.',
      tip: 'Connect R1 from VCC → Pin 7, and R2 from Pin 7 → Pins 2 & 6 for classic astable operation.'
    },
    8: {
      name: 'VCC', group: 'power',
      role: 'Positive Supply (+4.5 V to +16 V)',
      rating: 'TI SLFS022I recommended: 4.5 V to 16 V (max 18 V abs)',
      desc: 'Powers the three 5 kΩ resistors, comparators, flip-flop, and output driver. Bipolar NE555 draws ~3–10 mA quiescent depending on VCC.',
      tip: 'Running on 3.3 V? Classic NE555 won’t reliably operate — use CMOS TLC555 / LMC555 (down to 1.5 V–2 V)!'
    }
  };

  const DIE_BLOCKS = {
    divider: {
      title: 'Three 5 kΩ Resistor Divider (The Iconic Core)',
      detail: 'Three matched 5 kΩ resistors in series between VCC (Pin 8) and GND (Pin 1) establish exact ratiometric thresholds of 2/3 VCC (upper comparator + Pin 5 CONT) and 1/3 VCC (lower comparator). Fun myth-buster: marketing manager Art Fury picked "555" arbitrarily — matching three 5 kΩ resistors was a happy coincidence!'
    },
    cmp_u: {
      title: 'Upper Comparator — Threshold (THRES, Pin 6)',
      detail: 'Compares Pin 6 (V_C) against 2/3 VCC. As soon as V_C rises above 2/3 VCC, it drives the Reset (R) input of the internal SR flip-flop HIGH, snapping OUT LOW and turning on DISCH.'
    },
    cmp_l: {
      title: 'Lower Comparator — Trigger (TRIG, Pin 2)',
      detail: 'Compares Pin 2 against 1/3 VCC. Whenever Pin 2 falls below 1/3 VCC, it drives the Set (S) input of the internal SR flip-flop HIGH, turning OUT HIGH and releasing DISCH.'
    },
    srff: {
      title: 'SR Flip-Flop & Active-LOW Reset Override',
      detail: 'A classic bistable latch storing the timer state between comparator crossings. Pin 4 (RESET, active < ~0.7 V) asynchronously forces Q_bar HIGH (OUT LOW) regardless of TRIG or THRES.'
    },
    disch: {
      title: 'Discharge Open-Collector NPN Transistor (Pin 7)',
      detail: 'Driven by Q_bar of the SR flip-flop. When OUT = LOW, this transistor saturates to GND to rapidly drain the external timing capacitor C through R2 (astable) or directly (monostable).'
    },
    out: {
      title: '200 mA Push-Pull Output Stage (Pin 3)',
      detail: 'Inverted complementary bipolar output buffer (totem-pole) capable of sourcing or sinking up to 200 mA directly — enough for LEDs, buzzers, speakers (via coupling cap), or small relays!'
    }
  };

  const state = {
    selectedPin: 2,
    pinFilter: 'all',
    teardownLayer: 0,
    selectedBlock: 'divider',
    mode: 'astable', // 'astable' | 'monostable' | 'bistable'
    vcc: 9.0,
    r1K: 10,
    r2K: 47,
    cUf: 10,
    monoTriggered: false,
    monoTimer: 0,
    bistableQ: 0
  };

  let canvas, ctx;

  function selectPin(num) {
    const p = PINS[num];
    if (!p) return;
    state.selectedPin = num;
    document.querySelectorAll('.t-pin-hit').forEach(el => el.classList.toggle('active', Number(el.dataset.pin) === num));
    const host = document.getElementById('pin-inspector');
    if (!host) return;
    host.innerHTML = `
      <div class="pi-top">
        <span class="pi-num">PIN ${num}</span>
        <span class="pi-grp pi-g-${p.group}">${p.group.toUpperCase()}</span>
      </div>
      <div class="pi-name">${p.name}</div>
      <div class="pi-type">${p.role}</div>
      <div class="pi-row"><span>Rating:</span> <strong>${p.rating}</strong></div>
      <p class="pi-desc">${p.desc}</p>
      <div class="pi-tip"><strong>Lab Tip:</strong> ${p.tip}</div>
    `;
  }

  function filterPins(group) {
    state.pinFilter = group;
    document.querySelectorAll('.pin-flt-btn').forEach(b => b.classList.toggle('active', b.dataset.flt === group));
    document.querySelectorAll('.t-pin-hit').forEach(el => {
      const n = Number(el.dataset.pin);
      el.classList.toggle('dim', group !== 'all' && PINS[n].group !== group);
    });
  }

  function setTeardownLayer(val) {
    const layer = Math.max(0, Math.min(3, Number(val)));
    state.teardownLayer = layer;
    const sl = document.getElementById('teardown-slider');
    if (sl && Number(sl.value) !== layer) sl.value = String(layer);
    document.querySelectorAll('.td-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.layer) === layer));

    const pkg = document.getElementById('layer-package');
    const pkgMark = document.getElementById('pkg-markings');
    const lead = document.getElementById('layer-leadframe');
    const die = document.getElementById('layer-die');
    if (pkg && lead && die) {
      if (layer === 0) { pkg.style.opacity = '1'; if (pkgMark) pkgMark.style.opacity = '1'; lead.style.opacity = '0'; die.style.opacity = '0'; }
      else if (layer === 1) { pkg.style.opacity = '0.08'; if (pkgMark) pkgMark.style.opacity = '0'; lead.style.opacity = '1'; die.style.opacity = '0.2'; }
      else if (layer === 2) { pkg.style.opacity = '0.04'; if (pkgMark) pkgMark.style.opacity = '0'; lead.style.opacity = '0.35'; die.style.opacity = '1'; }
      else { pkg.style.opacity = '0.3'; if (pkgMark) pkgMark.style.opacity = '0'; lead.style.opacity = '0.9'; die.style.opacity = '0.98'; }
    }
    const msgs = [
      'Layer 1/4: Matte Black Epoxy 8-Pin PDIP Package (NE555P, ~9.5 × 6.35 mm, 2.54 mm pitch)',
      'Layer 2/4: Decapsulated! Copper/Silver Leadframe, Die Paddle & 8 Gold Bond Wires',
      'Layer 3/4: Conceptual Functional Floorplan (25 Transistors, 2 Diodes, 15 Resistors incl. 3× 5 kΩ!)',
      'Layer 4/4: Translucent X-Ray View — External Pins Aligned Over Comparators, Divider & Flip-Flop'
    ];
    const st = document.getElementById('teardown-status');
    if (st) st.textContent = msgs[layer];
  }

  function selectDieBlock(key) {
    const info = DIE_BLOCKS[key];
    if (!info) return;
    state.selectedBlock = key;
    document.querySelectorAll('.die-stage').forEach(el => el.classList.toggle('active', el.dataset.stage === key));
    const host = document.getElementById('die-inspector');
    if (host) host.innerHTML = `<div class="di-title">${info.title}</div><p class="di-text">${info.detail}</p>`;
  }

  /* ── Interactive Mode Calculator & Dual-Trace RC Scope ──────────────── */
  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    const r2Wrap = document.getElementById('wrap-r2');
    const cWrap = document.getElementById('wrap-c');
    const trigBar = document.getElementById('trig-action-bar');
    const btnTrig = document.getElementById('btn-trigger');
    const btnRst = document.getElementById('btn-reset-latch');
    if (r2Wrap) r2Wrap.style.display = mode === 'astable' ? 'block' : 'none';
    if (cWrap) cWrap.style.display = mode === 'bistable' ? 'none' : 'block';
    if (trigBar) trigBar.style.display = mode === 'astable' ? 'none' : 'flex';
    if (btnTrig) btnTrig.textContent = mode === 'monostable' ? 'Pulse TRIG (< 1/3 VCC)' : 'SET (TRIG < 1/3 VCC)';
    if (btnRst) btnRst.textContent = mode === 'monostable' ? 'Abort (RESET Pin 4 LOW)' : 'RESET (Pin 4 LOW)';
    state.monoTriggered = false;
    updateCalc();
  }

  function readSliders() {
    const g = id => document.getElementById(id);
    if (g('sl-vcc')) state.vcc = parseFloat(g('sl-vcc').value);
    if (g('sl-r1')) state.r1K = parseFloat(g('sl-r1').value);
    if (g('sl-r2')) state.r2K = parseFloat(g('sl-r2').value);
    if (g('sl-c')) state.cUf = parseFloat(g('sl-c').value);
    updateCalc();
  }

  function fireTrigger() {
    if (state.mode === 'monostable') {
      state.monoTriggered = true;
      state.monoTimer = 1;
    } else if (state.mode === 'bistable') {
      state.bistableQ = 1;
    }
    updateCalc();
  }

  function fireReset() {
    if (state.mode === 'monostable') {
      state.monoTriggered = false;
      state.monoTimer = 0;
    } else if (state.mode === 'bistable') {
      state.bistableQ = 0;
    }
    updateCalc();
  }

  function fmtTime(sec) {
    if (sec >= 1) return sec.toFixed(2) + ' s';
    if (sec >= 1e-3) return (sec * 1e3).toFixed(2) + ' ms';
    return (sec * 1e6).toFixed(1) + ' µs';
  }

  function computeMetrics() {
    const R1 = state.r1K * 1e3;
    const R2 = state.r2K * 1e3;
    const C = state.cUf * 1e-6;
    const tH = Math.LN2 * (R1 + R2) * C;
    const tL = Math.LN2 * R2 * C;
    const T = tH + tL;
    const freq = 1 / T;
    const duty = (tH / T) * 100;
    const tMono = Math.log(3) * R1 * C; // exact ln(3) ≈ 1.09861
    return { R1, R2, C, tH, tL, T, freq, duty, tMono };
  }

  function updateCalc() {
    const m = computeMetrics();
    const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    setTxt('val-vcc', state.vcc.toFixed(1) + ' V');
    setTxt('val-r1', state.r1K + ' kΩ');
    setTxt('val-r2', state.r2K + ' kΩ');
    setTxt('val-c', state.cUf + ' µF');
    setTxt('thr-hi', (state.vcc * 2 / 3).toFixed(2) + ' V');
    setTxt('thr-lo', (state.vcc / 3).toFixed(2) + ' V');

    if (state.mode === 'astable') {
      setTxt('kpi-1-k', 'Frequency');
      setTxt('kpi-1-v', m.freq >= 1000 ? (m.freq / 1000).toFixed(2) + ' kHz' : m.freq.toFixed(2) + ' Hz');
      setTxt('kpi-2-k', 't_HIGH');
      setTxt('kpi-2-v', fmtTime(m.tH));
      setTxt('kpi-3-k', 't_LOW');
      setTxt('kpi-3-v', fmtTime(m.tL));
      setTxt('kpi-4-k', 'Duty Cycle');
      setTxt('kpi-4-v', m.duty.toFixed(1) + '%');
      setTxt('mode-eq', `f = 1.44 / ((${state.r1K}k + 2×${state.r2K}k) × ${state.cUf}µF) ≈ ${m.freq >= 1000 ? (m.freq/1000).toFixed(2) + ' kHz' : m.freq.toFixed(2) + ' Hz'} · Duty > 50%`);
    } else if (state.mode === 'monostable') {
      setTxt('kpi-1-k', 'Pulse Width');
      setTxt('kpi-1-v', fmtTime(m.tMono));
      setTxt('kpi-2-k', '1/3 VCC');
      setTxt('kpi-2-v', (state.vcc / 3).toFixed(2) + ' V');
      setTxt('kpi-3-k', '2/3 VCC');
      setTxt('kpi-3-v', (state.vcc * 2 / 3).toFixed(2) + ' V');
      setTxt('kpi-4-k', 'OUT State');
      setTxt('kpi-4-v', state.monoTriggered ? 'HIGH (ON)' : 'LOW (IDLE)');
      setTxt('mode-eq', `t_pulse = ln(3) × R1 × C ≈ 1.1 × ${state.r1K}k × ${state.cUf}µF = ${fmtTime(m.tMono)}`);
    } else {
      setTxt('kpi-1-k', 'SR Output Q');
      setTxt('kpi-1-v', state.bistableQ ? 'HIGH (1)' : 'LOW (0)');
      setTxt('kpi-2-k', 'SET Thresh');
      setTxt('kpi-2-v', `< ${(state.vcc / 3).toFixed(2)} V`);
      setTxt('kpi-3-k', 'RST Thresh');
      setTxt('kpi-3-v', '< 0.70 V');
      setTxt('kpi-4-k', 'DISCH (Pin 7)');
      setTxt('kpi-4-v', state.bistableQ ? 'OPEN (OFF)' : 'GND (ON)');
      setTxt('mode-eq', 'Bistable Mode: No timing cap — Pin 2 sets OUT HIGH, Pin 4 resets OUT LOW!');
    }

    const led = document.getElementById('ne555-led');
    const srEl = document.getElementById('ne555-sr-status');
    const isHigh = state.mode === 'bistable' ? state.bistableQ === 1 : (state.mode === 'monostable' ? state.monoTriggered : true);
    if (led) led.classList.toggle('on', isHigh);
    if (srEl) {
      if (state.mode === 'astable') srEl.textContent = 'DISCH alternates automatically between 1/3 VCC & 2/3 VCC!';
      else if (state.mode === 'monostable') srEl.textContent = state.monoTriggered ? 'TRIGGERED: Q = 1 (OUT HIGH), DISCH OFF — Cap charging to 2/3 VCC!' : 'IDLE: Q = 0 (OUT LOW), DISCH ON — Holding Cap at 0 V';
      else srEl.textContent = state.bistableQ ? 'LATCHED HIGH: Q = 1 (OUT ≈ VCC − 1.5 V), DISCH OFF' : 'LATCHED LOW: Q = 0 (OUT ≈ 0 V), DISCH ON';
    }
  }

  let animStart = performance.now();
  function drawScope(now) {
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(220, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }

    const m = computeMetrics();
    const vcc = state.vcc;
    const vHi = vcc * 2 / 3;
    const vLo = vcc / 3;
    const vOutHi = Math.max(1.5, vcc - 1.5); // Bipolar NE555 typical drop

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#07101f';
    ctx.fillRect(0, 0, w, h);

    const padL = 40, padR = 14, padT = 22, padB = 22;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const toY = v => padT + ph - (v / vcc) * ph;

    // Grid
    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const x = padL + (i / 4) * pw;
      ctx.beginPath(); ctx.moveTo(x, padT); ctx.lineTo(x, padT + ph); ctx.stroke();
    }
    [0, vLo, vHi, vcc].forEach((val, idx) => {
      const y = toY(val);
      ctx.strokeStyle = (idx === 1 || idx === 2) ? 'rgba(251,191,36,0.45)' : 'rgba(148,163,184,0.18)';
      ctx.setLineDash((idx === 1 || idx === 2) ? [4, 4] : []);
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = (idx === 1 || idx === 2) ? '#fbbf24' : '#64748b';
      ctx.font = '9px JetBrains Mono, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(1) + 'V', padL - 5, y + 3);
    });

    const samples = 260;
    const vcArr = new Array(samples);
    const voArr = new Array(samples);
    const phase = ((now - animStart) / 1000) * Math.min(2.5, Math.max(0.4, m.freq * 0.5));

    if (state.mode === 'astable') {
      const tauCh = (m.R1 + m.R2) * m.C;
      const tauDis = m.R2 * m.C;
      const tTotal = 2 * m.T;
      const tOffset = (phase % 1) * m.T;
      for (let i = 0; i < samples; i++) {
        const t = ((i / (samples - 1)) * tTotal + tOffset) % m.T;
        if (t < m.tH) {
          voArr[i] = vOutHi;
          vcArr[i] = vcc - (vcc - vLo) * Math.exp(-t / tauCh);
        } else {
          voArr[i] = 0.2;
          vcArr[i] = vHi * Math.exp(-(t - m.tH) / tauDis);
        }
      }
      // Sync live LED with rightmost output sample!
      const led = document.getElementById('ne555-led');
      if (led) led.classList.toggle('on', voArr[samples - 1] > vcc * 0.5);
    } else if (state.mode === 'monostable') {
      const tau = m.R1 * m.C;
      for (let i = 0; i < samples; i++) {
        const frac = i / (samples - 1);
        if (!state.monoTriggered) {
          voArr[i] = 0.2;
          vcArr[i] = 0.0;
        } else if (frac < 0.12) {
          voArr[i] = 0.2;
          vcArr[i] = 0.0;
        } else {
          const t = (frac - 0.12) * (m.tMono * 1.45);
          if (t < m.tMono) {
            voArr[i] = vOutHi;
            vcArr[i] = vcc * (1 - Math.exp(-t / tau));
          } else {
            voArr[i] = 0.2;
            vcArr[i] = vHi * Math.exp(-(t - m.tMono) / (tau * 0.06));
          }
        }
      }
    } else {
      for (let i = 0; i < samples; i++) {
        voArr[i] = state.bistableQ ? vOutHi : 0.2;
        vcArr[i] = state.bistableQ ? vLo * 0.5 : vHi * 1.1;
      }
    }

    // Draw V_OUT (green/cyan square wave)
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    voArr.forEach((v, i) => {
      const x = padL + (i / (samples - 1)) * pw;
      const y = toY(v);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw V_C (bright blue exponential curve)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    vcArr.forEach((v, i) => {
      const x = padL + (i / (samples - 1)) * pw;
      const y = toY(Math.min(vcc, Math.max(0, v)));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Legend (responsive compact spacing on phones)
    const compact = w < 380;
    ctx.font = compact ? 'bold 8.5px JetBrains Mono, monospace' : 'bold 9.5px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#34d399'; ctx.fillText(compact ? '— V_OUT' : '— V_OUT (Pin 3)', padL, 14);
    ctx.fillStyle = '#38bdf8'; ctx.fillText(compact ? '— V_C' : '— V_C (Pins 2/6)', padL + (compact ? 60 : 106), 14);
    ctx.fillStyle = '#fbbf24'; ctx.fillText(compact ? '-- 1/3, 2/3 VCC' : '-- 1/3 & 2/3 VCC', padL + (compact ? 110 : 220), 14);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '9px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    const xLbl = state.mode === 'astable' ? `2 Cycles (${fmtTime(2 * m.T)})` : (state.mode === 'monostable' ? `One-Shot Window (${fmtTime(m.tMono * 1.45)})` : 'Static Bistable State');
    ctx.fillText(xLbl, padL + pw / 2, h - 6);

    ctx.restore();
    requestAnimationFrame(drawScope);
  }

  document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('ne555-canvas');
    if (canvas) ctx = canvas.getContext('2d');
    selectPin(2);
    setTeardownLayer(0);
    selectDieBlock('divider');
    setMode('astable');
    requestAnimationFrame(drawScope);

    window.NE555Lab = {
      selectPin,
      filterPins,
      setTeardownLayer,
      selectDieBlock,
      setMode,
      readSliders,
      fireTrigger,
      fireReset,
      getMetrics: computeMetrics,
      getState: () => ({ ...state })
    };
  });
})();
