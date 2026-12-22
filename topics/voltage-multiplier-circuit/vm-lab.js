/* EcrioniX Voltage Multiplier Interactive Lab Engine (vm-lab.js)
 * Real-time discrete capacitor charge-transfer simulation & animated SVG schematic
 * Topologies:
 *   - hw2: Half-Wave Voltage Doubler (Villard + Peak Detector) -> +2(Vp - Vd)
 *   - fw2: Full-Wave Voltage Doubler (Delon / Greinacher Bridge) -> +2(Vp - Vd), 2f ripple
 *   - tri: Pure-DC Voltage Tripler (+2Vp HW Doubler + -Vp Peak Rect) -> +3(Vp - Vd)
 *   - hw4: 4-Stage Cockcroft-Walton Quadrupler -> +4(Vp - Vd)
 */
(function () {
  'use strict';

  const TOPO_META = {
    hw2: {
      name: 'Half-Wave Voltage Doubler',
      short: 'HW Doubler (2×)',
      mult: 2,
      diodes: 2,
      caps: 2,
      rippleFreqMul: 1,
      vdcFormula: 'V_out ≈ 2 × (V_p − V_d)',
      capRating: 'C1 ≥ 1×Vp · C2 ≥ 2×Vp',
      pivRule: '≥ 2×Vp per diode',
      note: 'Classic Villard clamp (C1, D1) + peak detector (D2, C2). Referenced to GND, ripple at 1×f. Best for low-current bias or HV ladders.'
    },
    fw2: {
      name: 'Full-Wave Voltage Doubler',
      short: 'FW Doubler (2×)',
      mult: 2,
      diodes: 2,
      caps: 2,
      rippleFreqMul: 2,
      vdcFormula: 'V_out ≈ 2 × (V_p − V_d)',
      capRating: 'C1 ≥ 1×Vp · C2 ≥ 1×Vp',
      pivRule: '≥ 2×Vp per diode',
      note: 'Delon / Greinacher bridge: C1 charges on + half-cycle, C2 on − half-cycle. Ripple is 2×f with smaller load sag, and BOTH caps only need a 1×Vp rating!'
    },
    tri: {
      name: 'Pure-DC Voltage Tripler',
      short: 'Tripler (3×)',
      mult: 3,
      diodes: 3,
      caps: 3,
      rippleFreqMul: 1,
      vdcFormula: 'V_out = V(C2) − V(C3) ≈ 3 × (V_p − V_d)',
      capRating: 'C1 ≥ 1×Vp · C2 ≥ 2×Vp · C3 ≥ 1×Vp',
      pivRule: '≥ 2×Vp per diode',
      note: 'Combines a +2Vp half-wave doubler (C1, C2) with a −1Vp negative peak rectifier (C3). Pure DC between +OUT and −OUT with zero AC riding on your meter!'
    },
    hw4: {
      name: '4-Stage Cockcroft-Walton Quadrupler',
      short: 'Quadrupler (4×)',
      mult: 4,
      diodes: 4,
      caps: 4,
      rippleFreqMul: 1,
      vdcFormula: 'V_out = V(C2) + V(C4) ≈ 4 × (V_p − V_d)',
      capRating: 'C1 ≥ 1×Vp · C2, C3, C4 ≥ 2×Vp',
      pivRule: '≥ 2×Vp per diode',
      note: 'Two stacked Cockcroft-Walton stages (n = 2). Reaches 4×Vp easily at no load, but sag grows with n³ — watch the voltage drop when you raise I_load!'
    }
  };

  const DIODE_TYPES = {
    ideal:    { label: 'Ideal Diode (0.0 V)', vd: 0.0, pivMax: 9999, part: 'Ideal (textbook)' },
    schottky: { label: 'Schottky 1N5819 (0.3 V)', vd: 0.3, pivMax: 40, part: '1N5819 (40 V, 1 A)' },
    silicon:  { label: 'Silicon 1N4007 (0.7 V)', vd: 0.7, pivMax: 1000, part: '1N4007 (1000 V, 1 A)' }
  };

  const LAB_CHALLENGES = [
    {
      id: 'q1',
      prompt: 'A 12 V RMS transformer feeds a Silicon 1N4007 (0.7 V) Half-Wave Doubler with no load. What DC output voltage (V) will your multimeter read?',
      hint: 'First convert RMS to Peak: V_p = 12 × √2 ≈ 16.97 V. Then V_out = 2 × (V_p − 0.7 V).',
      answer: 2 * (12 * Math.SQRT2 - 0.7),
      tol: 0.5,
      unit: 'V',
      solution: 'V_p = 12 × 1.4142 = 16.97 V → V_out = 2 × (16.97 − 0.7) = 32.54 V DC (no load).'
    },
    {
      id: 'q2',
      prompt: 'You connect a 10 V RMS transformer to a 50 Hz mains step-down supply using a Full-Wave Voltage Doubler. What is the output ripple frequency (Hz)?',
      hint: 'In a Full-Wave Doubler, C1 charges on the positive half-cycle and C2 charges on the negative half-cycle.',
      answer: 100,
      tol: 1,
      unit: 'Hz',
      solution: 'Ripple frequency = 2 × f = 2 × 50 Hz = 100 Hz (half-wave multipliers ripple at 50 Hz).'
    },
    {
      id: 'q3',
      prompt: 'What is the minimum DC voltage rating (V) required for C2 in a Half-Wave Doubler fed by a 15 V RMS source (before safety margin)?',
      hint: 'C2 holds the doubled output voltage ≈ 2 × V_p = 2 × (15 × √2).',
      answer: 2 * 15 * Math.SQRT2,
      tol: 0.8,
      unit: 'V',
      solution: 'V_p = 15 × 1.4142 = 21.21 V → C2 sees 2 × V_p ≈ 42.43 V (buy at least a 63 V or 100 V electrolytic cap!).'
    },
    {
      id: 'q4',
      prompt: 'With a 9 V RMS source and Ideal diodes (0 V drop), what no-load DC output (V) does a Pure-DC Voltage Tripler produce?',
      hint: 'V_out = 3 × V_p = 3 × (9 × √2).',
      answer: 3 * 9 * Math.SQRT2,
      tol: 0.5,
      unit: 'V',
      solution: 'V_p = 9 × 1.4142 = 12.73 V → V_out = 3 × 12.73 = 38.18 V DC.'
    }
  ];

  const state = {
    topo: 'hw2',
    vrms: 12,
    freq: 50,
    diode: 'silicon',
    capUf: 100,
    loadMa: 0,
    playing: true,
    stepMode: 'auto', // 'auto' | 'neg' | 'pos'
    phase: 0,         // radians for animation
    steady: null,
    challengeIdx: 0
  };

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let lastFrame = 0;

  /* ── Exact Time-Domain Steady-State Physics Simulation ──────────────── */
  function simulateSteady(topo, vrms, freq, vd, capUf, loadMa) {
    const vp = vrms * Math.SQRT2;
    const C = capUf * 1e-6;
    const I = loadMa * 1e-3;
    const stepsPerCycle = 180;
    const cycles = loadMa === 0 ? 40 : 120;
    const dt = 1 / (freq * stepsPerCycle);
    const alpha = 0.38; // small-signal conduction relaxation to avoid stiffness overshoot

    const nCaps = TOPO_META[topo].caps;
    const vc = new Array(nCaps).fill(0);
    const histOut = [];
    const histIn = [];
    const histC1 = [];

    for (let k = 0; k < cycles * stepsPerCycle; k++) {
      const theta = (2 * Math.PI * (k % stepsPerCycle)) / stepsPerCycle;
      const vin = vp * Math.sin(theta);

      if (topo === 'fw2') {
        vc[0] = Math.max(0, vc[0] - (I * dt) / C);
        vc[1] = Math.max(0, vc[1] - (I * dt) / C);
        if (vin - vd > vc[0]) vc[0] += (vin - vd - vc[0]) * alpha;
        if (-vin - vd > vc[1]) vc[1] += (-vin - vd - vc[1]) * alpha;
      } else if (topo === 'hw2') {
        vc[1] = Math.max(0, vc[1] - (I * dt) / C);
        const dv1 = (-vin - vd) - vc[0];
        if (dv1 > 0) vc[0] += dv1 * alpha;
        const dv2 = (vin + vc[0] - vd) - vc[1];
        if (dv2 > 0) {
          const d = dv2 * alpha * 0.5;
          vc[1] += d;
          vc[0] = Math.max(0, vc[0] - d);
        }
      } else if (topo === 'tri') {
        // Upper HW doubler (C1, C2) + Lower negative peak rectifier (C3)
        // Load pulls I from both C2 (+OUT) and C3 (-OUT) in series!
        vc[1] = Math.max(0, vc[1] - (I * dt) / C);
        vc[2] = Math.max(0, vc[2] - (I * dt) / C);
        const dv1 = (-vin - vd) - vc[0];
        if (dv1 > 0) vc[0] += dv1 * alpha;
        const dv2 = (vin + vc[0] - vd) - vc[1];
        if (dv2 > 0) {
          const d = dv2 * alpha * 0.5;
          vc[1] += d;
          vc[0] = Math.max(0, vc[0] - d);
        }
        // D3 conducts on negative half cycle to charge C3 to +(Vp - Vd) (node N3 = -vc[2])
        const dv3 = (-vin - vd) - vc[2];
        if (dv3 > 0) vc[2] += dv3 * alpha;
      } else if (topo === 'hw4') {
        // 4-stage Cockcroft-Walton: C2 & C4 form DC column supplying load I
        vc[1] = Math.max(0, vc[1] - (I * dt) / C);
        vc[3] = Math.max(0, vc[3] - (I * dt) / C);
        // D1: GND -> N1 (charges C1 on neg half)
        const dv1 = (-vin - vd) - vc[0];
        if (dv1 > 0) vc[0] += dv1 * alpha;
        // D2: N1 -> N2 (charges C2 from Vin + C1)
        const dv2 = (vin + vc[0] - vd) - vc[1];
        if (dv2 > 0) {
          const d = dv2 * alpha * 0.5;
          vc[1] += d;
          vc[0] = Math.max(0, vc[0] - d);
        }
        // D3: N2 -> N3 (charges C3 in series with C1 when N2 > Vin + C1 + C3)
        const dv3 = (vc[1] - vd) - (vin + vc[0] + vc[2]);
        if (dv3 > 0) {
          const d = dv3 * alpha * 0.5;
          vc[2] += d;
          vc[1] = Math.max(0, vc[1] - d * 0.5);
          vc[0] = Math.max(0, vc[0] - d * 0.5);
        }
        // D4: N3 -> N4 (charges C4 on top of C2 from Vin + C1 + C3)
        const dv4 = (vin + vc[0] + vc[2] - vd) - (vc[1] + vc[3]);
        if (dv4 > 0) {
          const d = dv4 * alpha * 0.5;
          vc[3] += d;
          vc[2] = Math.max(0, vc[2] - d * 0.5);
          vc[0] = Math.max(0, vc[0] - d * 0.5);
        }
      }

      if (k >= (cycles - 3) * stepsPerCycle) {
        let vout = 0;
        if (topo === 'hw2') vout = vc[1];
        else if (topo === 'fw2') vout = vc[0] + vc[1];
        else if (topo === 'tri') vout = vc[1] + vc[2];
        else vout = vc[1] + vc[3];
        histOut.push(vout);
        histIn.push(vin);
        histC1.push(vc[0]);
      }
    }

    let sum = 0, mx = -1e9, mn = 1e9;
    for (let i = 0; i < histOut.length; i++) {
      const v = histOut[i];
      sum += v;
      if (v > mx) mx = v;
      if (v < mn) mn = v;
    }
    const vAvg = sum / histOut.length;
    const vRip = Math.max(0, mx - mn);
    const vIdeal = Math.max(0, TOPO_META[topo].mult * vp);
    const vOc = Math.max(0, TOPO_META[topo].mult * (vp - vd));
    const vSag = Math.max(0, vOc - vAvg);
    const diodePiv = 2 * vp;
    const rLoad = I > 0 ? vAvg / I : Infinity;

    return {
      vp,
      vc: vc.map(v => Math.max(0, v)),
      vIdeal,
      vOc,
      vAvg,
      vMax: mx,
      vMin: mn,
      vRip,
      vSag,
      diodePiv,
      ripFreq: freq * TOPO_META[topo].rippleFreqMul,
      rLoad,
      histOut,
      histIn,
      histC1
    };
  }

  /* ── SVG Dynamic Circuit Renderer (4 Clean Topologies) ──────────────── */
  function renderSchematic() {
    const host = document.getElementById('vm-schematic-host');
    if (!host || !state.steady) return;
    const s = state.steady;
    const isPos = state.stepMode === 'pos' ? true : (state.stepMode === 'neg' ? false : Math.sin(state.phase) >= 0);
    const halfCls = isPos ? 'pos' : 'neg';
    const dOn = '#34d399';
    const dOff = '#475569';
    const wireOn = '#38bdf8';
    const wireDim = '#334155';
    const capTxt = idx => (s.vc[idx] || 0).toFixed(1) + ' V';

    function diodeH(x, y, dir, label, active) {
      // dir: 1 = points right, -1 = points left
      const c = active ? dOn : dOff;
      const tri = dir === 1
        ? `${x - 9},${y - 8} ${x - 9},${y + 8} ${x + 8},${y}`
        : `${x + 9},${y - 8} ${x + 9},${y + 8} ${x - 8},${y}`;
      const barX = dir === 1 ? x + 8 : x - 8;
      return `
        <g>
          ${active ? `<circle cx="${x}" cy="${y}" r="14" fill="rgba(52,211,153,0.18)"/>` : ''}
          <polygon points="${tri}" fill="${active ? '#10b981' : '#1e293b'}" stroke="${c}" stroke-width="1.8"/>
          <line x1="${barX}" y1="${y - 9}" x2="${barX}" y2="${y + 9}" stroke="${c}" stroke-width="2.2"/>
          <text x="${x}" y="${y - 14}" text-anchor="middle" fill="${active ? '#6ee7b7' : '#94a3b8'}" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700">${label}</text>
          <text x="${x}" y="${y + 20}" text-anchor="middle" fill="${active ? '#34d399' : '#64748b'}" font-family="JetBrains Mono,monospace" font-size="7.5" font-weight="700">${active ? 'ON' : 'OFF'}</text>
        </g>`;
    }

    function diodeV(x, y, dir, label, active, lblSide) {
      // dir: 1 = points down, -1 = points up
      const c = active ? dOn : dOff;
      const tri = dir === 1
        ? `${x - 8},${y - 9} ${x + 8},${y - 9} ${x},${y + 8}`
        : `${x - 8},${y + 9} ${x + 8},${y + 9} ${x},${y - 8}`;
      const barY = dir === 1 ? y + 8 : y - 8;
      const lx = lblSide === 'left' ? x - 14 : x + 14;
      const anchor = lblSide === 'left' ? 'end' : 'start';
      return `
        <g>
          ${active ? `<circle cx="${x}" cy="${y}" r="14" fill="rgba(52,211,153,0.18)"/>` : ''}
          <polygon points="${tri}" fill="${active ? '#10b981' : '#1e293b'}" stroke="${c}" stroke-width="1.8"/>
          <line x1="${x - 9}" y1="${barY}" x2="${x + 9}" y2="${barY}" stroke="${c}" stroke-width="2.2"/>
          <text x="${lx}" y="${y - 2}" text-anchor="${anchor}" fill="${active ? '#6ee7b7' : '#94a3b8'}" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700">${label}</text>
          <text x="${lx}" y="${y + 9}" text-anchor="${anchor}" fill="${active ? '#34d399' : '#64748b'}" font-family="JetBrains Mono,monospace" font-size="7.4" font-weight="700">${active ? 'ON' : 'OFF'}</text>
        </g>`;
    }

    function capH(x, y, label, volt, polLeft) {
      return `
        <g>
          <line x1="${x - 4}" y1="${y - 14}" x2="${x - 4}" y2="${y + 14}" stroke="#fbbf24" stroke-width="3"/>
          <line x1="${x + 4}" y1="${y - 14}" x2="${x + 4}" y2="${y + 14}" stroke="#fbbf24" stroke-width="3"/>
          <text x="${polLeft === '+' ? x - 12 : x + 12}" y="${y - 10}" text-anchor="middle" fill="#fb7185" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">+</text>
          <text x="${x}" y="${y - 20}" text-anchor="middle" fill="#fde68a" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700">${label}</text>
          <rect x="${x - 24}" y="${y + 19}" width="48" height="16" rx="4" fill="#0f2940" stroke="#38bdf8" stroke-width="1"/>
          <text x="${x}" y="${y + 30}" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono,monospace" font-size="8.2" font-weight="700">${volt}</text>
        </g>`;
    }

    function capV(x, y, label, volt, polTop, lblSide) {
      const lx = lblSide === 'left' ? x - 19 : x + 19;
      const anchor = lblSide === 'left' ? 'end' : 'start';
      return `
        <g>
          <line x1="${x - 14}" y1="${y - 4}" x2="${x + 14}" y2="${y - 4}" stroke="#fbbf24" stroke-width="3"/>
          <line x1="${x - 14}" y1="${y + 4}" x2="${x + 14}" y2="${y + 4}" stroke="#fbbf24" stroke-width="3"/>
          <text x="${x - 18}" y="${polTop ? y - 6 : y + 14}" text-anchor="end" fill="#fb7185" font-family="JetBrains Mono,monospace" font-size="9" font-weight="800">+</text>
          <text x="${lx}" y="${y - 2}" text-anchor="${anchor}" fill="#fde68a" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700">${label}</text>
          <text x="${lx}" y="${y + 10}" text-anchor="${anchor}" fill="#7dd3fc" font-family="JetBrains Mono,monospace" font-size="8.2" font-weight="700">${volt}</text>
        </g>`;
    }

    function acSource(x, y) {
      const col = isPos ? '#f87171' : '#38bdf8';
      const signTop = isPos ? '+' : '−';
      const signBot = isPos ? '−' : '+';
      return `
        <g>
          <circle cx="${x}" cy="${y}" r="24" fill="#0f172a" stroke="${col}" stroke-width="2.2"/>
          <path d="M ${x - 13} ${y} Q ${x - 6.5} ${y - 12} ${x} ${y} T ${x + 13} ${y}" fill="none" stroke="${col}" stroke-width="2"/>
          <rect x="${x - 31}" y="${y - 44}" width="62" height="15" rx="4" fill="#0b1220"/>
          <text x="${x}" y="${y - 33}" text-anchor="middle" fill="${col}" font-family="JetBrains Mono,monospace" font-size="10.2" font-weight="800">${signTop} ${s.vp.toFixed(1)}V</text>
          <text x="${x - 30}" y="${y - 3}" text-anchor="end" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8.6" font-weight="700">${state.freq} Hz</text>
          <text x="${x - 30}" y="${y + 9}" text-anchor="end" fill="#64748b" font-family="JetBrains Mono,monospace" font-size="7.6">${state.vrms}V RMS</text>
          <rect x="${x - 9}" y="${y + 26}" width="18" height="12" rx="3" fill="#0b1220"/>
          <text x="${x}" y="${y + 35}" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="800">${signBot}</text>
        </g>`;
    }

    const cycleBadge = isPos
      ? `<rect x="468" y="10" width="218" height="24" rx="12" fill="rgba(248,113,113,0.16)" stroke="#f87171" stroke-width="1.2"/><text x="577" y="26" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="800">POSITIVE HALF-CYCLE (+Vp)</text>`
      : `<rect x="468" y="10" width="218" height="24" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.2"/><text x="577" y="26" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="800">NEGATIVE HALF-CYCLE (−Vp)</text>`;

    let body = '';
    if (state.topo === 'hw2') {
      const d1On = !isPos, d2On = isPos;
      body = `
        <text x="18" y="26" fill="#34d399" font-family="Outfit,sans-serif" font-size="13" font-weight="800">Half-Wave Doubler — Villard Clamp + Peak Detector</text>
        <!-- AC wires -->
        <line x1="86" y1="88" x2="86" y2="112" stroke="${wireOn}" stroke-width="2"/>
        <line x1="86" y1="160" x2="86" y2="210" stroke="#64748b" stroke-width="2"/>
        <line x1="86" y1="210" x2="620" y2="210" stroke="#64748b" stroke-width="2"/>
        <text x="625" y="213" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="9" font-weight="700">GND (0V)</text>
        <!-- Top rail through C1 and D2 -->
        <line x1="86" y1="88" x2="206" y2="88" stroke="${d2On ? wireOn : wireDim}" stroke-width="2.2"/>
        <line x1="214" y1="88" x2="365" y2="88" stroke="${d2On ? wireOn : wireDim}" stroke-width="2.2"/>
        <line x1="382" y1="88" x2="610" y2="88" stroke="${d2On ? dOn : wireDim}" stroke-width="2.2"/>
        <!-- D1 branch (GND -> N1) -->
        <line x1="295" y1="88" x2="295" y2="138" stroke="${d1On ? dOn : wireDim}" stroke-width="2.2"/>
        <line x1="295" y1="158" x2="295" y2="210" stroke="${d1On ? dOn : wireDim}" stroke-width="2.2"/>
        <circle cx="295" cy="88" r="3.5" fill="#fbbf24"/>
        <text x="295" y="75" text-anchor="middle" fill="#7dd3fc" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700">N1: ${(isPos ? s.vp + s.vc[0] : Math.max(0, -s.vp + s.vc[0])).toFixed(1)}V</text>
        <!-- C2 vertical -->
        <line x1="485" y1="88" x2="485" y2="145" stroke="#94a3b8" stroke-width="2"/>
        <line x1="485" y1="153" x2="485" y2="210" stroke="#94a3b8" stroke-width="2"/>
        ${acSource(86, 136)}
        ${capH(210, 88, 'C1', capTxt(0), '-')}
        ${diodeV(295, 148, -1, 'D1', d1On, 'right')}
        ${diodeH(374, 88, 1, 'D2', d2On)}
        ${capV(485, 149, 'C2', capTxt(1), true, 'right')}
        <rect x="572" y="69" width="110" height="36" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="1.8"/>
        <text x="627" y="84" text-anchor="middle" fill="#a7f3d0" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700">+V_OUT (DC)</text>
        <text x="627" y="99" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="12" font-weight="800">${s.vAvg.toFixed(1)} V</text>
        <text x="350" y="246" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8.5">${isPos ? 'Positive half-cycle: D1 OFF, Vin + C1 forward-biases D2 → charges C2 to ~2Vp − 2Vd!' : 'Negative half-cycle: D1 ON → clamps N1 near 0 V & charges C1 to ~(Vp − Vd). D2 holds C2!'}</text>
      `;
    } else if (state.topo === 'fw2') {
      const d1On = isPos, d2On = !isPos;
      // Clean textbook Delon Full-Wave Doubler (zero line overlaps!)
      body = `
        <text x="18" y="26" fill="#38bdf8" font-family="Outfit,sans-serif" font-size="13" font-weight="800">Full-Wave Doubler — Delon Bridge (Ripple = ${s.ripFreq} Hz)</text>
        <!-- AC top wire to diode node A (x=240, y=110) -->
        <line x1="88" y1="112" x2="88" y2="86" stroke="${wireOn}" stroke-width="2"/>
        <line x1="88" y1="86" x2="240" y2="86" stroke="${wireOn}" stroke-width="2.2"/>
        <line x1="240" y1="86" x2="240" y2="198" stroke="${d2On ? dOn : wireDim}" stroke-width="2"/>
        <circle cx="240" cy="86" r="3.5" fill="#38bdf8"/>
        <!-- Top branch: D1 (node A -> +OUT) -->
        <line x1="240" y1="86" x2="320" y2="86" stroke="${d1On ? dOn : wireDim}" stroke-width="2.2"/>
        <line x1="338" y1="86" x2="572" y2="86" stroke="${d1On ? dOn : wireDim}" stroke-width="2.2"/>
        <!-- Bottom branch: D2 (points LEFT into node A from -OUT rail!) -->
        <line x1="240" y1="198" x2="320" y2="198" stroke="${d2On ? dOn : wireDim}" stroke-width="2.2"/>
        <line x1="338" y1="198" x2="572" y2="198" stroke="${d2On ? dOn : wireDim}" stroke-width="2.2"/>
        <!-- AC bottom wire straight to midpoint between C1 & C2! -->
        <line x1="88" y1="160" x2="88" y2="142" stroke="#64748b" stroke-width="0"/>
        <path d="M 88 160 L 88 176 L 190 176 L 190 142 L 465 142" fill="none" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="465" cy="142" r="3.5" fill="#fbbf24"/>
        <!-- C1 (top: +OUT to Mid) and C2 (bottom: Mid to -OUT) -->
        <line x1="465" y1="86" x2="465" y2="110" stroke="#94a3b8" stroke-width="2"/>
        <line x1="465" y1="118" x2="465" y2="142" stroke="#94a3b8" stroke-width="2"/>
        <line x1="465" y1="142" x2="465" y2="166" stroke="#94a3b8" stroke-width="2"/>
        <line x1="465" y1="174" x2="465" y2="198" stroke="#94a3b8" stroke-width="2"/>
        ${acSource(88, 136)}
        ${diodeH(329, 86, 1, 'D1', d1On)}
        ${diodeH(329, 198, -1, 'D2', d2On)}
        ${capV(465, 114, 'C1', capTxt(0), true, 'right')}
        ${capV(465, 170, 'C2', capTxt(1), true, 'right')}
        <text x="536" y="145" text-anchor="middle" fill="#64748b" font-family="JetBrains Mono,monospace" font-size="8">AC Ref (Mid)</text>
        <rect x="572" y="122" width="112" height="40" rx="8" fill="#0c4a6e" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="628" y="138" text-anchor="middle" fill="#bae6fd" font-family="JetBrains Mono,monospace" font-size="8" font-weight="700">V_OUT (+ to −)</text>
        <text x="628" y="155" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="800">${s.vAvg.toFixed(1)} V</text>
        <line x1="572" y1="86" x2="628" y2="86" stroke="#34d399" stroke-width="1.4" stroke-dasharray="3 3"/>
        <line x1="628" y1="86" x2="628" y2="122" stroke="#34d399" stroke-width="1.4" stroke-dasharray="3 3"/>
        <line x1="572" y1="198" x2="628" y2="198" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"/>
        <line x1="628" y1="198" x2="628" y2="162" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="350" y="246" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8.5">${isPos ? 'Positive half-cycle: D1 ON → charges C1 to (Vp − Vd). D2 OFF.' : 'Negative half-cycle: D2 ON → charges C2 to (Vp − Vd). D1 OFF.'}  Output = C1 + C2 (each cap only rated 1×Vp!)</text>
      `;
    } else if (state.topo === 'tri') {
      const d1On = !isPos, d2On = isPos, d3On = !isPos;
      body = `
        <text x="18" y="26" fill="#fbbf24" font-family="Outfit,sans-serif" font-size="13" font-weight="800">Pure-DC Tripler: +2Vp Doubler (C1,C2) + −1Vp Rectifier (C3)</text>
        <!-- AC top wire -->
        <line x1="82" y1="112" x2="82" y2="84" stroke="${wireOn}" stroke-width="2"/>
        <line x1="82" y1="84" x2="186" y2="84" stroke="${wireOn}" stroke-width="2.2"/>
        <!-- D3 branch down to negative peak rail -->
        <circle cx="128" cy="84" r="3.5" fill="#38bdf8"/>
        <line x1="128" y1="84" x2="128" y2="200" stroke="${d3On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="128" y1="200" x2="215" y2="200" stroke="${d3On ? dOn : wireDim}" stroke-width="2.2"/>
        <line x1="234" y1="200" x2="572" y2="200" stroke="${d3On ? dOn : wireDim}" stroke-width="2.2"/>
        <!-- GND / Common mid line (y=146) from AC bottom -->
        <line x1="82" y1="160" x2="82" y2="146" stroke="#64748b" stroke-width="0"/>
        <path d="M 82 160 L 82 146 L 82 146" stroke="none"/>
        <line x1="82" y1="160" x2="82" y2="164" stroke="#64748b" stroke-width="2"/>
        <path d="M 82 164 L 160 164 L 160 146 L 470 146" fill="none" stroke="#64748b" stroke-width="2"/>
        <text x="515" y="149" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8">GND (0V)</text>
        <!-- Upper doubler: C1 -> N1 -> D2 -> +OUT -->
        <line x1="194" y1="84" x2="340" y2="84" stroke="${d2On ? wireOn : wireDim}" stroke-width="2.2"/>
        <line x1="358" y1="84" x2="572" y2="84" stroke="${d2On ? dOn : wireDim}" stroke-width="2.2"/>
        <!-- D1: GND (146) -> N1 (84) -->
        <circle cx="272" cy="84" r="3.5" fill="#fbbf24"/>
        <circle cx="272" cy="146" r="3" fill="#64748b"/>
        <line x1="272" y1="84" x2="272" y2="108" stroke="${d1On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="272" y1="126" x2="272" y2="146" stroke="${d1On ? dOn : wireDim}" stroke-width="2"/>
        <!-- C2 (+2Vp to GND) & C3 (GND to -Vp) -->
        <line x1="450" y1="84" x2="450" y2="111" stroke="#94a3b8" stroke-width="2"/>
        <line x1="450" y1="119" x2="450" y2="146" stroke="#94a3b8" stroke-width="2"/>
        <line x1="450" y1="146" x2="450" y2="169" stroke="#94a3b8" stroke-width="2"/>
        <line x1="450" y1="177" x2="450" y2="200" stroke="#94a3b8" stroke-width="2"/>
        ${acSource(82, 136)}
        ${capH(190, 84, 'C1', capTxt(0), '-')}
        ${diodeV(272, 117, -1, 'D1', d1On, 'right')}
        ${diodeH(349, 84, 1, 'D2', d2On)}
        ${diodeH(225, 200, -1, 'D3', d3On)}
        ${capV(450, 115, 'C2', '+' + capTxt(1), true, 'right')}
        ${capV(450, 173, 'C3', '−' + capTxt(2), true, 'right')}
        <rect x="572" y="119" width="114" height="44" rx="8" fill="#78350f" stroke="#fbbf24" stroke-width="1.8"/>
        <text x="629" y="136" text-anchor="middle" fill="#fde68a" font-family="JetBrains Mono,monospace" font-size="7.8" font-weight="700">PURE DC (+ to −)</text>
        <text x="629" y="154" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="800">${s.vAvg.toFixed(1)} V</text>
        <line x1="572" y1="84" x2="629" y2="84" stroke="#34d399" stroke-width="1.4" stroke-dasharray="3 3"/>
        <line x1="629" y1="84" x2="629" y2="119" stroke="#34d399" stroke-width="1.4" stroke-dasharray="3 3"/>
        <line x1="572" y1="200" x2="629" y2="200" stroke="#fb7185" stroke-width="1.4" stroke-dasharray="3 3"/>
        <line x1="629" y1="200" x2="629" y2="163" stroke="#fb7185" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="350" y="246" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8.5">${isPos ? 'Positive half-cycle: D2 ON → pumps C2 up to +2(Vp−Vd). D1 & D3 OFF.' : 'Negative half-cycle: D1 ON (charges C1) & D3 ON (charges C3 to −(Vp−Vd)).'}  Total = +2Vp − (−Vp) = 3Vp DC!</text>
      `;
    } else {
      // 4-stage Cockcroft-Walton Quadrupler (n=2)
      const d1On = !isPos, d2On = isPos, d3On = !isPos, d4On = isPos;
      // Ultra-clean horizontal Cockcroft-Walton Ladder (Top = DC stack +OUT, Bottom = AC stack, Vertical diodes between!)
      body = `
        <text x="18" y="26" fill="#a78bfa" font-family="Outfit,sans-serif" font-size="13" font-weight="800">4-Stage Cockcroft-Walton Ladder (Pure DC Stack: +4×Vp)</text>
        <!-- Bottom AC Chain (y=194): AC top -> C1 -> N1(265) -> C3 -> N3(455) -->
        <line x1="74" y1="160" x2="74" y2="194" stroke="${wireOn}" stroke-width="2"/>
        <line x1="74" y1="194" x2="152" y2="194" stroke="${wireOn}" stroke-width="2.2"/>
        <line x1="160" y1="194" x2="340" y2="194" stroke="${d2On ? wireOn : wireDim}" stroke-width="2.2"/>
        <line x1="348" y1="194" x2="495" y2="194" stroke="${d4On ? wireOn : wireDim}" stroke-width="2.2"/>
        <!-- Top DC Chain (y=80): GND(74,112) -> C2 -> N2(265+95=360) -> C4 -> N4(550) -->
        <line x1="74" y1="112" x2="74" y2="80" stroke="#64748b" stroke-width="2"/>
        <text x="108" y="72" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8">GND (0V)</text>
        <line x1="74" y1="80" x2="256" y2="80" stroke="#64748b" stroke-width="2"/>
        <line x1="264" y1="80" x2="446" y2="80" stroke="${d2On ? dOn : wireDim}" stroke-width="2.2"/>
        <line x1="454" y1="80" x2="572" y2="80" stroke="${d4On ? dOn : wireDim}" stroke-width="2.2"/>
        <!-- Vertical / Angled Stage Diodes (zero overlap!) -->
        <!-- D1: GND (188,80) -> N1 (230,194) -> WAIT: draw vertical zig-zag stage positions! -->
        <line x1="205" y1="80" x2="205" y2="128" stroke="${d1On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="205" y1="146" x2="205" y2="194" stroke="${d1On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="305" y1="194" x2="305" y2="146" stroke="${d2On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="305" y1="128" x2="305" y2="80" stroke="${d2On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="395" y1="80" x2="395" y2="128" stroke="${d3On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="395" y1="146" x2="395" y2="194" stroke="${d3On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="495" y1="194" x2="495" y2="146" stroke="${d4On ? dOn : wireDim}" stroke-width="2"/>
        <line x1="495" y1="128" x2="495" y2="80" stroke="${d4On ? dOn : wireDim}" stroke-width="2"/>
        <!-- Stage node dots -->
        <circle cx="205" cy="80" r="3" fill="#64748b"/><circle cx="205" cy="194" r="3" fill="#fbbf24"/>
        <circle cx="305" cy="80" r="3" fill="#34d399"/><circle cx="305" cy="194" r="3" fill="#38bdf8"/>
        <circle cx="395" cy="80" r="3" fill="#34d399"/><circle cx="395" cy="194" r="3" fill="#fbbf24"/>
        <circle cx="495" cy="80" r="3" fill="#a78bfa"/><circle cx="495" cy="194" r="3" fill="#38bdf8"/>
        <!-- Fix node connections: C1 ends at 205..305 node (same wire!) -->
        ${acSource(74, 136)}
        ${capH(156, 194, 'C1', capTxt(0), '-')}
        ${capH(260, 80, 'C2', capTxt(1), '-')}
        ${capH(344, 194, 'C3', capTxt(2), '-')}
        ${capH(450, 80, 'C4', capTxt(3), '-')}
        ${diodeV(205, 137, 1, 'D1', d1On, 'left')}
        ${diodeV(305, 137, -1, 'D2', d2On, 'left')}
        ${diodeV(395, 137, 1, 'D3', d3On, 'left')}
        ${diodeV(495, 137, -1, 'D4', d4On, 'right')}
        <!-- Note: C2=+2Vp, C4=+2Vp -> Total=+4Vp! -->
        <rect x="572" y="61" width="114" height="40" rx="8" fill="#4c1d95" stroke="#a78bfa" stroke-width="1.8"/>
        <text x="629" y="77" text-anchor="middle" fill="#ddd6fe" font-family="JetBrains Mono,monospace" font-size="7.8" font-weight="700">+4×V_OUT (DC)</text>
        <text x="629" y="94" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono,monospace" font-size="12.5" font-weight="800">${s.vAvg.toFixed(1)} V</text>
        <text x="348" y="246" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono,monospace" font-size="8.2">${isPos ? 'Positive half-cycle: D2 & D4 ON → transfer charge UP from C1→C2 and C3→C4!' : 'Negative half-cycle: D1 & D3 ON → recharge C1 from GND and C3 from C2!'}  Sag ∝ n³ (n=2).</text>
      `;
    }

    // Small tweak on HW4 bottom wires (455 -> 495 so D4 meets the bottom rail cleanly!)
    if (state.topo === 'hw4') {
      body = body.replace('x2="455" y2="194"', 'x2="495" y2="194"');
    }

    host.innerHTML = `<svg viewBox="0 0 700 258" role="img" aria-label="${TOPO_META[state.topo].name} interactive schematic showing diode states and live capacitor voltages">
      <rect x="0" y="0" width="700" height="258" rx="10" fill="#0b1220"/>
      ${cycleBadge}
      ${body}
    </svg>`;
  }

  /* ── Live Dual-Trace Oscilloscope (V_in vs V_out DC + Ripple!) ──────── */
  function drawScope() {
    if (!canvas || !ctx || !state.steady) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(280, Math.round(rect.width));
    const h = Math.max(220, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }

    const s = state.steady;
    const padL = 44, padR = 14, padT = 24, padB = 22;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    const maxPos = Math.max(10, Math.ceil(Math.max(s.vIdeal * 1.12, s.vMax * 1.12, s.vp * 1.2) / 10) * 10);
    const minNeg = -Math.max(5, Math.ceil((s.vp * 1.15) / 10) * 10);
    const span = maxPos - minNeg;
    const mapY = v => padT + ph - ((v - minNeg) / span) * ph;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#07101f';
    ctx.fillRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ph * i) / 4;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(padL + pw, y); ctx.stroke();
      const val = maxPos - (span * i) / 4;
      ctx.fillStyle = '#94a3b8';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(0) + 'V', padL - 5, y + 3);
    }

    // 0V baseline dashed
    const y0 = mapY(0);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(padL, y0); ctx.lineTo(padL + pw, y0); ctx.stroke();
    ctx.setLineDash([]);

    // Ideal N*Vp target line
    const yIdeal = mapY(s.vIdeal);
    ctx.strokeStyle = 'rgba(251,191,36,0.55)';
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(padL, yIdeal); ctx.lineTo(padL + pw, yIdeal); ctx.stroke();
    ctx.setLineDash([]);

    // Traces (3 cycles stored in histIn / histOut)
    const len = s.histOut.length;
    const shift = state.playing ? Math.floor((state.phase / (2 * Math.PI)) * (len / 3)) % len : 0;

    // V_in AC sine
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i < len; i++) {
      const x = padL + (i / (len - 1)) * pw;
      const y = mapY(s.histIn[(i + shift) % len]);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // V_out DC + Ripple
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < len; i++) {
      const x = padL + (i / (len - 1)) * pw;
      const y = mapY(s.histOut[(i + shift) % len]);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Legend (responsive for narrow mobile)
    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    const compact = w < 380;
    ctx.fillStyle = '#34d399';
    ctx.fillText(compact ? '— V_OUT' : '— V_OUT (DC+Ripple)', padL + 4, 15);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(compact ? '— V_IN' : '— V_IN (AC)', padL + (compact ? 68 : 138), 15);
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(compact ? `-- ${TOPO_META[state.topo].mult}Vp` : `-- Ideal ${TOPO_META[state.topo].mult}×Vp`, padL + (compact ? 122 : 226), 15);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    const totalMs = (3 / state.freq) * 1000;
    ctx.fillText(`3 Cycles (${totalMs >= 10 ? totalMs.toFixed(0) : totalMs.toFixed(1)} ms) · Ripple: ${s.vRip.toFixed(2)} Vpp @ ${s.ripFreq} Hz`, padL + pw / 2, h - 6);

    ctx.restore();
  }

  function updateUI() {
    const meta = TOPO_META[state.topo];
    const dt = DIODE_TYPES[state.diode];
    state.steady = simulateSteady(state.topo, state.vrms, state.freq, dt.vd, state.capUf, state.loadMa);
    const s = state.steady;

    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('val-vrms', `${state.vrms} V RMS (Vp = ${s.vp.toFixed(1)} V)`);
    set('val-freq', `${state.freq} Hz`);
    set('val-cap', `${state.capUf} µF`);
    set('val-load', state.loadMa === 0 ? '0 mA (No-Load DMM)' : `${state.loadMa} mA (~${s.rLoad >= 1000 ? (s.rLoad / 1000).toFixed(1) + ' kΩ' : Math.round(s.rLoad) + ' Ω'})`);

    set('kpi-vout', s.vAvg.toFixed(2) + ' V');
    set('kpi-ideal', s.vIdeal.toFixed(1) + ' V');
    set('kpi-rip', s.vRip.toFixed(2) + ' Vpp');
    set('kpi-rfreq', s.ripFreq + ' Hz');
    set('kpi-sag', (s.vSag + meta.mult * dt.vd).toFixed(2) + ' V');
    set('kpi-piv', s.diodePiv.toFixed(1) + ' V');

    set('vm-eq-banner', `${meta.vdcFormula}  ·  No-load: ${s.vOc.toFixed(2)} V  ·  Under ${state.loadMa} mA load: ${s.vAvg.toFixed(2)} V avg (${s.vRip.toFixed(2)} Vpp @ ${s.ripFreq} Hz)`);
    set('vm-topo-note', meta.note);
    set('vm-cap-rating', meta.capRating);
    set('vm-piv-rule', `${meta.pivRule} (${s.diodePiv.toFixed(1)} V min → use ≥ ${(s.diodePiv * 1.5).toFixed(0)} V diode)`);

    // Practical safety / part warning
    const warn = document.getElementById('vm-part-warn');
    if (warn) {
      if (state.diode === 'schottky' && s.diodePiv > 40) {
        warn.style.display = 'block';
        warn.textContent = `Warning: Diode PIV (${s.diodePiv.toFixed(1)} V) exceeds 1N5819's 40 V rating! Switch to 1N4007 (1000 V) or lower V_rms.`;
      } else if (state.loadMa > 0 && s.vSag > s.vOc * 0.25) {
        warn.style.display = 'block';
        warn.textContent = `Heavy Load Sag: Output dropped ${((s.vSag / Math.max(1, s.vOc)) * 100).toFixed(0)}% under ${state.loadMa} mA! Increase C, raise frequency, or lower I_load.`;
      } else {
        warn.style.display = 'none';
      }
    }

    document.querySelectorAll('.topo-btn').forEach(b => b.classList.toggle('active', b.dataset.topo === state.topo));
    document.querySelectorAll('.diode-btn').forEach(b => b.classList.toggle('active', b.dataset.diode === state.diode));
    document.querySelectorAll('.step-btn').forEach(b => b.classList.toggle('active', b.dataset.step === state.stepMode));

    renderSchematic();
    drawScope();
  }

  function setTopo(topo) { if (!TOPO_META[topo]) return; state.topo = topo; updateUI(); }
  function setDiode(d) { if (!DIODE_TYPES[d]) return; state.diode = d; updateUI(); }
  function setStep(mode) {
    state.stepMode = mode;
    state.playing = mode === 'auto';
    if (mode === 'pos') state.phase = Math.PI / 2;
    else if (mode === 'neg') state.phase = 3 * Math.PI / 2;
    updateUI();
  }

  function readSliders() {
    const g = id => document.getElementById(id);
    if (g('sl-vrms')) state.vrms = parseFloat(g('sl-vrms').value);
    if (g('sl-freq')) state.freq = parseFloat(g('sl-freq').value);
    if (g('sl-cap')) state.capUf = parseFloat(g('sl-cap').value);
    if (g('sl-load')) state.loadMa = parseFloat(g('sl-load').value);
    updateUI();
  }

  /* ── Student Self-Check Lab Challenge ───────────────────────────────── */
  function renderChallenge() {
    const q = LAB_CHALLENGES[state.challengeIdx];
    const p = document.getElementById('ch-prompt');
    const h = document.getElementById('ch-hint');
    const f = document.getElementById('ch-feedback');
    const u = document.getElementById('ch-unit');
    const inp = document.getElementById('ch-input');
    const cnt = document.getElementById('ch-counter');
    if (p) p.textContent = q.prompt;
    if (h) { h.textContent = 'Hint: ' + q.hint; h.style.display = 'none'; }
    if (f) { f.textContent = ''; f.className = 'ch-fb'; }
    if (u) u.textContent = q.unit;
    if (inp) inp.value = '';
    if (cnt) cnt.textContent = `Check ${state.challengeIdx + 1} / ${LAB_CHALLENGES.length}`;
  }

  function checkAnswer() {
    const q = LAB_CHALLENGES[state.challengeIdx];
    const inp = document.getElementById('ch-input');
    const f = document.getElementById('ch-feedback');
    if (!inp || !f) return;
    const val = parseFloat(inp.value);
    if (Number.isNaN(val)) {
      f.className = 'ch-fb bad';
      f.textContent = 'Enter a numeric answer first (e.g. 32.5).';
      return;
    }
    if (Math.abs(val - q.answer) <= q.tol) {
      f.className = 'ch-fb ok';
      f.textContent = `Correct! ${q.solution}`;
    } else {
      f.className = 'ch-fb bad';
      f.textContent = `Not quite (you entered ${val} ${q.unit}). Hint: ${q.hint}`;
    }
  }

  function showHint() {
    const h = document.getElementById('ch-hint');
    if (h) h.style.display = 'block';
  }

  function nextChallenge() {
    state.challengeIdx = (state.challengeIdx + 1) % LAB_CHALLENGES.length;
    renderChallenge();
  }

  function tick(ts) {
    if (!lastFrame) lastFrame = ts;
    const dt = Math.min(0.05, (ts - lastFrame) / 1000);
    lastFrame = ts;
    if (state.playing && state.stepMode === 'auto') {
      const prevPos = Math.sin(state.phase) >= 0;
      state.phase = (state.phase + dt * 2.2) % (2 * Math.PI);
      const curPos = Math.sin(state.phase) >= 0;
      if (prevPos !== curPos) renderSchematic();
      drawScope();
    }
    rafId = requestAnimationFrame(tick);
  }

  function init() {
    canvas = document.getElementById('vm-canvas');
    if (canvas) ctx = canvas.getContext('2d');
    updateUI();
    renderChallenge();
    window.addEventListener('resize', () => drawScope());
    rafId = requestAnimationFrame(tick);
  }

  window.VMLab = {
    setTopo,
    setDiode,
    setStep,
    readSliders,
    checkAnswer,
    showHint,
    nextChallenge,
    getState: () => ({ ...state, steady: state.steady ? { ...state.steady, histOut: undefined, histIn: undefined, histC1: undefined } : null })
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
