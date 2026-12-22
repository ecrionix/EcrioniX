/* ==========================================================================
   EcrioniX — LM741 Op-Amp (8-Pin PDIP) Interactive Lab Engine
   1. 8-Pin PDIP Pinout Explorer (TI SNOSC25D datasheet-accurate)
   2. 4-Layer Chip Teardown & X-Ray Silicon Die (Conceptual ~20 BJTs + 30 pF)
   3. Real-Time Oscilloscope: Gain, GBW Roll-Off, ±(Vs-2V) Clipping &
      TRUE 0.5 V/µs Slew-Rate Limiting (Sine -> Triangle Wave!)
   ========================================================================== */
(function () {
  'use strict';

  const SR_MAX_V_PER_S = 0.5e6; // 0.5 V/µs = 500,000 V/s (TI SNOSC25D typ)
  const GBW_HZ = 1.0e6;         // 1 MHz Gain-Bandwidth Product typ
  const HEADROOM_V = 2.0;       // Typical non-rail-to-rail saturation drop (~±13 V on ±15 V)

  /* ── Official TI SNOSC25D 8-Pin PDIP Pinout ─────────────────────────── */
  const PINS = {
    1: {
      name: 'Offset Null', group: 'offset',
      type: 'Input Balance Trim',
      rating: 'Connect via 10 kΩ pot to Pin 5 (wiper to V−)',
      desc: 'Allows trimming out tiny manufacturing mismatches in the differential input transistor pair (Q1–Q4) so V_out sits cleanly at 0.000 V when both inputs are grounded.',
      tip: 'Leave Pin 1 and Pin 5 open (unconnected) if ~1–5 mV input offset is acceptable.'
    },
    2: {
      name: 'IN−', group: 'input',
      type: 'Inverting Input (−)',
      rating: 'Z_in ≈ 2 MΩ typ · I_bias ≈ 80 nA typ · ±15 V max diff (LM741C)',
      desc: 'Drives the inverting leg of the differential input stage. Signals applied here emerge at Pin 6 inverted by 180° relative to input phase.',
      tip: 'In closed-loop inverting/non-inverting circuits, negative feedback pins V(IN−) ≈ V(IN+) ("virtual short").'
    },
    3: {
      name: 'IN+', group: 'input',
      type: 'Non-Inverting Input (+)',
      rating: 'Z_in ≈ 2 MΩ typ · I_bias ≈ 80 nA typ · CMRR ≈ 90 dB typ',
      desc: 'Drives the non-inverting leg of the differential input pair. Output moves in the SAME phase as voltage on Pin 3.',
      tip: 'Never leave IN+ floating — a floating 80 nA bias path rails the output instantly!'
    },
    4: {
      name: 'V− (VEE)', group: 'power',
      type: 'Negative Supply Rail',
      rating: 'Dual ±5 V to ±15 V typical (±18 V max LM741C / ±22 V max LM741)',
      desc: 'Negative DC power supply for the internal current mirrors, gain stage, and lower push-pull output transistor.',
      tip: 'Classic beginner bug: connecting Pin 4 to GND expecting 0–5 V rail-to-rail output — LM741 stops ~2 V above V−!'
    },
    5: {
      name: 'Offset Null', group: 'offset',
      type: 'Input Balance Trim',
      rating: 'Connect via 10 kΩ pot to Pin 1 (wiper to V−)',
      desc: 'Second balance tap paired with Pin 1. Both connect directly to the emitter resistors of the active-load current mirror (Q5/Q6).',
      tip: 'TI SNOSC25D offset-null circuit: 10 kΩ potentiometer across Pins 1 & 5, wiper straight to Pin 4 (V−).'
    },
    6: {
      name: 'OUT', group: 'output',
      type: 'Class-AB Push-Pull Output',
      rating: '±13 V typ @ ±15 V (R_L=2 kΩ) · R_out ≈ 75 Ω · 25 mA short-circuit limit',
      desc: 'Buffered low-impedance output from complementary NPN/PNP pair with built-in short-circuit protection (unlike older LM709!).',
      tip: 'Driving speakers directly fails because 25 mA short-circuit limit clips heavy low-Ω loads!'
    },
    7: {
      name: 'V+ (VCC)', group: 'power',
      type: 'Positive Supply Rail',
      rating: 'Dual ±5 V to ±15 V typical (±18 V max LM741C / ±22 V max LM741)',
      desc: 'Positive DC power supply rail. Decouple Pin 7 and Pin 4 to GND with 100 nF ceramic capacitors close to the chip.',
      tip: 'Absolute max total supply (V+ − V−) is 36 V on commercial LM741C and 44 V on LM741/LM741A.'
    },
    8: {
      name: 'NC', group: 'output',
      type: 'No Connect (Floating)',
      rating: 'Internally unconnected',
      desc: 'Unused pin on the standard 8-pin PDIP package (no gold bond wire attached to the silicon die inside).',
      tip: 'Leave unconnected — safe for PCB routing clearance, never tie blindly to power rails.'
    }
  };

  /* ── Conceptual Silicon Die Subsystems (~20 BJTs + 11 R + 30 pF Cap) ── */
  const STAGES = {
    diff: {
      title: 'Differential Input Pair (Q1–Q4)',
      detail: 'Unique composite NPN-PNP input stage (high input impedance ≈ 2 MΩ, wide ±15 V / ±30 V differential protection, 80 nA typical bias current). Converts differential voltage (V+ − V−) into balanced differential current.'
    },
    mirror: {
      title: 'Active-Load Current Mirror (Q5–Q7) + Offset Null',
      detail: 'Converts differential currents from Q1–Q4 into a single-ended signal with very high dynamic resistance — providing huge gain in just one stage! Pins 1 & 5 tap Q5/Q6 emitters to trim input offset voltage.'
    },
    bias: {
      title: 'DC Bias Network & Widlar Current Sources (Q8–Q13)',
      detail: 'Sets stable, supply-independent quiescent currents (~10–20 µA for input stage, ~0.5–1 mA for gain stage) across ±5 V to ±18 V rails without external biasing resistors.'
    },
    vas: {
      title: 'High-Gain Voltage Amplifier Stage — VAS (Q15–Q17)',
      detail: 'Darlington-connected common-emitter gain stage delivering the bulk of LM741’s ~200,000 (106 dB) open-loop voltage gain. Drives the Miller compensation capacitor C1 directly.'
    },
    miller: {
      title: '30 pF On-Chip Miller Compensation Capacitor (C1)',
      detail: 'The single largest physical structure on the 1968 µA741 die! Uses the Miller effect to multiply 30 pF into a ~5 Hz dominant pole — guaranteeing unconditional unity-gain stability with zero external capacitors. Also sets Slew Rate: SR = I_bias / C1 ≈ 0.5 V/µs!'
    },
    out: {
      title: 'Class-AB Push-Pull Output & 25 mA Protection',
      detail: 'Complementary NPN/PNP output buffer lowers output impedance to ~75 Ω, sets Class-AB bias via V_BE multiplier to minimize crossover distortion, and clamps output current near 25 mA on a direct short circuit.'
    }
  };

  /* ── State ──────────────────────────────────────────────────────────── */
  const state = {
    selectedPin: 2,
    pinFilter: 'all',
    teardownLayer: 0,
    selectedStage: 'miller',
    topo: 'inverting', // 'inverting' | 'noninverting' | 'follower' | 'comparator'
    vinPk: 1.0,        // V peak
    freqHz: 1000,      // Hz
    rInK: 10,          // kΩ
    rFK: 47,           // kΩ
    vs: 15             // ±V
  };

  let canvas, ctx;

  function selectPin(num) {
    const p = PINS[num];
    if (!p) return;
    state.selectedPin = num;
    document.querySelectorAll('.op-pin-hit').forEach(el => {
      el.classList.toggle('active', Number(el.dataset.pin) === num);
    });
    const host = document.getElementById('pin-inspector');
    if (!host) return;
    host.innerHTML = `
      <div class="pi-top">
        <span class="pi-num">PIN ${num}</span>
        <span class="pi-grp pi-g-${p.group}">${p.group.toUpperCase()}</span>
      </div>
      <div class="pi-name">${p.name}</div>
      <div class="pi-type">${p.type}</div>
      <div class="pi-row"><span>Rating / Hookup:</span> <strong>${p.rating}</strong></div>
      <p class="pi-desc">${p.desc}</p>
      <div class="pi-tip"><strong>Lab Tip:</strong> ${p.tip}</div>
    `;
  }

  function filterPins(group) {
    state.pinFilter = group;
    document.querySelectorAll('.pin-flt-btn').forEach(b => b.classList.toggle('active', b.dataset.flt === group));
    document.querySelectorAll('.op-pin-hit').forEach(el => {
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
    const lead = document.getElementById('layer-leadframe');
    const die = document.getElementById('layer-die');
    if (pkg && lead && die) {
      if (layer === 0) { pkg.style.opacity = '1'; lead.style.opacity = '0'; die.style.opacity = '0'; }
      else if (layer === 1) { pkg.style.opacity = '0.08'; lead.style.opacity = '1'; die.style.opacity = '0.2'; }
      else if (layer === 2) { pkg.style.opacity = '0.04'; lead.style.opacity = '0.35'; die.style.opacity = '1'; }
      else { pkg.style.opacity = '0.3'; lead.style.opacity = '0.85'; die.style.opacity = '0.96'; }
    }
    const msgs = [
      'Layer 1/4: Matte Black Epoxy 8-Pin PDIP Package (LM741CN, ~9.5 × 6.35 mm, 2.54 mm pitch)',
      'Layer 2/4: Decapsulated! Copper/Silver Leadframe, Die Paddle & 7 Active Gold Bond Wires (Pin 8 = NC!)',
      'Layer 3/4: Conceptual Functional Floorplan (~20 BJTs, 11 Resistors & the Giant 30 pF Miller Capacitor!)',
      'Layer 4/4: Translucent X-Ray View — External Pins Aligned Over Internal Analog Stages'
    ];
    const st = document.getElementById('teardown-status');
    if (st) st.textContent = msgs[layer];
  }

  function selectStage(key) {
    const info = STAGES[key];
    if (!info) return;
    state.selectedStage = key;
    document.querySelectorAll('.die-stage').forEach(el => el.classList.toggle('active', el.dataset.stage === key));
    const host = document.getElementById('die-inspector');
    if (host) host.innerHTML = `<div class="di-title">${info.title}</div><p class="di-text">${info.detail}</p>`;
  }

  /* ── Real-Time Physics Oscilloscope ─────────────────────────────────── */
  function setTopo(topo) {
    state.topo = topo;
    document.querySelectorAll('.topo-btn').forEach(b => b.classList.toggle('active', b.dataset.topo === topo));
    const rfWrap = document.getElementById('wrap-rf');
    const rinWrap = document.getElementById('wrap-rin');
    if (rfWrap) rfWrap.style.opacity = (topo === 'follower' || topo === 'comparator') ? '0.4' : '1';
    if (rinWrap) rinWrap.style.opacity = (topo === 'follower' || topo === 'comparator') ? '0.4' : '1';
    updateScope();
  }

  function readSliders() {
    const g = id => document.getElementById(id);
    if (g('sl-vin')) state.vinPk = parseFloat(g('sl-vin').value);
    if (g('sl-freq')) state.freqHz = Math.round(Math.pow(10, parseFloat(g('sl-freq').value)));
    if (g('sl-rin')) state.rInK = parseFloat(g('sl-rin').value);
    if (g('sl-rf')) state.rFK = parseFloat(g('sl-rf').value);
    if (g('sl-vs')) state.vs = parseFloat(g('sl-vs').value);
    updateScope();
  }

  function computeMetrics() {
    const maxRail = Math.max(0.5, state.vs - HEADROOM_V);
    let idealGain = 1;
    let noiseGain = 1;
    let sign = 1;
    let eq = 'V_out = V_in';

    if (state.topo === 'inverting') {
      idealGain = state.rFK / state.rInK;
      noiseGain = 1 + idealGain;
      sign = -1;
      eq = `V_out = −(${state.rFK}/${state.rInK}) · V_in = −${idealGain.toFixed(2)} · V_in`;
    } else if (state.topo === 'noninverting') {
      idealGain = 1 + state.rFK / state.rInK;
      noiseGain = idealGain;
      sign = 1;
      eq = `V_out = (1 + ${state.rFK}/${state.rInK}) · V_in = +${idealGain.toFixed(2)} · V_in`;
    } else if (state.topo === 'follower') {
      idealGain = 1;
      noiseGain = 1;
      sign = 1;
      eq = 'V_out = +1.00 · V_in (Unity Buffer)';
    } else {
      idealGain = 200000;
      noiseGain = 1;
      sign = 1;
      eq = `V_out ≈ ±${maxRail.toFixed(1)} V (Open-Loop A_OL ≈ 200,000)`;
    }

    // Single-pole GBW roll-off: |A(f)| = idealGain / sqrt(1 + (f / f_bw)^2)
    const fBw = GBW_HZ / noiseGain;
    const gbwMag = state.topo === 'comparator'
      ? idealGain
      : idealGain / Math.sqrt(1 + Math.pow(state.freqHz / fBw, 2));
    const phaseLag = state.topo === 'comparator' ? 0 : Math.atan(state.freqHz / fBw);

    const vOutTargetPk = state.topo === 'comparator' ? maxRail : (state.vinPk * gbwMag);
    const reqSlewVus = (2 * Math.PI * state.freqHz * Math.min(vOutTargetPk, maxRail)) / 1e6;
    const fpbwHz = SR_MAX_V_PER_S / (2 * Math.PI * Math.max(0.1, Math.min(vOutTargetPk, maxRail)));

    return { maxRail, idealGain, noiseGain, sign, eq, fBw, gbwMag, phaseLag, vOutTargetPk, reqSlewVus, fpbwHz };
  }

  function updateScope() {
    const m = computeMetrics();
    const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };

    setTxt('val-vin', state.vinPk.toFixed(1) + ' V');
    setTxt('val-freq', state.freqHz >= 1000 ? (state.freqHz / 1000).toFixed(state.freqHz >= 10000 ? 0 : 1) + ' kHz' : state.freqHz + ' Hz');
    setTxt('val-rin', state.rInK + ' kΩ');
    setTxt('val-rf', state.rFK + ' kΩ');
    setTxt('val-vs', '±' + state.vs + ' V');

    setTxt('kpi-eq', m.eq);
    setTxt('kpi-gain', state.topo === 'comparator' ? '200k (106 dB)' : `${m.gbwMag.toFixed(2)}× (${(20 * Math.log10(Math.max(0.01, m.gbwMag))).toFixed(1)} dB)`);
    setTxt('kpi-bw', m.fBw >= 1000 ? (m.fBw / 1000).toFixed(1) + ' kHz' : Math.round(m.fBw) + ' Hz');
    setTxt('kpi-sr', `${m.reqSlewVus.toFixed(2)} V/µs`);
    setTxt('kpi-rail', `±${m.maxRail.toFixed(1)} V`);

    // Simulate 2 full cycles with exact slew-rate integration + rail clamping!
    const N = 320;
    const T = 1 / state.freqHz;
    const totalT = 2 * T;
    const dt = totalT / N;
    const maxDv = SR_MAX_V_PER_S * dt;

    const vinArr = new Array(N);
    const voutArr = new Array(N);
    let clipped = false;
    let slewLimited = false;

    const targetAt = (t) => {
      const vin = state.vinPk * Math.sin(2 * Math.PI * state.freqHz * t);
      if (state.topo === 'comparator') {
        return vin >= 0 ? m.maxRail : -m.maxRail;
      }
      const vRaw = m.sign * state.vinPk * m.gbwMag * Math.sin(2 * Math.PI * state.freqHz * t - m.phaseLag);
      return vRaw;
    };

    // Start settled on cycle 0 (pre-warm 1 cycle so slew limiter reaches steady-state triangle!)
    let y = Math.max(-m.maxRail, Math.min(m.maxRail, targetAt(-T)));
    for (let k = -N / 2; k < N; k++) {
      const t = k * dt;
      let tgt = targetAt(t);
      if (tgt > m.maxRail) { tgt = m.maxRail; if (k >= 0) clipped = true; }
      else if (tgt < -m.maxRail) { tgt = -m.maxRail; if (k >= 0) clipped = true; }

      const delta = tgt - y;
      if (Math.abs(delta) > maxDv) {
        y += Math.sign(delta) * maxDv;
        if (k >= 0) slewLimited = true;
      } else {
        y = tgt;
      }
      if (k >= 0) {
        vinArr[k] = state.vinPk * Math.sin(2 * Math.PI * state.freqHz * t);
        voutArr[k] = y;
      }
    }

    const gbwDropped = state.topo !== 'comparator' && state.freqHz > m.fBw * 0.9;
    const badge = document.getElementById('scope-status-badge');
    if (badge) {
      if (state.topo === 'comparator') {
        badge.className = 'scope-badge warn';
        badge.textContent = slewLimited ? 'COMPARATOR · SLEW-LIMITED EDGES' : 'SATURATED COMPARATOR (±Rail)';
      } else if (slewLimited && clipped) {
        badge.className = 'scope-badge err';
        badge.textContent = 'CLIPPED + SLEW-LIMITED!';
      } else if (slewLimited) {
        badge.className = 'scope-badge err';
        badge.textContent = 'SLEW-RATE LIMITED (0.5 V/µs → TRIANGLE WAVE!)';
      } else if (clipped) {
        badge.className = 'scope-badge warn';
        badge.textContent = `RAIL CLIPPED at ±${m.maxRail.toFixed(1)} V (Not Rail-to-Rail!)`;
      } else if (gbwDropped) {
        badge.className = 'scope-badge warn';
        badge.textContent = 'GBW ATTENUATED (Approaching 1 MHz Limit)';
      } else {
        badge.className = 'scope-badge ok';
        badge.textContent = 'CLEAN LINEAR AMPLIFICATION';
      }
    }

    const noteEl = document.getElementById('scope-physics-note');
    if (noteEl) {
      if (slewLimited) {
        noteEl.innerHTML = `<strong>Why it looks triangular:</strong> Desired slope is <code>${m.reqSlewVus.toFixed(2)} V/µs</code>, exceeding LM741's <code>0.50 V/µs</code> limit (set by internal <code>30 pF</code> Miller cap!). Full-power bandwidth here is <code>${(m.fpbwHz / 1000).toFixed(2)} kHz</code>.`;
      } else if (clipped) {
        noteEl.innerHTML = `<strong>Why the peaks flatten:</strong> Ideal output wants <code>±${m.vOutTargetPk.toFixed(1)} V</code>, but classic LM741 cannot swing within ~2 V of <code>±${state.vs} V</code> rails, clipping cleanly at <code>±${m.maxRail.toFixed(1)} V</code>.`;
      } else if (gbwDropped) {
        noteEl.innerHTML = `<strong>GBW Roll-Off Active:</strong> With noise gain <code>${m.noiseGain.toFixed(1)}×</code>, the −3 dB corner is <code>${(m.fBw / 1000).toFixed(1)} kHz</code>. Higher frequencies attenuate at −20 dB/decade.`;
      } else {
        noteEl.innerHTML = `Operating cleanly inside LM741’s linear region (slope <code>${m.reqSlewVus.toFixed(2)} V/µs &lt; 0.50 V/µs</code>, output within <code>±${m.maxRail.toFixed(1)} V</code>). Try pushing frequency past <strong>15 kHz</strong> or raising <strong>R_f</strong>!`;
      }
    }

    drawScope(vinArr, voutArr, m.maxRail, state.vs);
  }

  function drawScope(vinArr, voutArr, maxRail, vs) {
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(220, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#07101f';
    ctx.fillRect(0, 0, w, h);

    const padL = 42, padR = 14, padT = 22, padB = 24;
    const pw = w - padL - padR;
    const ph = h - padT - padB;
    const yMax = Math.max(vs, 6);
    const toX = i => padL + (i / (vinArr.length - 1)) * pw;
    const toY = v => padT + ph / 2 - (v / yMax) * (ph / 2);

    // Grid lines
    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const gx = padL + (g / 4) * pw;
      ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, padT + ph); ctx.stroke();
    }
    [-1, -0.5, 0, 0.5, 1].forEach(f => {
      const gy = padT + ph / 2 - f * (ph / 2);
      ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pw, gy); ctx.stroke();
      ctx.fillStyle = '#64748b';
      ctx.font = '9.5px JetBrains Mono, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${(f * yMax).toFixed(0)}V`, padL - 6, gy + 3);
    });

    // ±(Vs - 2V) saturation rail lines
    ctx.save();
    ctx.strokeStyle = 'rgba(244,63,94,0.55)';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    [maxRail, -maxRail].forEach(rv => {
      const ry = toY(rv);
      ctx.beginPath(); ctx.moveTo(padL, ry); ctx.lineTo(padL + pw, ry); ctx.stroke();
    });
    ctx.restore();

    // V_in (cyan)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    vinArr.forEach((v, i) => {
      const x = toX(i), y = toY(v);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // V_out (bright amber/green)
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.6;
    ctx.shadowColor = 'rgba(250,204,21,0.4)';
    ctx.shadowBlur = 5;
    ctx.beginPath();
    voutArr.forEach((v, i) => {
      const x = toX(i), y = toY(v);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Legend
    ctx.font = 'bold 10px JetBrains Mono, monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#38bdf8'; ctx.fillText('— V_in', padL, 14);
    ctx.fillStyle = '#facc15'; ctx.fillText('— V_out (LM741)', padL + 60, 14);
    ctx.fillStyle = '#fb7185'; ctx.fillText(`-- ±${maxRail.toFixed(1)}V Limit`, padL + 178, 14);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '9.5px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    const msTotal = (2 / state.freqHz) * 1000;
    const tLabel = msTotal < 1 ? `${(msTotal * 1000).toFixed(0)} µs (2 cycles)` : `${msTotal.toFixed(2)} ms (2 cycles)`;
    ctx.fillText(tLabel, padL + pw / 2, h - 7);

    ctx.restore();
  }

  document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('scope-canvas');
    if (canvas) ctx = canvas.getContext('2d');
    selectPin(2);
    setTeardownLayer(0);
    selectStage('miller');
    setTopo('inverting');
    window.addEventListener('resize', () => updateScope());

    window.LM741Lab = {
      selectPin,
      filterPins,
      setTeardownLayer,
      selectStage,
      setTopo,
      readSliders,
      getMetrics: computeMetrics,
      getState: () => ({ ...state })
    };
  });
})();
