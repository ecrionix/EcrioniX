/* EcrioniX — 74HC595 8-Bit Shift Register Interactive 16-Pin Teardown & Simulator
 * Verified against TI SN74HC595 (SCLS041I) datasheet:
 *   Pins 1-7: QB..QH, Pin 8: GND, Pin 9: QH' (always active, from shift reg),
 *   Pin 10: SRCLR# (async active-LOW, clears shift reg only),
 *   Pin 11: SRCLK (rising edge), Pin 12: RCLK (rising edge),
 *   Pin 13: OE# (active-LOW 3-state enable for QA..QH only),
 *   Pin 14: SER (serial data in), Pin 15: QA, Pin 16: VCC (2.0-6.0 V, ±70 mA ICC max).
 */
(function () {
  'use strict';

  var PINS = [
    { n: 1,  name: 'QB',     dir: 'OUT (3-State)', role: 'Parallel Output Bit 1 (from Storage Latch bit 1). Drives up to ±35 mA absolute max; keep LEDs at 5–10 mA.', trap: 'Share the 70 mA package ICC/GND budget across all 8 outputs.' },
    { n: 2,  name: 'QC',     dir: 'OUT (3-State)', role: 'Parallel Output Bit 2 (from Storage Latch bit 2). High-impedance (Hi-Z) when OE# = HIGH.', trap: 'Outputs update simultaneously only on RCLK ↑ — never while shifting.' },
    { n: 3,  name: 'QD',     dir: 'OUT (3-State)', role: 'Parallel Output Bit 3 (from Storage Latch bit 3).', trap: 'Always use a current-limiting resistor (220–470 Ω) on each LED.' },
    { n: 4,  name: 'QE',     dir: 'OUT (3-State)', role: 'Parallel Output Bit 4 (from Storage Latch bit 4).', trap: 'Do not tie outputs directly together to avoid bus contention.' },
    { n: 5,  name: 'QF',     dir: 'OUT (3-State)', role: 'Parallel Output Bit 5 (from Storage Latch bit 5).', trap: 'Check active-HIGH vs common-anode LED polarity before wiring.' },
    { n: 6,  name: 'QG',     dir: 'OUT (3-State)', role: 'Parallel Output Bit 6 (from Storage Latch bit 6).', trap: 'Standard CMOS output swings rail-to-rail (0 V to VCC).' },
    { n: 7,  name: 'QH',     dir: 'OUT (3-State)', role: 'Parallel Output Bit 7 (MSB, from Storage Latch bit 7). Hi-Z when OE# = HIGH.', trap: 'Classic bug: DO NOT wire QH to the next chip SER — use QH′ (Pin 9)!' },
    { n: 8,  name: 'GND',    dir: 'POWER',         role: 'Ground reference (0 V). Current sunk by outputs driving active-LOW loads returns through Pin 8 (max 70 mA total through GND); current sourced to LEDs wired to ground enters via VCC (Pin 16, max 70 mA).', trap: 'Keep ground trace short and low-inductance when switching fast.' },
    { n: 9,  name: "QH'",    dir: 'OUT (Always)',  role: 'Serial Data Output (SQH) straight from Shift Register stage 7 — NOT from the Storage Latch and NOT disabled by OE#!', trap: 'Connect Chip 1 QH′ (Pin 9) → Chip 2 SER (Pin 14) to cascade 16, 24, or 64+ outputs on 3 MCU pins.' },
    { n: 10, name: 'SRCLR#', dir: 'IN (Active L)', role: 'Async Active-LOW Shift Register Clear (MR#). Resets all 8 shift D-FFs to 0 immediately — Storage Latch stays untouched until RCLK ↑.', trap: 'Floating SRCLR# causes random resets! Tie to VCC (Pin 16) if unused.' },
    { n: 11, name: 'SRCLK',  dir: 'IN (Edge ↑)',   role: 'Shift Register Clock (SHCP). On every rising edge (LOW→HIGH): SER→QA, QA→QB, ..., QG→QH.', trap: 'Noisy/long clock wires can cause double-shifting — add clean ground & 0.1 µF cap.' },
    { n: 12, name: 'RCLK',   dir: 'IN (Edge ↑)',   role: 'Storage Register (Latch) Clock (STCP). On rising edge, copies all 8 Shift Register bits simultaneously into QA–QH latches.', trap: 'Separate RCLK from SRCLK prevents LED flicker/ghosting during serial loading.' },
    { n: 13, name: 'OE#',    dir: 'IN (Active L)', role: 'Active-LOW Output Enable. LOW = QA–QH driven. HIGH = QA–QH enter Hi-Z (high impedance). Shifting, latching & QH′ keep working!', trap: 'Floating OE# leaves LEDs dark/random — tie to GND (Pin 8) if always enabled, or PWM it for global dimming!' },
    { n: 14, name: 'SER',    dir: 'IN (Data)',     role: 'Serial Data Input (DS). Sampled into QA on the rising edge of SRCLK.', trap: 'Respect setup time (t_su ≈ 20 ns @ 4.5 V) before raising SRCLK.' },
    { n: 15, name: 'QA',     dir: 'OUT (3-State)', role: 'Parallel Output Bit 0 (LSB, from Storage Latch bit 0). Located on the RIGHT side above VCC!', trap: 'Beginners often look on the left side for QA — left side starts at QB (Pin 1)!' },
    { n: 16, name: 'VCC',    dir: 'POWER',         role: 'Positive Supply: 2.0 V to 6.0 V (3.3 V or 5 V typical). Absolute max total ICC = ±70 mA across package.', trap: 'Place a 0.1 µF ceramic decoupling capacitor right between Pin 16 (VCC) and Pin 8 (GND).' }
  ];

  var state = {
    layer: 4,          // 1..4 chip teardown layer
    selectedPin: 9,    // default highlight QH' (most interesting pin!)
    cascade: false,    // false = 1 chip (8 LEDs), true = 2 chips (16 LEDs)
    ser: 1,
    oeLow: true,       // true = OE#=LOW (outputs enabled), false = Hi-Z
    shift: new Array(16).fill(0),
    latch: new Array(16).fill(0),
    ledMa: 10,         // assumed mA per ON LED for package budget calc
    autoTimer: null,
    log: 'Ready! Set SER=1 or 0, pulse SRCLK ↑ to shift bits in, then pulse RCLK ↑ to latch to the LEDs.'
  };

  function bitCount() { return state.cascade ? 16 : 8; }

  function pulseShift() {
    var oldSer = state.ser;
    for (var i = 15; i >= 1; i--) {
      state.shift[i] = state.shift[i - 1];
    }
    state.shift[0] = oldSer;
    var qhPrime = state.shift[7];
    state.log = 'SRCLK ↑: Shifted SER=' + oldSer + ' into QA. Chip 1 QH′ is now ' + qhPrime + (state.cascade ? ' → fed into Chip 2 SER!' : ' (Storage Latch unchanged until RCLK ↑).');
    renderSim();
  }

  function pulseLatch() {
    var n = bitCount();
    for (var i = 0; i < n; i++) state.latch[i] = state.shift[i];
    state.log = 'RCLK ↑: Copied all ' + n + ' Shift Register bits to Storage Latches simultaneously — zero flicker!';
    renderSim();
  }

  function pulseClear() {
    var n = bitCount();
    for (var i = 0; i < n; i++) state.shift[i] = 0;
    state.log = 'SRCLR# LOW pulse: Cleared Shift Register to 0! Notice LEDs keep old Latch state until you press RCLK ↑.';
    renderSim();
  }

  function resetSim() {
    stopAuto();
    state.shift = new Array(16).fill(0);
    state.latch = new Array(16).fill(0);
    state.ser = 1;
    state.oeLow = true;
    state.log = 'Cleared both Shift Register and Storage Latch.';
    renderSim();
  }

  function stopAuto() {
    if (state.autoTimer) {
      clearInterval(state.autoTimer);
      state.autoTimer = null;
    }
  }

  function shiftBytePreset(val) {
    stopAuto();
    // Queue 8 bits MSB-first so QA=bit0 .. QH=bit7 after 8 clocks!
    var bits = [];
    for (var b = 7; b >= 0; b--) bits.push((val >> b) & 1);
    var idx = 0;
    state.log = 'Auto-shifting 0x' + val.toString(16).toUpperCase().padStart(2, '0') + ' (MSB first) into SER...';
    renderSim();
    state.autoTimer = setInterval(function () {
      if (idx < bits.length) {
        state.ser = bits[idx++];
        pulseShift();
      } else {
        stopAuto();
        pulseLatch();
      }
    }, 220);
  }

  function renderChipSvg() {
    var host = document.getElementById('hc-chip-svg');
    if (!host) return;

    var W = 680;
    var H = 400;
    var pkgX = 190;
    var pkgY = 34;
    var pkgW = 300;
    var pkgH = 332;
    var parts = [];

    parts.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Interactive 16-pin PDIP 74HC595 shift register teardown diagram" style="width:100%;height:auto;display:block">');
    parts.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="12" fill="var(--hc-canvas)"/>');

    // Draw 16 metal pins (left 1..8 top-to-bottom, right 16..9 top-to-bottom)
    for (var i = 0; i < 8; i++) {
      var y = 64 + i * 39;
      var lPin = PINS[i];        // 1..8
      var rPin = PINS[15 - i];   // 16..9
      var lSel = state.selectedPin === lPin.n;
      var rSel = state.selectedPin === rPin.n;

      // Left pin (full invisible hit rect spans pin label + gap + metal leg)
      parts.push('<g class="hc-pin-hit" data-pin="' + lPin.n + '" style="cursor:pointer">');
      parts.push('<rect x="14" y="' + (y - 16) + '" width="180" height="32" rx="4" fill="transparent"/>');
      parts.push('<rect x="138" y="' + (y - 9) + '" width="54" height="18" rx="3" fill="' + (lSel ? '#0284c7' : '#94a3b8') + '"/>');
      parts.push('<text x="128" y="' + (y + 4) + '" text-anchor="end" font-size="11.5" font-weight="700" font-family="JetBrains Mono,monospace" fill="' + (lSel ? '#0284c7' : 'var(--t-bright)') + '">' + lPin.n + ' &middot; ' + lPin.name + '</text>');
      parts.push('</g>');

      // Right pin (full invisible hit rect spans metal leg + gap + pin label)
      parts.push('<g class="hc-pin-hit" data-pin="' + rPin.n + '" style="cursor:pointer">');
      parts.push('<rect x="486" y="' + (y - 16) + '" width="180" height="32" rx="4" fill="transparent"/>');
      parts.push('<rect x="488" y="' + (y - 9) + '" width="54" height="18" rx="3" fill="' + (rSel ? '#0284c7' : '#94a3b8') + '"/>');
      parts.push('<text x="552" y="' + (y + 4) + '" text-anchor="start" font-size="11.5" font-weight="700" font-family="JetBrains Mono,monospace" fill="' + (rSel ? '#0284c7' : 'var(--t-bright)') + '">' + rPin.n + ' &middot; ' + rPin.name + '</text>');
      parts.push('</g>');
    }

    // Package body based on teardown layer
    if (state.layer === 1) {
      parts.push('<rect x="' + pkgX + '" y="' + pkgY + '" width="' + pkgW + '" height="' + pkgH + '" rx="12" fill="#1f2937" stroke="#475569" stroke-width="2"/>');
      // Pin-1 notch & dot
      parts.push('<path d="M 318 34 A 22 22 0 0 0 362 34" fill="var(--hc-canvas)" stroke="#475569" stroke-width="1.5"/>');
      parts.push('<circle cx="222" cy="64" r="8" fill="#475569"/>');
      parts.push('<text x="340" y="176" text-anchor="middle" font-size="23" font-weight="800" font-family="JetBrains Mono,monospace" fill="#e2e8f0">SN74HC595N</text>');
      parts.push('<text x="340" y="204" text-anchor="middle" font-size="12" font-family="JetBrains Mono,monospace" fill="#94a3b8">PDIP-16 &bull; 2V–6V CMOS</text>');
      parts.push('<text x="340" y="226" text-anchor="middle" font-size="11" font-family="JetBrains Mono,monospace" fill="#64748b">8-Bit Shift Reg + Latch</text>');
      parts.push('<text x="340" y="340" text-anchor="middle" font-size="10.5" fill="#94a3b8">Layer 1: Epoxy Molded Package (click any pin!)</text>');
    } else if (state.layer === 2) {
      parts.push('<rect x="' + pkgX + '" y="' + pkgY + '" width="' + pkgW + '" height="' + pkgH + '" rx="12" fill="rgba(30,41,59,0.22)" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6 4"/>');
      // Copper leadframe fingers
      for (var j = 0; j < 8; j++) {
        var fy = 64 + j * 39;
        parts.push('<line x1="192" y1="' + fy + '" x2="296" y2="' + (152 + j * 13) + '" stroke="#d97706" stroke-width="3.2"/>');
        parts.push('<line x1="488" y1="' + fy + '" x2="384" y2="' + (152 + j * 13) + '" stroke="#d97706" stroke-width="3.2"/>');
      }
      // Die paddle
      parts.push('<rect x="284" y="138" width="112" height="124" rx="6" fill="#92400e" stroke="#f59e0b" stroke-width="2"/>');
      parts.push('<text x="340" y="198" text-anchor="middle" font-size="11" font-weight="700" font-family="JetBrains Mono,monospace" fill="#fef3c7">Cu LEADFRAME</text>');
      parts.push('<text x="340" y="216" text-anchor="middle" font-size="9.5" fill="#fde68a">Die Paddle</text>');
      parts.push('<text x="340" y="344" text-anchor="middle" font-size="10.5" fill="var(--t-muted)">Layer 2: Decapsulated Copper Leadframe</text>');
    } else if (state.layer === 3) {
      parts.push('<rect x="' + pkgX + '" y="' + pkgY + '" width="' + pkgW + '" height="' + pkgH + '" rx="12" fill="#0f172a" stroke="#334155" stroke-width="2"/>');
      // Gold bond wires from all 16 lead tips to silicon die pads
      for (var k = 0; k < 8; k++) {
        var by = 64 + k * 39;
        var dy = 148 + k * 14.5;
        parts.push('<line x1="192" y1="' + by + '" x2="288" y2="' + dy + '" stroke="#fbbf24" stroke-width="1.35" opacity="0.9"/>');
        parts.push('<line x1="488" y1="' + by + '" x2="392" y2="' + dy + '" stroke="#fbbf24" stroke-width="1.35" opacity="0.9"/>');
        parts.push('<circle cx="288" cy="' + dy + '" r="2.1" fill="#fde68a"/>');
        parts.push('<circle cx="392" cy="' + dy + '" r="2.1" fill="#fde68a"/>');
      }
      // Silicon die
      parts.push('<rect x="284" y="138" width="112" height="124" rx="4" fill="#1e3a8a" stroke="#38bdf8" stroke-width="1.8"/>');
      parts.push('<rect x="296" y="148" width="38" height="104" rx="2" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="0.9"/>');
      parts.push('<rect x="342" y="148" width="42" height="104" rx="2" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="0.9"/>');
      parts.push('<text x="315" y="203" text-anchor="middle" font-size="8.2" font-weight="700" fill="#bae6fd" transform="rotate(-90 315 203)">SHIFT REG (8xDFF)</text>');
      parts.push('<text x="363" y="203" text-anchor="middle" font-size="8.2" font-weight="700" fill="#bbf7d0" transform="rotate(-90 363 203)">LATCH + 3-STATE</text>');
      parts.push('<text x="340" y="344" text-anchor="middle" font-size="10.5" fill="#cbd5e1">Layer 3: Silicon Die &amp; 16 Gold Bond Wires</text>');
    } else {
      // Layer 4: Clean Internal Block X-Ray
      parts.push('<rect x="' + pkgX + '" y="' + pkgY + '" width="' + pkgW + '" height="' + pkgH + '" rx="12" fill="rgba(15,23,42,0.92)" stroke="#38bdf8" stroke-width="1.8"/>');
      // Shift Register block
      parts.push('<rect x="210" y="76" width="102" height="176" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.8"/>');
      parts.push('<text x="261" y="98" text-anchor="middle" font-size="10.5" font-weight="800" font-family="JetBrains Mono,monospace" fill="#7dd3fc">8-BIT SHIFT</text>');
      parts.push('<text x="261" y="112" text-anchor="middle" font-size="9.5" fill="#bae6fd">REGISTER</text>');
      for (var s = 0; s < 8; s++) {
        var sy = 124 + s * 15;
        parts.push('<rect x="224" y="' + sy + '" width="74" height="12" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="0.9"/>');
        parts.push('<text x="261" y="' + (sy + 9) + '" text-anchor="middle" font-size="8" font-family="JetBrains Mono,monospace" fill="#e0f2fe">DFF ' + s + ': ' + state.shift[s] + '</text>');
      }

      // Parallel bus arrows Shift -> Latch
      for (var a = 0; a < 4; a++) {
        var ay = 138 + a * 30;
        parts.push('<line x1="312" y1="' + ay + '" x2="344" y2="' + ay + '" stroke="#34d399" stroke-width="1.8"/>');
        parts.push('<polygon points="344,' + (ay - 3.5) + ' 350,' + ay + ' 344,' + (ay + 3.5) + '" fill="#34d399"/>');
      }

      // Storage Latch block
      parts.push('<rect x="352" y="76" width="100" height="176" rx="8" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.8"/>');
      parts.push('<text x="402" y="98" text-anchor="middle" font-size="10.5" font-weight="800" font-family="JetBrains Mono,monospace" fill="#6ee7b7">STORAGE</text>');
      parts.push('<text x="402" y="112" text-anchor="middle" font-size="9.5" fill="#a7f3d0">LATCH + 3-ST</text>');
      for (var l = 0; l < 8; l++) {
        var ly = 124 + l * 15;
        parts.push('<rect x="364" y="' + ly + '" width="76" height="12" rx="2" fill="#0f172a" stroke="#34d399" stroke-width="0.9"/>');
        parts.push('<text x="402" y="' + (ly + 9) + '" text-anchor="middle" font-size="8" font-family="JetBrains Mono,monospace" fill="' + (state.oeLow ? '#d1fae5' : '#fcd34d') + '">Q' + String.fromCharCode(65 + l) + ': ' + (state.oeLow ? state.latch[l] : 'Z') + '</text>');
      }

      // QH' tap direct from shift reg DFF7!
      parts.push('<path d="M 261 252 L 261 337 L 488 337" fill="none" stroke="#f59e0b" stroke-width="2.2"/>');
      parts.push('<text x="270" y="330" text-anchor="start" font-size="9.0" font-weight="700" font-family="JetBrains Mono,monospace" fill="#fbbf24">QH′ (bypasses latch &amp; OE#)</text>');

      // Control bus label box
      parts.push('<rect x="210" y="268" width="242" height="44" rx="7" fill="rgba(167,139,250,0.14)" stroke="#a78bfa" stroke-width="1.2"/>');
      parts.push('<text x="331" y="286" text-anchor="middle" font-size="9.5" font-weight="700" font-family="JetBrains Mono,monospace" fill="#ddd6fe">SER(14) &bull; SRCLK↑(11) &bull; SRCLR#(10)</text>');
      parts.push('<text x="331" y="302" text-anchor="middle" font-size="9.5" font-weight="700" font-family="JetBrains Mono,monospace" fill="#ddd6fe">RCLK↑(12) &rarr; Latch &bull; OE#(13) &rarr; Tri-State</text>');
      parts.push('<text x="340" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="#38bdf8">Layer 4: Live Internal X-Ray (updates with simulator!)</text>');
    }

    parts.push('</svg>');
    host.innerHTML = parts.join('');

    host.querySelectorAll('.hc-pin-hit').forEach(function (g) {
      g.addEventListener('click', function () {
        state.selectedPin = Number(g.dataset.pin);
        renderChipSvg();
        renderPinInfo();
      });
    });
  }

  function renderPinInfo() {
    var box = document.getElementById('hc-pin-info');
    if (!box) return;
    var p = PINS.find(function (x) { return x.n === state.selectedPin; }) || PINS[8];
    box.innerHTML =
      '<div class="hc-pin-head"><strong>Pin ' + p.n + ': ' + p.name + '</strong><span>' + p.dir + '</span></div>' +
      '<p>' + p.role + '</p>' +
      '<p class="hc-trap"><strong>Common Pitfall:</strong> ' + p.trap + '</p>';
  }

  function renderSim() {
    var n = bitCount();
    var shiftRow = document.getElementById('hc-shift-row');
    var latchRow = document.getElementById('hc-latch-row');
    var ledRow = document.getElementById('hc-led-row');

    if (shiftRow) {
      shiftRow.innerHTML = '';
      for (var i = 0; i < n; i++) {
        var chipTag = i < 8 ? 'C1·' : 'C2·';
        var qName = (n === 16 ? chipTag : '') + 'Q' + String.fromCharCode(65 + (i % 8));
        var box = document.createElement('div');
        box.className = 'hc-bit ' + (state.shift[i] ? 'is-hi' : '') + (i === 7 ? ' is-qhp' : '');
        box.innerHTML = '<small>' + qName + (i === 7 ? ' (QH′)' : '') + '</small><strong>' + state.shift[i] + '</strong>';
        shiftRow.appendChild(box);
      }
    }

    if (latchRow) {
      latchRow.innerHTML = '';
      for (var j = 0; j < n; j++) {
        var lTag = j < 8 ? 'C1·' : 'C2·';
        var lName = (n === 16 ? lTag : '') + 'Q' + String.fromCharCode(65 + (j % 8));
        var lb = document.createElement('div');
        lb.className = 'hc-bit ' + (!state.oeLow ? 'is-hiz' : (state.latch[j] ? 'is-latch' : ''));
        lb.innerHTML = '<small>' + lName + '</small><strong>' + (state.oeLow ? state.latch[j] : 'Z') + '</strong>';
        latchRow.appendChild(lb);
      }
    }

    var onCountC1 = 0;
    var onCountC2 = 0;
    if (ledRow) {
      ledRow.innerHTML = '';
      for (var k = 0; k < n; k++) {
        var lit = state.oeLow && state.latch[k] === 1;
        if (lit) { if (k < 8) onCountC1++; else onCountC2++; }
        var led = document.createElement('div');
        led.className = 'hc-led ' + (lit ? 'is-on' : (!state.oeLow ? 'is-z' : ''));
        led.innerHTML = '<span class="hc-bulb"></span><small>' + (n === 16 ? (k < 8 ? 'C1·' : 'C2·') : '') + 'Q' + String.fromCharCode(65 + (k % 8)) + '</small>';
        ledRow.appendChild(led);
      }
    }

    // Current budget (worst single chip out of 70 mA ICC/GND absolute max)
    var maxChipMa = Math.max(onCountC1, onCountC2) * state.ledMa;
    var maEl = document.getElementById('hc-icc-val');
    var bar = document.getElementById('hc-icc-fill');
    if (maEl) {
      maEl.textContent = maxChipMa + ' mA / 70 mA max' + (maxChipMa > 70 ? ' — OVER LIMIT!' : (maxChipMa >= 60 ? ' — near limit' : ''));
      maEl.style.color = maxChipMa > 70 ? 'var(--t-ros)' : (maxChipMa >= 60 ? 'var(--t-amb)' : 'var(--t-grn)');
    }
    if (bar) {
      bar.style.width = Math.min(100, Math.round((maxChipMa / 70) * 100)) + '%';
      bar.style.background = maxChipMa > 70 ? '#e11d48' : (maxChipMa >= 60 ? '#d97706' : '#16a34a');
    }

    var serBtn = document.getElementById('hc-btn-ser');
    if (serBtn) {
      serBtn.textContent = 'SER (DS) = ' + state.ser + ' (Click to flip)';
      serBtn.classList.toggle('is-hi', state.ser === 1);
    }
    var oeBtn = document.getElementById('hc-btn-oe');
    if (oeBtn) {
      oeBtn.textContent = state.oeLow ? 'OE# = LOW (Outputs ON)' : 'OE# = HIGH (Hi-Z!)';
      oeBtn.classList.toggle('is-warn', !state.oeLow);
    }
    var casBtn = document.getElementById('hc-btn-cascade');
    if (casBtn) {
      casBtn.textContent = state.cascade ? 'Mode: 2 Chips (16 LEDs)' : 'Mode: 1 Chip (8 LEDs)';
      casBtn.classList.toggle('is-hi', state.cascade);
    }
    var logEl = document.getElementById('hc-log');
    if (logEl) logEl.textContent = state.log;

    // Also update live hex readout (Chip 1 QA=LSB .. QH=MSB)
    var val1 = 0;
    for (var b = 0; b < 8; b++) val1 |= (state.latch[b] << b);
    var hexEl = document.getElementById('hc-hex-val');
    if (hexEl) {
      var h1 = '0x' + val1.toString(16).toUpperCase().padStart(2, '0');
      if (state.cascade) {
        var val2 = 0;
        for (var b2 = 0; b2 < 8; b2++) val2 |= (state.latch[8 + b2] << b2);
        hexEl.textContent = 'C1: ' + h1 + '  |  C2: 0x' + val2.toString(16).toUpperCase().padStart(2, '0');
      } else {
        hexEl.textContent = 'Latch Hex: ' + h1 + '  |  QH′: ' + state.shift[7];
      }
    }

    renderChipSvg();
  }

  function init() {
    document.querySelectorAll('[data-hc-layer]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.layer = Number(btn.dataset.hcLayer);
        document.querySelectorAll('[data-hc-layer]').forEach(function (x) { x.classList.toggle('is-active', x === btn); });
        renderChipSvg();
      });
    });

    var serBtn = document.getElementById('hc-btn-ser');
    var srclkBtn = document.getElementById('hc-btn-srclk');
    var rclkBtn = document.getElementById('hc-btn-rclk');
    var clrBtn = document.getElementById('hc-btn-clr');
    var oeBtn = document.getElementById('hc-btn-oe');
    var casBtn = document.getElementById('hc-btn-cascade');
    var rstBtn = document.getElementById('hc-btn-reset');
    var maSel = document.getElementById('hc-led-ma');

    if (serBtn) serBtn.addEventListener('click', function () { state.ser = state.ser ? 0 : 1; renderSim(); });
    if (srclkBtn) srclkBtn.addEventListener('click', pulseShift);
    if (rclkBtn) rclkBtn.addEventListener('click', pulseLatch);
    if (clrBtn) clrBtn.addEventListener('click', pulseClear);
    if (oeBtn) oeBtn.addEventListener('click', function () {
      state.oeLow = !state.oeLow;
      state.log = state.oeLow ? 'OE# = LOW: Outputs QA–QH actively driven!' : 'OE# = HIGH: Outputs QA–QH are Hi-Z (Shift Reg, Latch & QH′ keep working!).';
      renderSim();
    });
    if (casBtn) casBtn.addEventListener('click', function () {
      state.cascade = !state.cascade;
      state.log = state.cascade ? 'Cascaded Chip 1 QH′ (Pin 9) → Chip 2 SER (Pin 14) — still just 3 control pins for 16 LEDs!' : 'Single 74HC595 mode (8 LEDs).';
      renderSim();
    });
    if (rstBtn) rstBtn.addEventListener('click', resetSim);
    if (maSel) maSel.addEventListener('change', function () { state.ledMa = Number(maSel.value) || 10; renderSim(); });

    document.querySelectorAll('[data-hc-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        shiftBytePreset(parseInt(btn.dataset.hcPreset, 16));
      });
    });

    renderPinInfo();
    renderSim();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
