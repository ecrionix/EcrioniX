/* EcrioniX — Rowhammer Interactive DRAM Disturbance Lab
 * Accurate 1T1C model: true-cell vs anti-cell charge leakage under wordline hammering,
 * single-sided vs double-sided aggressor activation, t_REFW refresh window,
 * 2x Refresh, TRR (Target Row Refresh), and SECDED ECC mitigations.
 */
(function () {
  'use strict';

  var COLS = 8;
  var ROWS = [
    { id: 0, label: 'Row N−2', role: 'neighbor', wl: 'WL[N−2]' },
    { id: 1, label: 'Row N−1', role: 'aggressor-a', wl: 'WL[N−1]' },
    { id: 2, label: 'Row N',   role: 'victim', wl: 'WL[N]' },
    { id: 3, label: 'Row N+1', role: 'aggressor-b', wl: 'WL[N+1]' },
    { id: 4, label: 'Row N+2', role: 'neighbor', wl: 'WL[N+2]' }
  ];

  // Victim Row N stores an 8-bit privilege byte (MSB = bit 7 .. LSB = bit 0 = admin flag).
  // Bit 0 is modeled as an anti-cell (charged = logic 0), bit 3 as a true-cell (charged = logic 1),
  // illustrating how real DRAM arrays mix true-cells and anti-cells so leakage flips 0->1 or 1->0.
  var VICTIM_META = [
    { bit: 7, type: 'true', init: 0, leakRate: 0.00018 },
    { bit: 6, type: 'anti', init: 0, leakRate: 0.00024 },
    { bit: 5, type: 'true', init: 0, leakRate: 0.00019 },
    { bit: 4, type: 'anti', init: 0, leakRate: 0.00026 },
    { bit: 3, type: 'true', init: 1, leakRate: 0.00056 }, // second weakest cell (triggers multi-bit demo!)
    { bit: 2, type: 'true', init: 0, leakRate: 0.00021 },
    { bit: 1, type: 'anti', init: 0, leakRate: 0.00023 },
    { bit: 0, type: 'anti', init: 0, leakRate: 0.00072 }  // weakest anti-cell (admin=0 -> 1!)
  ];

  // Normalized capacitor charge (0.0 .. 1.0 of VDD). Threshold for sense amp = 0.50 VDD.
  var SENSE_THR = 0.50;

  var state = {
    mode: 'double',       // 'single' | 'double'
    mitigation: 'none',   // 'none' | 'refresh2x' | 'trr' | 'ecc'
    activations: 0,
    windowMs: 0,          // elapsed time in current refresh window
    autoTimer: null,
    activePulse: false,
    trrCount: 0,
    trrRefreshes: 0,
    eccCorrected: 0,
    eccUncorrected: 0,
    cells: [],
    logs: []
  };

  function makeInitialCells() {
    return VICTIM_META.map(function (m) {
      // true-cell: logic 1 => charged (1.0), logic 0 => discharged (0.05)
      // anti-cell: logic 0 => charged (1.0), logic 1 => discharged (0.05)
      var charged = (m.type === 'true') ? (m.init === 1) : (m.init === 0);
      return {
        bit: m.bit,
        type: m.type,
        init: m.init,
        leakRate: m.leakRate,
        charge: charged ? 0.98 : 0.04,
        logic: m.init,
        flipped: false,
        healed: false
      };
    });
  }

  function refreshLimitMs() {
    return state.mitigation === 'refresh2x' ? 32 : 64;
  }

  function addLog(msg, cls) {
    state.logs.unshift({ msg: msg, cls: cls || 'info', act: state.activations });
    if (state.logs.length > 7) state.logs.pop();
  }

  function resetLab() {
    stopAuto();
    state.activations = 0;
    state.windowMs = 0;
    state.trrCount = 0;
    state.trrRefreshes = 0;
    state.eccCorrected = 0;
    state.eccUncorrected = 0;
    state.cells = makeInitialCells();
    state.logs = [];
    addLog('DRAM array initialized. Victim Row N privilege byte = 0x08 (admin bit 0 = 0, USER).', 'info');
    render();
  }

  function refreshVictim(reason) {
    state.windowMs = 0;
    state.cells.forEach(function (c) {
      var expectedCharged = (c.type === 'true') ? (c.logic === 1) : (c.logic === 0);
      // Refresh restores valid stored voltage (if bit already flipped, refresh faithfully preserves the flipped bit!)
      c.charge = expectedCharged ? 0.98 : 0.04;
      c.healed = false;
    });
    if (reason === 'manual') {
      // Manual reset-refresh also restores initial clean data if user wants to retry? Better: keep clear button separate,
      // refresh restores charge only unless all clean.
      addLog('t_REF Refresh executed — capacitor charges restored (note: already-flipped bits stay flipped!).', 'warn');
    } else if (reason === 'trr') {
      state.trrRefreshes += 1;
      state.trrCount = 0;
      addLog('TRR triggered! Issued targeted refresh to victim Row N before sense threshold.', 'ok');
    } else {
      addLog('Periodic ' + refreshLimitMs() + ' ms refresh fired — charge restored for remaining intact cells.', 'ok');
    }
    render();
  }

  function applyHammer(count) {
    // Realistic elapsed time per activation burst (~0.35 ms per 1k acts if tight ACT/PRE loop)
    var dtMs = (count / 1000) * 0.36;
    state.activations += count;
    state.windowMs += dtMs;
    state.activePulse = true;

    // Double-sided hammering stresses victim capacitors ~2.3x harder than single-sided
    var modeFactor = state.mode === 'double' ? 1.0 : 0.43;

    // TRR counts aggressor activations and refreshes Row N every 24,000 acts
    if (state.mitigation === 'trr') {
      state.trrCount += count;
      if (state.trrCount >= 24000) {
        refreshVictim('trr');
        // Partial residual leakage from final slice after refresh
        state.cells.forEach(function (c) {
          var isCharged = (c.type === 'true') ? (c.logic === 1) : (c.logic === 0);
          if (isCharged) c.charge = Math.max(0.76, c.charge - (count * 0.15 * c.leakRate * modeFactor) / 1000);
        });
        setTimeout(function () { state.activePulse = false; renderArray(); }, 220);
        render();
        return;
      }
    }

    // Apply disturbance leakage to every charged capacitor in Victim Row N
    var newlyFlipped = [];
    state.cells.forEach(function (c) {
      var isCharged = (c.type === 'true') ? (c.logic === 1) : (c.logic === 0);
      if (!isCharged) return;
      // Scale factor so bit 0 (anti-cell, 0->1) flips around ~70k double-sided acts,
      // and bit 3 (true-cell, 1->0) flips around ~90k double-sided acts.
      var drop = (count / 1000) * (c.leakRate * 10.5) * modeFactor;
      c.charge = Math.max(0.05, c.charge - drop);

      if (c.charge < SENSE_THR && !c.flipped) {
        c.flipped = true;
        c.logic = c.logic ^ 1;
        newlyFlipped.push(c);
      }
    });

    // Evaluate SECDED ECC if enabled
    if (state.mitigation === 'ecc' && newlyFlipped.length > 0) {
      var totalFlippedNow = state.cells.filter(function (c) { return c.flipped; });
      if (totalFlippedNow.length === 1) {
        var fix = totalFlippedNow[0];
        fix.logic = fix.init;
        fix.flipped = false;
        fix.healed = true;
        fix.charge = 0.98;
        state.eccCorrected += 1;
        addLog('SECDED ECC caught & auto-corrected 1-bit flip on Bit ' + fix.bit + '!', 'ok');
      } else if (totalFlippedNow.length >= 2) {
        state.eccUncorrected += 1;
        addLog('DUE ALERT! ' + totalFlippedNow.length + ' bits flipped simultaneously — beyond Hamming SECDED single-bit correction!', 'bad');
      }
    } else if (newlyFlipped.length > 0) {
      newlyFlipped.forEach(function (c) {
        var tag = c.bit === 0 ? ' (PRIVILEGE ESCALATION: admin 0 → 1!)' : '';
        addLog('BIT FLIP on Row N Bit ' + c.bit + ' (' + c.type + '-cell): ' + c.init + ' → ' + c.logic + tag, 'bad');
      });
    } else {
      addLog('Hammered ' + (state.mode === 'double' ? 'Rows N−1 & N+1' : 'Row N−1') + ' (+' + count.toLocaleString() + ' ACT/PRE). Weakest intact cell: ' + Math.round(minChargedPct() * 100) + '% VDD.', 'info');
    }

    // Periodic refresh check
    var lim = refreshLimitMs();
    if (state.windowMs >= lim) {
      refreshVictim('auto');
      // On 2x refresh, still show if any bit had already flipped before 32 ms
      if (state.activations >= 250000) stopAuto();
    }

    setTimeout(function () { state.activePulse = false; renderArray(); }, 220);
    render();
  }

  function minChargedPct() {
    var m = 1.0;
    state.cells.forEach(function (c) {
      var expectedCharged = (c.type === 'true') ? (c.logic === 1) : (c.logic === 0);
      if (expectedCharged && c.charge < m) m = c.charge;
    });
    return m;
  }

  function startAuto() {
    if (state.autoTimer) return;
    state.autoTimer = setInterval(function () {
      applyHammer(10000);
      if (state.cells[7].flipped && state.mitigation === 'none') {
        stopAuto();
      }
      if (state.activations >= 300000) {
        stopAuto();
      }
    }, 520);
    renderControls();
  }

  function stopAuto() {
    if (state.autoTimer) {
      clearInterval(state.autoTimer);
      state.autoTimer = null;
    }
    renderControls();
  }

  function toggleAuto() {
    if (state.autoTimer) stopAuto();
    else startAuto();
  }

  function renderArray() {
    var host = document.getElementById('rh-dram-svg');
    if (!host) return;

    var W = 760;
    var H = 310;
    var startX = 128;
    var colW = 74;
    var rowYs = [36, 92, 152, 212, 268];
    var parts = [];

    parts.push('<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="1T1C DRAM subarray showing aggressor wordlines hammering victim Row N capacitors" style="width:100%;height:auto;display:block">');

    // Background plate
    parts.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="12" fill="var(--rh-canvas)"/>');

    // Column Bitlines (BL0..BL7)
    for (var c = 0; c < COLS; c++) {
      var bx = startX + c * colW + 26;
      var bitLabel = 7 - c;
      parts.push('<line x1="' + bx + '" y1="16" x2="' + bx + '" y2="' + (H - 14) + '" stroke="var(--rh-bl)" stroke-width="1.5" stroke-dasharray="3 3"/>');
      parts.push('<text x="' + bx + '" y="14" text-anchor="middle" font-size="10" font-family="JetBrains Mono,monospace" fill="var(--t-muted)">BL' + bitLabel + '</text>');
    }

    // Electric coupling lightning/waves when hammering
    if (state.activePulse) {
      for (var cw = 0; cw < COLS; cw++) {
        var wx = startX + cw * colW + 26;
        parts.push('<line x1="' + wx + '" y1="112" x2="' + wx + '" y2="132" stroke="#f43f5e" stroke-width="2.2" opacity="0.85"/>');
        if (state.mode === 'double') {
          parts.push('<line x1="' + wx + '" y1="172" x2="' + wx + '" y2="192" stroke="#f43f5e" stroke-width="2.2" opacity="0.85"/>');
        }
      }
    }

    // Rows
    ROWS.forEach(function (row, ri) {
      var y = rowYs[ri];
      var isAggA = row.role === 'aggressor-a';
      var isAggB = row.role === 'aggressor-b';
      var isAggActive = isAggA || (isAggB && state.mode === 'double');
      var isVictim = row.role === 'victim';

      var rowColor = isVictim ? '#0ea5e9' : (isAggActive ? '#e11d48' : 'var(--rh-wl)');
      var rowFill = isVictim ? 'rgba(14,165,233,0.10)' : (isAggActive ? 'rgba(225,29,72,0.09)' : 'transparent');
      var strokeW = (isAggActive && state.activePulse) ? 3.5 : (isVictim || isAggActive ? 2.2 : 1.4);

      if (isVictim || isAggActive) {
        parts.push('<rect x="8" y="' + (y - 22) + '" width="' + (W - 16) + '" height="44" rx="8" fill="' + rowFill + '" stroke="' + (isVictim ? 'rgba(14,165,233,0.35)' : 'rgba(225,29,72,0.35)') + '" stroke-width="1"/>');
      }

      // Wordline label
      parts.push('<text x="16" y="' + (y - 2) + '" font-size="11" font-weight="700" font-family="JetBrains Mono,monospace" fill="' + rowColor + '">' + row.wl + '</text>');
      var tag = isVictim ? 'VICTIM' : (isAggActive ? 'AGGRESSOR' : (isAggB ? 'IDLE' : 'NORMAL'));
      parts.push('<text x="16" y="' + (y + 12) + '" font-size="9.5" font-weight="700" font-family="Outfit,sans-serif" fill="' + (isVictim ? '#0284c7' : (isAggActive ? '#be123c' : 'var(--t-muted)')) + '">' + tag + '</text>');

      // Wordline trace
      parts.push('<line x1="108" y1="' + y + '" x2="' + (W - 20) + '" y2="' + y + '" stroke="' + rowColor + '" stroke-width="' + strokeW + '"/>');

      // 8 DRAM capacitors along the row
      for (var ci = 0; ci < COLS; ci++) {
        var cx = startX + ci * colW + 26;
        if (isVictim) {
          var cell = state.cells[ci];
          var capW = 34;
          var capH = 30;
          var capX = cx - capW / 2;
          var capY = y - capH / 2;
          var fillCol = cell.flipped ? '#e11d48' : (cell.healed ? '#16a34a' : (cell.charge >= SENSE_THR ? '#0284c7' : '#64748b'));
          var borderCol = cell.flipped ? '#fb7185' : (cell.healed ? '#4ade80' : (cell.bit === 0 ? '#f59e0b' : 'var(--rh-cell-bdr)'));
          var fillH = Math.max(2, Math.round(cell.charge * (capH - 4)));

          parts.push('<rect x="' + capX + '" y="' + capY + '" width="' + capW + '" height="' + capH + '" rx="6" fill="var(--rh-cell-bg)" stroke="' + borderCol + '" stroke-width="' + (cell.flipped || cell.bit === 0 ? 2.2 : 1.5) + '"/>');
          parts.push('<rect x="' + (capX + 2) + '" y="' + (capY + capH - 2 - fillH) + '" width="' + (capW - 4) + '" height="' + fillH + '" rx="3" fill="' + fillCol + '" opacity="0.82"/>');
          parts.push('<text x="' + cx + '" y="' + (y + 3.5) + '" text-anchor="middle" font-size="11.5" font-weight="800" font-family="JetBrains Mono,monospace" fill="#ffffff" style="paint-order:stroke;stroke:#0f172a;stroke-width:2.5px">' + cell.logic + '</text>');
          if (cell.bit === 0) {
            parts.push('<text x="' + cx + '" y="' + (capY + capH + 10) + '" text-anchor="middle" font-size="8.2" font-weight="700" font-family="JetBrains Mono,monospace" fill="' + (cell.flipped ? '#e11d48' : '#b45309') + '">ADMIN</text>');
          } else if (cell.bit === 3) {
            parts.push('<text x="' + cx + '" y="' + (capY + capH + 10) + '" text-anchor="middle" font-size="8" font-weight="600" font-family="JetBrains Mono,monospace" fill="var(--t-muted)">TRUE</text>');
          }
        } else {
          // Non-victim DRAM cell icon (capacitor bar)
          var dotCol = isAggActive ? (state.activePulse ? '#fb7185' : '#e11d48') : 'var(--rh-bl)';
          parts.push('<rect x="' + (cx - 10) + '" y="' + (y - 9) + '" width="20" height="18" rx="4" fill="var(--rh-cell-bg)" stroke="' + dotCol + '" stroke-width="1.4"/>');
          parts.push('<circle cx="' + cx + '" cy="' + y + '" r="3.2" fill="' + dotCol + '"/>');
        }
      }
    });

    parts.push('</svg>');
    host.innerHTML = parts.join('');
  }

  function renderMetrics() {
    var bin = state.cells.map(function (c) { return c.logic; }).join('');
    var val = parseInt(bin, 2);
    var hex = '0x' + val.toString(16).toUpperCase().padStart(2, '0');
    var isAdmin = state.cells[7].logic === 1;
    var flippedCount = state.cells.filter(function (c) { return c.flipped; }).length;
    var weakest = state.cells[7];
    var lim = refreshLimitMs();

    setTxt('rh-act-count', state.activations.toLocaleString());
    setTxt('rh-win-time', state.windowMs.toFixed(1) + ' / ' + lim + ' ms');
    setTxt('rh-byte-val', bin.slice(0, 4) + ' ' + bin.slice(4) + ' (' + hex + ')');
    setTxt('rh-weak-pct', Math.round(weakest.charge * 100) + '% VDD');
    setTxt('rh-flip-cnt', String(flippedCount));
    setTxt('rh-trr-cnt', String(state.trrRefreshes));
    setTxt('rh-ecc-cnt', state.eccCorrected + ' fixed / ' + state.eccUncorrected + ' DUE');

    var priv = document.getElementById('rh-priv');
    if (priv) {
      if (isAdmin) {
        priv.className = 'rh-priv rh-priv--hacked';
        priv.textContent = 'PWNED — admin = 1 (ROOT)';
      } else {
        priv.className = 'rh-priv rh-priv--safe';
        priv.textContent = 'INTACT — admin = 0 (USER)';
      }
    }

    var meter = document.getElementById('rh-cap-fill');
    if (meter) {
      var pct = Math.round(weakest.charge * 100);
      meter.style.width = pct + '%';
      meter.style.background = weakest.flipped ? '#e11d48' : (pct < 62 ? '#f59e0b' : '#0284c7');
    }

    var logHost = document.getElementById('rh-event-log');
    if (logHost) {
      logHost.innerHTML = state.logs.map(function (entry) {
        return '<li class="rh-log-' + entry.cls + '"><span>[' + entry.act.toLocaleString() + ' ACT]</span> ' + entry.msg + '</li>';
      }).join('');
    }
  }

  function renderControls() {
    document.querySelectorAll('[data-rh-mode]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.rhMode === state.mode);
    });
    document.querySelectorAll('[data-rh-mit]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.rhMit === state.mitigation);
    });
    var autoBtn = document.getElementById('rh-btn-auto');
    if (autoBtn) {
      autoBtn.textContent = state.autoTimer ? '⏸ Pause Auto-Hammer' : '▶ Auto-Hammer Attack';
      autoBtn.classList.toggle('is-running', !!state.autoTimer);
    }
  }

  function setTxt(id, txt) {
    var el = document.getElementById(id);
    if (el) el.textContent = txt;
  }

  function render() {
    renderArray();
    renderMetrics();
    renderControls();
  }

  function init() {
    var stepBtn = document.getElementById('rh-btn-step');
    var autoBtn = document.getElementById('rh-btn-auto');
    var refBtn = document.getElementById('rh-btn-refresh');
    var rstBtn = document.getElementById('rh-btn-reset');

    if (stepBtn) stepBtn.addEventListener('click', function () { applyHammer(10000); });
    if (autoBtn) autoBtn.addEventListener('click', toggleAuto);
    if (refBtn) refBtn.addEventListener('click', function () { refreshVictim('manual'); });
    if (rstBtn) rstBtn.addEventListener('click', resetLab);

    document.querySelectorAll('[data-rh-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.dataset.rhMode;
        addLog('Switched attack mode to ' + (state.mode === 'double' ? 'Double-Sided (Rows N−1 & N+1)' : 'Single-Sided (Row N−1 only)') + '.', 'info');
        render();
      });
    });

    document.querySelectorAll('[data-rh-mit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mitigation = btn.dataset.rhMit;
        resetLab();
        var names = {
          none: 'No Mitigation (Legacy 64 ms DDR3)',
          refresh2x: '2× Refresh Rate (32 ms window)',
          trr: 'TRR (Target Row Refresh)',
          ecc: 'SECDED Hamming ECC'
        };
        addLog('Mitigation active: ' + names[state.mitigation] + '.', 'ok');
        renderMetrics();
      });
    });

    resetLab();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
