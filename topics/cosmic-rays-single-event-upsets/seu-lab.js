/* ==========================================================================
   EcrioniX — Cosmic Rays & Single-Event Upsets (SEU) Interactive Lab
   Real Extended Hamming (13,8) SEC-DED, TMR Majority Voter + Scrubbing,
   and 2D Silicon Drain Charge-Collection Physics Simulation
   ========================================================================== */
(function () {
  'use strict';

  const ENVS = {
    sea: {
      id: 'sea',
      name: 'Sea Level (Data Center / Phone)',
      fluxLabel: '~20 neutrons/cm²·hr',
      fluxMul: 1,
      stormDelayMs: 1100,
      note: 'Cosmic air-shower neutrons reach Earth daily — enough for silent errors across millions of GPUs/servers.'
    },
    jet: {
      id: 'jet',
      name: '35,000 ft Cruise Altitude (Aviation)',
      fluxLabel: '~6,000 neutrons/cm²·hr (~300×)',
      fluxMul: 300,
      stormDelayMs: 420,
      note: 'Commercial aircraft avionics face ~300× more atmospheric neutrons than sea level.'
    },
    leo: {
      id: 'leo',
      name: 'Low Earth Orbit (Space / Satellite)',
      fluxLabel: 'Heavy Ions + Protons (~10,000×)',
      fluxMul: 10000,
      stormDelayMs: 210,
      note: 'Outside Earth’s shielding atmosphere, trapped Van Allen protons & heavy ions strike bare silicon.'
    }
  };

  const NODES = {
    '28nm': { name: '28 nm Planar CMOS', qcritFc: 2.2, label: 'Q_crit = 2.2 fC' },
    '5nm': { name: '5 nm FinFET / GAA', qcritFc: 0.75, label: 'Q_crit = 0.75 fC' }
  };

  // Initial 4x 8-bit critical hardware registers
  const BASE_WORDS = [
    { name: 'DRIVE_CTRL', desc: 'Vehicle Drive Speed (km/h)', val: 0x48 }, // 72 km/h
    { name: 'BRAKE_CMD', desc: 'Brake Actuator Enable', val: 0x01 },       // ON
    { name: 'ALTITUDE_H', desc: 'Flight Control Altitude Byte', val: 0x1A },
    { name: 'ALU_OPCODE', desc: 'CPU Branch / Add Opcode', val: 0xE4 }
  ];

  // Exact Extended Hamming (13,8) SEC-DED Encoding/Decoding
  // Positions 1..12 mapped: p1(1), p2(2), d0(3), p4(4), d1(5), d2(6), d3(7), p8(8), d4(9), d5(10), d6(11), d7(12), plus p0(0)
  const DATA_POS = [3, 5, 6, 7, 9, 10, 11, 12];

  function encodeHamming13_8(byteVal) {
    const code = new Array(13).fill(0);
    for (let b = 0; b < 8; b++) {
      code[DATA_POS[b]] = (byteVal >> b) & 1;
    }
    // Calculate parity bits p1, p2, p4, p8 (even parity)
    [1, 2, 4, 8].forEach(p => {
      let parity = 0;
      for (let i = 1; i <= 12; i++) {
        if ((i & p) !== 0 && i !== p) parity ^= code[i];
      }
      code[p] = parity;
    });
    // Overall parity at index 0
    let p0 = 0;
    for (let i = 1; i <= 12; i++) p0 ^= code[i];
    code[0] = p0;
    return code;
  }

  function decodeHamming13_8(rawCode) {
    const c = rawCode.slice();
    let syndrome = 0;
    [1, 2, 4, 8].forEach(p => {
      let parity = 0;
      for (let i = 1; i <= 12; i++) {
        if ((i & p) !== 0) parity ^= c[i];
      }
      if (parity !== 0) syndrome |= p;
    });
    let overall = 0;
    for (let i = 0; i <= 12; i++) overall ^= c[i];

    let status = 'CLEAN'; // 'CLEAN' | 'SEC_HEALED' | 'DED_FATAL'
    let healedIdx = -1;
    if (syndrome === 0 && overall === 0) {
      status = 'CLEAN';
    } else if (overall === 1) {
      // Single error guaranteed
      status = 'SEC_HEALED';
      healedIdx = syndrome; // 0 if p0 flipped, or 1..12
      if (healedIdx >= 0 && healedIdx <= 12) c[healedIdx] ^= 1;
    } else {
      // syndrome !== 0 && overall === 0 => Double-Bit Error Detected!
      status = 'DED_FATAL';
    }

    let val = 0;
    for (let b = 0; b < 8; b++) {
      val |= (c[DATA_POS[b]] & 1) << b;
    }
    return { val, status, syndrome, overall, healedIdx };
  }

  const state = {
    mode: 'unprotected', // 'unprotected' | 'secded' | 'tmr'
    envKey: 'sea',
    nodeKey: '5nm',
    scrubEnabled: true,
    stormOn: false,
    stormTimer: null,
    registers: [],
    stats: {
      strikes: 0,
      silentCorruptions: 0,
      healed: 0,
      dedAlerts: 0
    },
    lastStrike: {
      regIdx: 0,
      bitLabel: '—',
      qCollFc: 0,
      flipped: false,
      animTime: -1,
      particleX: 0.52,
      trackAngle: -0.18
    },
    electrons: [],
    holes: []
  };

  let canvas, ctx;

  function resetArray() {
    state.registers = BASE_WORDS.map(w => {
      const bitsRaw = [];
      for (let b = 7; b >= 0; b--) bitsRaw.push((w.val >> b) & 1);
      return {
        name: w.name,
        desc: w.desc,
        expected: w.val,
        // Unprotected raw 8 bits (MSB index 0 .. LSB index 7 mapped clearly)
        rawBits: bitsRaw.slice(),
        // SECDED 13-bit code array
        eccCode: encodeHamming13_8(w.val),
        // TMR 3 copies of 8 bits: banks[0..2][0..7]
        tmrBanks: [bitsRaw.slice(), bitsRaw.slice(), bitsRaw.slice()],
        hitFlagsEcc: new Array(13).fill(false),
        hitFlagsRaw: new Array(8).fill(false),
        hitFlagsTmr: [new Array(8).fill(false), new Array(8).fill(false), new Array(8).fill(false)]
      };
    });
    state.stats = { strikes: 0, silentCorruptions: 0, healed: 0, dedAlerts: 0 };
    state.lastStrike.animTime = -1;
    state.electrons = [];
    state.holes = [];
    setLog('Array reset cleanly. All 4 hardware registers hold expected values with zero bit flips.', 'info');
    renderAll();
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.seu-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    // Re-encode clean reference when switching modes? No: keep clean reset so mode testing is crisp and fair!
    resetArray();
  }

  function setEnv(envKey) {
    if (!ENVS[envKey]) return;
    state.envKey = envKey;
    document.querySelectorAll('.seu-env-btn').forEach(b => b.classList.toggle('active', b.dataset.env === envKey));
    if (state.stormOn) {
      stopStorm();
      startStorm();
    }
    renderAll();
  }

  function setNode(nodeKey) {
    if (!NODES[nodeKey]) return;
    state.nodeKey = nodeKey;
    document.querySelectorAll('.seu-node-btn').forEach(b => b.classList.toggle('active', b.dataset.node === nodeKey));
    renderAll();
  }

  function toggleScrub(checked) {
    state.scrubEnabled = !!checked;
    if (state.scrubEnabled) scrubClean();
    renderAll();
  }

  function scrubClean() {
    state.registers.forEach(reg => {
      // Repair single-bit ECC flips into stored eccCode if recoverable
      const dec = decodeHamming13_8(reg.eccCode);
      if (dec.status === 'SEC_HEALED' && dec.healedIdx >= 0) {
        reg.eccCode[dec.healedIdx] ^= 1;
        reg.hitFlagsEcc.fill(false);
      }
      // Repair minority TMR flip-flop copies toward Majority Vote
      for (let b = 0; b < 8; b++) {
        const a = reg.tmrBanks[0][b];
        const x = reg.tmrBanks[1][b];
        const c = reg.tmrBanks[2][b];
        const maj = (a & x) | (x & c) | (a & c);
        reg.tmrBanks[0][b] = maj;
        reg.tmrBanks[1][b] = maj;
        reg.tmrBanks[2][b] = maj;
        reg.hitFlagsTmr[0][b] = false;
        reg.hitFlagsTmr[1][b] = false;
        reg.hitFlagsTmr[2][b] = false;
      }
    });
  }

  function spawnTrackAnimation(isFlipped) {
    state.lastStrike.animTime = performance.now();
    state.lastStrike.particleX = 0.38 + Math.random() * 0.24;
    state.lastStrike.trackAngle = (Math.random() - 0.5) * 0.45;
    state.electrons = Array.from({ length: 18 }, (_, i) => ({
      x: state.lastStrike.particleX + (i / 18) * Math.sin(state.lastStrike.trackAngle) * 0.14,
      y: 0.24 + (i / 18) * 0.55,
      tx: 0.49 + (Math.random() - 0.5) * 0.05,
      ty: 0.32 + (Math.random() - 0.5) * 0.04,
      life: 0
    }));
    state.holes = Array.from({ length: 12 }, (_, i) => ({
      x: state.lastStrike.particleX + (i / 12) * Math.sin(state.lastStrike.trackAngle) * 0.12,
      y: 0.28 + (i / 12) * 0.5,
      vx: (Math.random() - 0.5) * 0.06,
      vy: 0.14 + Math.random() * 0.1,
      life: 0
    }));
    state.lastStrike.flipped = isFlipped;
  }

  // Trigger a strike (single or burst)
  function fireStrike(opts = {}) {
    const regIdx = opts.regIdx !== undefined ? opts.regIdx : Math.floor(Math.random() * state.registers.length);
    const bitIdx = opts.bitIdx !== undefined ? opts.bitIdx : Math.floor(Math.random() * 8);
    const doubleBurst = !!opts.doubleBurst;
    const reg = state.registers[regIdx];
    const node = NODES[state.nodeKey];
    const env = ENVS[state.envKey];

    // Collected charge qColl depends on environment (LEO heavy ions deposit higher fC) & randomness
    const baseQ = env.id === 'leo' ? 2.6 : (env.id === 'jet' ? 1.65 : 1.25);
    const qColl = opts.forceFlip ? Math.max(node.qcritFc * 1.6, baseQ) : +(baseQ * (0.65 + Math.random() * 1.15)).toFixed(2);
    state.lastStrike.qCollFc = qColl;
    state.lastStrike.regIdx = regIdx;
    state.stats.strikes++;

    const exceedsQcrit = qColl >= node.qcritFc;
    spawnTrackAnimation(exceedsQcrit);

    if (!exceedsQcrit) {
      state.lastStrike.bitLabel = `${reg.name} (Below Q_crit)`;
      setLog(`Cosmic neutron grazed ${reg.name} depositing ${qColl} fC (< ${node.qcritFc} fC threshold for ${node.name}). Latch held steady!`, 'ok');
      renderAll();
      return;
    }

    if (state.mode === 'unprotected') {
      const bitPos = 7 - bitIdx;
      reg.rawBits[bitIdx] ^= 1;
      reg.hitFlagsRaw[bitIdx] = true;
      state.lastStrike.bitLabel = `${reg.name}[${bitPos}]`;
      const newVal = readRawByte(reg);
      if (newVal !== reg.expected) {
        state.stats.silentCorruptions++;
        setLog(`<strong>[SILENT CORRUPTION]</strong> Neutron flipped ${reg.name}[${bitPos}] (${toHex(reg.expected)} &rarr; ${toHex(newVal)}). Unprotected SRAM cannot detect this!`, 'err');
      } else {
        setLog(`Bit ${reg.name}[${bitPos}] flipped back to ${toHex(newVal)}.`, 'warn');
      }
    } else if (state.mode === 'secded') {
      const idx1 = opts.eccIdx !== undefined ? opts.eccIdx : Math.floor(Math.random() * 13);
      reg.eccCode[idx1] ^= 1;
      reg.hitFlagsEcc[idx1] = true;
      if (doubleBurst) {
        const idx2 = (idx1 + 3) % 13;
        reg.eccCode[idx2] ^= 1;
        reg.hitFlagsEcc[idx2] = true;
      }
      const dec = decodeHamming13_8(reg.eccCode);
      state.lastStrike.bitLabel = `${reg.name} (ECC pos ${idx1}${doubleBurst ? ' & ' + ((idx1 + 3) % 13) : ''})`;
      if (dec.status === 'SEC_HEALED') {
        state.stats.healed++;
        setLog(`<strong>[SECDED HEALED]</strong> Syndrome S=${dec.syndrome} (Parity=1) pinpointed bit #${dec.healedIdx} in ${reg.name} &mdash; output remains ${toHex(dec.val)} cleanly!`, 'ok');
        if (state.scrubEnabled) {
          setTimeout(() => { scrubClean(); renderAll(); }, 650);
        }
      } else if (dec.status === 'DED_FATAL') {
        state.stats.dedAlerts++;
        setLog(`<strong>[DED TRAP]</strong> Double-Bit Error Detected! Multi-bit upset struck ${reg.name} (S=${dec.syndrome}, Parity=0). Uncorrectable, trap raised so CPU rejects bad data!`, 'warn');
      }
    } else if (state.mode === 'tmr') {
      const bank = opts.bank !== undefined ? opts.bank : Math.floor(Math.random() * 3);
      const bitPos = 7 - bitIdx;
      reg.tmrBanks[bank][bitIdx] ^= 1;
      reg.hitFlagsTmr[bank][bitIdx] = true;
      if (doubleBurst) {
        const bank2 = (bank + 1) % 3;
        reg.tmrBanks[bank2][bitIdx] ^= 1;
        reg.hitFlagsTmr[bank2][bitIdx] = true;
      }
      const votedVal = readTmrByte(reg);
      state.lastStrike.bitLabel = `${reg.name}[${bitPos}] Bank FF_${['A', 'B', 'C'][bank]}`;
      if (votedVal === reg.expected) {
        state.stats.healed++;
        setLog(`<strong>[TMR MASKED]</strong> FF_${['A', 'B', 'C'][bank]} of ${reg.name}[${bitPos}] flipped, Voter (AB+BC+AC) holds ${toHex(votedVal)}!`, 'ok');
        if (state.scrubEnabled) {
          setTimeout(() => { scrubClean(); renderAll(); }, 650);
        }
      } else {
        state.stats.silentCorruptions++;
        setLog(`<strong>[TMR MAJORITY LOST]</strong> 2 of 3 flip-flops corrupted on ${reg.name}[${bitPos}] before scrubbing (${toHex(reg.expected)} &rarr; ${toHex(votedVal)}).`, 'err');
      }
    }
    renderAll();
  }

  function startStorm() {
    state.stormOn = true;
    const btn = document.getElementById('btn-storm');
    if (btn) btn.classList.add('active-storm');
    if (btn) btn.textContent = 'Stop Cosmic Storm';
    const d = ENVS[state.envKey].stormDelayMs;
    state.stormTimer = setInterval(() => {
      fireStrike({ forceFlip: Math.random() < 0.72 });
    }, d);
  }

  function stopStorm() {
    state.stormOn = false;
    clearInterval(state.stormTimer);
    state.stormTimer = null;
    const btn = document.getElementById('btn-storm');
    if (btn) btn.classList.remove('active-storm');
    if (btn) btn.textContent = 'Auto Cosmic Storm';
  }

  function toggleStorm() {
    if (state.stormOn) stopStorm();
    else startStorm();
  }

  function readRawByte(reg) {
    let v = 0;
    for (let i = 0; i < 8; i++) v = (v << 1) | (reg.rawBits[i] & 1);
    return v;
  }

  function readTmrByte(reg) {
    let v = 0;
    for (let i = 0; i < 8; i++) {
      const a = reg.tmrBanks[0][i];
      const b = reg.tmrBanks[1][i];
      const c = reg.tmrBanks[2][i];
      const maj = (a & b) | (b & c) | (a & c);
      v = (v << 1) | maj;
    }
    return v;
  }

  function toHex(n) {
    return '0x' + (n & 0xFF).toString(16).toUpperCase().padStart(2, '0');
  }

  function setLog(html, cls) {
    const el = document.getElementById('seu-event-log');
    if (!el) return;
    el.className = `seu-log ${cls}`;
    el.innerHTML = html;
  }

  // ── Render Array Table / Clickable Hardware Cells ──────────────────────
  function renderArrayGrid() {
    const host = document.getElementById('seu-array-rows');
    if (!host) return;
    host.innerHTML = '';

    state.registers.forEach((reg, rIdx) => {
      const row = document.createElement('div');
      row.className = 'seu-reg-row';

      let outByte = reg.expected;
      let statusBadge = '<span class="seu-pill ok">INTACT</span>';
      if (state.mode === 'unprotected') {
        outByte = readRawByte(reg);
        if (outByte !== reg.expected) {
          statusBadge = '<span class="seu-pill err">CORRUPTED!</span>';
        }
      } else if (state.mode === 'secded') {
        const dec = decodeHamming13_8(reg.eccCode);
        outByte = dec.val;
        if (dec.status === 'SEC_HEALED') statusBadge = '<span class="seu-pill ok">ECC HEALED (S=' + dec.syndrome + ')</span>';
        else if (dec.status === 'DED_FATAL') statusBadge = '<span class="seu-pill warn">DED ALARM!</span>';
      } else {
        outByte = readTmrByte(reg);
        if (outByte !== reg.expected) statusBadge = '<span class="seu-pill err">MAJORITY LOST!</span>';
        else if (reg.hitFlagsTmr.some(arr => arr.some(Boolean))) statusBadge = '<span class="seu-pill ok">VOTER MASKED</span>';
      }

      const info = document.createElement('div');
      info.className = 'seu-reg-meta';
      const valDiff = (state.mode === 'secded' && decodeHamming13_8(reg.eccCode).status === 'DED_FATAL')
        ? `${toHex(reg.expected)} → ERR`
        : (outByte !== reg.expected ? `${toHex(reg.expected)} → <strong style="color:var(--seu-rose)">${toHex(outByte)}</strong>` : toHex(outByte));

      // Live real-world effect text for Drive Speed or Brake
      let effectTxt = `${reg.desc}: ${valDiff}`;
      if (reg.name === 'DRIVE_CTRL' && outByte !== reg.expected) {
        effectTxt = `Speed jumped ${reg.expected} → <strong>${outByte} km/h</strong>!`;
      } else if (reg.name === 'BRAKE_CMD' && outByte !== reg.expected) {
        effectTxt = `Brake flag altered: <strong>0x${outByte.toString(16).toUpperCase().padStart(2, '0')}</strong>!`;
      }
      info.innerHTML = `<div class="seu-reg-name">${reg.name} ${statusBadge}</div><div class="seu-reg-desc">${effectTxt}</div>`;
      row.appendChild(info);

      // Interactive Bits Panel
      const bitsWrap = document.createElement('div');
      bitsWrap.className = 'seu-bits-wrap';

      if (state.mode === 'unprotected') {
        for (let b = 0; b < 8; b++) {
          const btn = document.createElement('button');
          btn.type = 'button';
          const orig = (reg.expected >> (7 - b)) & 1;
          const cur = reg.rawBits[b];
          const isBad = orig !== cur;
          btn.className = 'seu-bit' + (isBad ? ' bad' : '');
          btn.textContent = cur;
          btn.title = `Click to strike ${reg.name}[${7 - b}]`;
          btn.onclick = () => fireStrike({ regIdx: rIdx, bitIdx: b, forceFlip: true });
          bitsWrap.appendChild(btn);
        }
      } else if (state.mode === 'secded') {
        // Show 8 data + 5 ECC parity bits
        reg.eccCode.forEach((bitVal, pos) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          const isPar = pos === 0 || pos === 1 || pos === 2 || pos === 4 || pos === 8;
          const hit = reg.hitFlagsEcc[pos];
          btn.className = 'seu-bit' + (isPar ? ' parity' : '') + (hit ? ' warn-hit' : '');
          btn.textContent = bitVal;
          btn.title = `${isPar ? 'ECC Parity' : 'Data'} bit pos ${pos} — click to strike`;
          btn.onclick = () => fireStrike({ regIdx: rIdx, eccIdx: pos, forceFlip: true });
          bitsWrap.appendChild(btn);
        });
      } else {
        // TMR: 3 compact rows (FF_A, FF_B, FF_C) with Majority voted state shown cleanly
        for (let b = 0; b < 8; b++) {
          const col = document.createElement('div');
          col.className = 'seu-tmr-col';
          for (let bank = 0; bank < 3; bank++) {
            const btn = document.createElement('button');
            btn.type = 'button';
            const hit = reg.hitFlagsTmr[bank][b];
            btn.className = 'seu-tmr-cell' + (hit ? ' bad' : '');
            btn.textContent = reg.tmrBanks[bank][b];
            btn.title = `Strike FF_${['A', 'B', 'C'][bank]} bit ${7 - b}`;
            btn.onclick = () => fireStrike({ regIdx: rIdx, bitIdx: b, bank, forceFlip: true });
            col.appendChild(btn);
          }
          bitsWrap.appendChild(col);
        }
      }
      row.appendChild(bitsWrap);
      host.appendChild(row);
    });
  }

  function renderTelemetry() {
    const env = ENVS[state.envKey];
    const node = NODES[state.nodeKey];
    setText('stat-strikes', String(state.stats.strikes));
    setText('stat-corrupt', String(state.stats.silentCorruptions));
    setText('stat-healed', String(state.stats.healed));
    setText('stat-ded', String(state.stats.dedAlerts));
    setText('env-flux-readout', env.fluxLabel);
    setText('node-qcrit-readout', node.label);
    setText('qcrit-meter-val', `${state.lastStrike.qCollFc} fC vs ${node.qcritFc} fC`);

    const envNote = document.getElementById('env-note');
    if (envNote) envNote.textContent = env.note;
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function renderAll() {
    renderArrayGrid();
    renderTelemetry();
  }

  // ── 60 FPS HiDPI Silicon Drain Physics Canvas ──────────────────────────
  function drawPhysicsCanvas(nowMs) {
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(220, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.save();
    ctx.scale(dpr, dpr);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = isDark ? '#070b14' : '#0f172a';
    ctx.fillRect(0, 0, w, h);

    const compact = w < 540;
    const meterW = compact ? w - 32 : Math.max(175, w * 0.30);
    const subRight = compact ? w - 16 : w - meterW - 28;
    const subY = compact ? 52 : h * 0.30;
    const subH = compact ? Math.round(h * 0.38) : (h - subY - 16);

    // P-Substrate Silicon Body
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(16, subY, subRight - 16, subH);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(16, subY, subRight - 16, subH);

    // n+ Source & Drain Regions + Depletion Halo
    const spanW = subRight - 16;
    const regW = Math.max(62, spanW * 0.24);
    const srcX = 16 + spanW * 0.08;
    const drnX = 16 + spanW * 0.62;
    const regH = 26;

    // Depletion field funnel on n+ drain when struck
    const elapsed = state.lastStrike.animTime > 0 ? (nowMs - state.lastStrike.animTime) : 9999;
    const activePulse = elapsed < 1400;
    const pulseAlpha = activePulse ? Math.max(0, 1 - elapsed / 1400) : 0;

    if (activePulse && state.lastStrike.flipped) {
      const funnel = ctx.createRadialGradient(drnX + regW / 2, subY + 14, 6, drnX + regW / 2, subY + 52, 74);
      funnel.addColorStop(0, `rgba(244, 63, 94, ${0.55 * pulseAlpha})`);
      funnel.addColorStop(1, 'rgba(244, 63, 94, 0)');
      ctx.fillStyle = funnel;
      ctx.fillRect(16, subY, subRight - 16, subH);
    }

    // Source n+
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(srcX, subY, regW, regH);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 9.5px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('n+ Source', srcX + regW / 2, subY + 16);

    // Drain n+ (Storage Node Q)
    ctx.fillStyle = (activePulse && state.lastStrike.flipped) ? '#e11d48' : '#0284c7';
    ctx.fillRect(drnX, subY, regW, regH);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(compact ? 'n+ Drain Q' : 'n+ Drain (Q)', drnX + regW / 2, subY + 16);

    // Poly Gate + Oxide
    const gateX = srcX + regW + 8;
    const gateW = Math.max(32, drnX - gateX - 8);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(gateX, subY - 5, gateW, 5);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(gateX + 2, subY - 21, gateW - 4, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('Gate', gateX + gateW / 2, subY - 10);

    // Right / Bottom Panel: Node Drain Pulse Meter
    const boxX = compact ? 16 : subRight + 12;
    const boxY = compact ? (subY + subH + 10) : 20;
    const boxW = compact ? (w - 32) : (w - boxX - 16);
    const boxH = compact ? (h - boxY - 10) : (h - 36);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.strokeStyle = '#475569';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 10.5px JetBrains Mono, monospace';
    ctx.fillText('NODE DRAIN PULSE', boxX + 10, boxY + 18);

    const node = NODES[state.nodeKey];
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '10.5px Outfit, sans-serif';
    ctx.fillText(`Tech: ${node.name}`, boxX + 10, boxY + 35);
    ctx.fillText(`Q_crit: ${node.qcritFc} fC`, boxX + 10, boxY + 51);
    ctx.fillStyle = state.lastStrike.flipped ? '#fb7185' : '#34d399';
    ctx.fillText(`Last Hit: ${state.lastStrike.qCollFc} fC`, compact ? (boxX + boxW * 0.54) : (boxX + 10), compact ? (boxY + 51) : (boxY + 67));

    // Transient current spike waveform
    const wx = compact ? (boxX + boxW * 0.54) : (boxX + 10);
    const wy = compact ? (boxY + boxH - 18) : (boxY + boxH - 28);
    const ww = compact ? (boxW * 0.42) : (boxW - 20);
    const spikeScale = compact ? 9 : 15;
    ctx.strokeStyle = '#475569';
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx + ww, wy);
    ctx.stroke();

    ctx.strokeStyle = state.lastStrike.flipped ? '#f43f5e' : '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = i / 40;
      const amp = activePulse
        ? Math.exp(-Math.pow((u - 0.25) * 7, 2)) * Math.min(compact ? 26 : 48, state.lastStrike.qCollFc * spikeScale)
        : 0;
      const px = wx + u * ww;
      const py = wy - amp;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '9.5px JetBrains Mono, monospace';
    ctx.fillText('I_strike(t) ps glitch', wx, wy + 12);

    // Cosmic Neutron Ray Streak + Electron-Hole Funneling!
    const funnelTargetX = (drnX + regW / 2) / w;
    if (activePulse) {
      const sx = Math.min(subRight - 30, Math.max(30, state.lastStrike.particleX * spanW + 16));
      const ex = Math.min(subRight - 20, sx + Math.sin(state.lastStrike.trackAngle) * 38);
      ctx.save();
      ctx.strokeStyle = `rgba(250, 204, 21, ${pulseAlpha})`;
      ctx.shadowColor = '#facc15';
      ctx.shadowBlur = 12;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx - 14, compact ? 27 : 10);
      ctx.lineTo(ex, subY + subH - 12);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 10.5px JetBrains Mono, monospace';
      const hitMsg = compact ? `HIT: ${state.lastStrike.bitLabel.slice(0, 28)}` : `COSMIC NEUTRON HIT -> ${state.lastStrike.bitLabel}`;
      ctx.fillText(hitMsg, 18, compact ? 18 : 22);

      const tNorm = Math.min(1, elapsed / 900);
      state.electrons.forEach(e => {
        const px = ((e.x * 0.72 + (funnelTargetX - e.x * 0.72) * tNorm)) * w;
        const py = (subY / h + (e.y - 0.24) * 0.7 + ((subY + 12) / h - (subY / h + (e.y - 0.24) * 0.7)) * tNorm) * h;
        ctx.fillStyle = `rgba(56, 189, 248, ${pulseAlpha})`;
        ctx.beginPath(); ctx.arc(px, py, 2.8, 0, Math.PI * 2); ctx.fill();
      });
      state.holes.forEach(hp => {
        const px = (hp.x * 0.72 + hp.vx * tNorm) * w;
        const py = (subY / h + (hp.y - 0.24) * 0.7 + hp.vy * tNorm) * h;
        ctx.fillStyle = `rgba(251, 113, 133, ${pulseAlpha})`;
        ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 10.5px JetBrains Mono, monospace';
      ctx.fillText(compact ? 'SILICON p-SUBSTRATE · Fire or tap a bit!' : 'SILICON p-SUBSTRATE · Fire Cosmic Neutron or click any bit cell!', 18, compact ? 18 : 22);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#64748b';
    ctx.font = '10.5px Outfit, sans-serif';
    ctx.fillText('p-Type Substrate (e⁻ / h⁺ Collection)', 16 + spanW / 2, subY + subH - 10);

    ctx.restore();
    requestAnimationFrame(drawPhysicsCanvas);
  }

  document.addEventListener('DOMContentLoaded', () => {
    canvas = document.getElementById('strike-canvas');
    if (canvas) ctx = canvas.getContext('2d');
    resetArray();
    requestAnimationFrame(drawPhysicsCanvas);

    window.SEULab = {
      setMode,
      setEnv,
      setNode,
      toggleScrub,
      fireStrike,
      toggleStorm,
      resetArray,
      getState: () => ({ ...state })
    };
  });
})();
