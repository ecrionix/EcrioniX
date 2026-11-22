/**
 * EcrioniX GPU Master - Experiment 03: 4x4 Pixel GPU Grid (16 Pixels)
 * Interactive Simulation Engine, 4x4 Rasterizer, Dynamic Waveforms & Challenge Validator
 * 
 * Hardware Architecture:
 *   Sequential 16-pixel rasterizer (P0 -> P15)
 *   Scan Order: (0,0) -> (1,0) -> (2,0) -> (3,0) -> (0,1) -> ... -> (3,3)
 *   Coordinate Bit-Slicing: X = index[1:0], Y = index[3:2]
 *   Truecolor 24-bit MUX: 16 -> 1 RGB888 output
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. HARDWARE STATE & 16-PIXEL PALETTE
  // =========================================================================
  // 16 pixels: P0 to P15 organized in 4 rows (Y=0..3) of 4 columns (X=0..3)
  const defaultPalette16 = [
    // Row 0 (Y=0)
    { name: 'P0',  x: 0, y: 0, r: 239, g: 68,  b: 68  }, // Red
    { name: 'P1',  x: 1, y: 0, r: 249, g: 115, b: 22  }, // Orange
    { name: 'P2',  x: 2, y: 0, r: 245, g: 158, b: 11  }, // Amber
    { name: 'P3',  x: 3, y: 0, r: 234, g: 179, b: 8   }, // Yellow
    // Row 1 (Y=1)
    { name: 'P4',  x: 0, y: 1, r: 132, g: 204, b: 22  }, // Lime
    { name: 'P5',  x: 1, y: 1, r: 16,  g: 185, b: 129 }, // Emerald
    { name: 'P6',  x: 2, y: 1, r: 20,  g: 184, b: 166 }, // Teal
    { name: 'P7',  x: 3, y: 1, r: 6,   g: 182, b: 212 }, // Cyan
    // Row 2 (Y=2)
    { name: 'P8',  x: 0, y: 2, r: 14,  g: 165, b: 233 }, // Sky
    { name: 'P9',  x: 1, y: 2, r: 59,  g: 130, b: 246 }, // Blue
    { name: 'P10', x: 2, y: 2, r: 99,  g: 102, b: 241 }, // Indigo
    { name: 'P11', x: 3, y: 2, r: 139, g: 92,  b: 246 }, // Violet
    // Row 3 (Y=3)
    { name: 'P12', x: 0, y: 3, r: 168, g: 85,  b: 247 }, // Purple
    { name: 'P13', x: 1, y: 3, r: 217, g: 70,  b: 239 }, // Fuchsia
    { name: 'P14', x: 2, y: 3, r: 244, g: 63,  b: 94  }, // Rose
    { name: 'P15', x: 3, y: 3, r: 255, g: 255, b: 255 }  // White
  ];

  // Deep clone default palette
  let pixels = defaultPalette16.map(p => ({ ...p }));

  let selectedPixelIdx = 0; // Currently inspected pixel (0..15)
  let currentPattern = 'palette16';

  // Hardware Simulation State Registers
  const STATE_IDLE = 0;
  const STATE_GEN  = 1;
  const STATE_DONE = 2;

  let sim = {
    state: STATE_IDLE,
    pixelCnt: 0,
    cycle: 0,
    start: false,
    rst: false,
    busy: false,
    valid: false,
    done: false,
    outX: 0,
    outY: 0,
    outR: 0,
    outG: 0,
    outB: 0,
    activePixelIdx: -1,
    rasterized: new Array(16).fill(false),
    isRunning: false,
    timer: null,
    speedMs: 400
  };

  // Waveform History Buffer (stores cycle snapshots)
  const MAX_HISTORY = 32;
  let waveHistory = [];

  // =========================================================================
  // 2. DOM ELEMENT REFERENCES
  // =========================================================================
  const el = {
    // 4x4 Interactive Canvas Grid
    cells: [],
    cellHex: [],
    // Inspector Details
    inspectorId: document.getElementById('inspectId'),
    inspectorCoords: document.getElementById('inspectCoords'),
    inspectorFormula: document.getElementById('inspectFormula'),
    valR: document.getElementById('valR'),
    valG: document.getElementById('valG'),
    valB: document.getElementById('valB'),
    valHex: document.getElementById('valHex'),
    bitsR: document.getElementById('bitsR'),
    bitsG: document.getElementById('bitsG'),
    bitsB: document.getElementById('bitsB'),
    // Sliders
    sliderR: document.getElementById('sliderR'),
    sliderG: document.getElementById('sliderG'),
    sliderB: document.getElementById('sliderB'),
    badgeR: document.getElementById('badgeR'),
    badgeG: document.getElementById('badgeG'),
    badgeB: document.getElementById('badgeB'),
    // Sim Control Buttons
    btnStart: document.getElementById('btnStart'),
    btnStep: document.getElementById('btnStep'),
    btnAuto: document.getElementById('btnAuto'),
    btnReset: document.getElementById('btnReset'),
    speedSelect: document.getElementById('simSpeedSelect'),
    // Status Pills
    statusState: document.getElementById('statusState'),
    statusCycle: document.getElementById('statusCycle'),
    statusActivePixel: document.getElementById('statusActivePixel'),
    statusCoords: document.getElementById('statusCoords'),
    statusRGB: document.getElementById('statusRGB'),
    statusValid: document.getElementById('statusValid'),
    statusBusy: document.getElementById('statusBusy'),
    statusDone: document.getElementById('statusDone'),
    // Probe Table
    probeState: document.getElementById('probeState'),
    probeCnt: document.getElementById('probeCnt'),
    probeValid: document.getElementById('probeValid'),
    probeBusy: document.getElementById('probeBusy'),
    probeDone: document.getElementById('probeDone'),
    probeCoords: document.getElementById('probeCoords'),
    probeRGBHex: document.getElementById('probeRGBHex'),
    probeRGBDec: document.getElementById('probeRGBDec'),
    // Preview & Export Canvas
    previewCanvas: document.getElementById('framePreviewCanvas'),
    btnExportPng: document.getElementById('btnExportPng'),
    // Waveform Canvas & Controls
    waveCanvas: document.getElementById('waveCanvas'),
    waveZoomIn: document.getElementById('waveZoomIn'),
    waveZoomOut: document.getElementById('waveZoomOut'),
    waveFit: document.getElementById('waveFit'),
    waveReset: document.getElementById('waveReset'),
    waveZoomLevel: document.getElementById('waveZoomLevel'),
    waveCursorInfo: document.getElementById('waveCursorInfo')
  };

  // Populate 16 cell elements
  for (let i = 0; i < 16; i++) {
    el.cells.push(document.getElementById(`cellP${i}`));
    el.cellHex.push(document.getElementById(`hexP${i}`));
  }

  // =========================================================================
  // 3. COLOR & PIXEL UTILITIES
  // =========================================================================
  function toHex(val) {
    const hex = Math.max(0, Math.min(255, Math.round(val))).toString(16).toUpperCase();
    return hex.length === 1 ? '0' + hex : hex;
  }

  function getHexColor(p) {
    return `#${toHex(p.r)}${toHex(p.g)}${toHex(p.b)}`;
  }

  function toBinary8(val) {
    return Math.max(0, Math.min(255, Math.round(val))).toString(2).padStart(8, '0');
  }

  function selectPixel(index) {
    if (index < 0 || index >= 16) return;
    selectedPixelIdx = index;

    // Update selection classes on cells
    el.cells.forEach((cell, idx) => {
      if (cell) cell.classList.toggle('selected', idx === index);
    });

    const p = pixels[index];
    if (!p) return;

    // Sync sliders
    if (el.sliderR) el.sliderR.value = p.r;
    if (el.sliderG) el.sliderG.value = p.g;
    if (el.sliderB) el.sliderB.value = p.b;

    if (el.badgeR) el.badgeR.textContent = p.r;
    if (el.badgeG) el.badgeG.textContent = p.g;
    if (el.badgeB) el.badgeB.textContent = p.b;

    // Sync inspector
    if (el.inspectorId) el.inspectorId.textContent = p.name;
    if (el.inspectorCoords) el.inspectorCoords.textContent = `(X=${p.x}, Y=${p.y})`;
    if (el.inspectorFormula) {
      el.inspectorFormula.textContent = `Index = (${p.y} × 4) + ${p.x} = ${index} | Bin: 4'b${index.toString(2).padStart(4, '0')}`;
    }
    if (el.valR) el.valR.textContent = p.r;
    if (el.valG) el.valG.textContent = p.g;
    if (el.valB) el.valB.textContent = p.b;
    if (el.valHex) el.valHex.textContent = getHexColor(p);

    if (el.bitsR) el.bitsR.textContent = toBinary8(p.r);
    if (el.bitsG) el.bitsG.textContent = toBinary8(p.g);
    if (el.bitsB) el.bitsB.textContent = toBinary8(p.b);

    // Update color preview dot if present
    const prevDot = document.getElementById('inspectColorPreview');
    if (prevDot) prevDot.style.backgroundColor = getHexColor(p);
  }

  function updateSelectedPixelColor(r, g, b) {
    const p = pixels[selectedPixelIdx];
    if (!p) return;

    p.r = Math.max(0, Math.min(255, parseInt(r, 10) || 0));
    p.g = Math.max(0, Math.min(255, parseInt(g, 10) || 0));
    p.b = Math.max(0, Math.min(255, parseInt(b, 10) || 0));

    // Update grid cell
    const cell = el.cells[selectedPixelIdx];
    if (cell) {
      cell.style.backgroundColor = getHexColor(p);
    }
    const hexLabel = el.cellHex[selectedPixelIdx];
    if (hexLabel) {
      hexLabel.textContent = getHexColor(p);
    }

    // Mark as custom if user edits
    currentPattern = 'custom';
    selectPixel(selectedPixelIdx);
    renderPreviewCanvas();
    checkAllChallenges();
  }

  function applyPatternPreset(patternName) {
    currentPattern = patternName;

    // Pattern definitions for 16 pixels
    switch (patternName) {
      case 'checkerboard':
        // Alternating dark & bright cells: (x + y) % 2 === 0
        pixels.forEach((p) => {
          const isEven = (p.x + p.y) % 2 === 0;
          p.r = isEven ? 255 : 30;
          p.g = isEven ? 255 : 41;
          p.b = isEven ? 255 : 59;
        });
        break;

      case 'diagonal':
        // Primary diagonal (X === Y) in Cyan, all other 12 pixels in dark navy
        pixels.forEach((p) => {
          if (p.x === p.y) {
            // Main diagonal (P0, P5, P10, P15) -> Cyan (#06B6D4)
            p.r = 6; p.g = 182; p.b = 212;
          } else {
            // Background -> Navy (#0F172A)
            p.r = 15; p.g = 23; p.b = 42;
          }
        });
        break;

      case 'border':
        // Outer 12 pixels border Amber, inner 4 (P5, P6, P9, P10) Indigo
        pixels.forEach((p) => {
          const isBorder = (p.x === 0 || p.x === 3 || p.y === 0 || p.y === 3);
          if (isBorder) {
            p.r = 245; p.g = 158; p.b = 11; // Amber
          } else {
            p.r = 99; p.g = 102; p.b = 241; // Indigo
          }
        });
        break;

      case 'cross':
        // Center cross / plus: X in {1,2} or Y in {1,2}
        pixels.forEach((p) => {
          const isCross = (p.x === 1 || p.x === 2 || p.y === 1 || p.y === 2);
          if (isCross) {
            p.r = 16; p.g = 185; p.b = 129; // Emerald
          } else {
            p.r = 15; p.g = 23; p.b = 42;   // Navy
          }
        });
        break;

      case 'quadrants':
        // 4 distinct 2x2 quadrants
        // Q0 (top-left): Red
        // Q1 (top-right): Green
        // Q2 (bottom-left): Blue
        // Q3 (bottom-right): Yellow
        pixels.forEach((p) => {
          if (p.x < 2 && p.y < 2) {
            p.r = 239; p.g = 68; p.b = 68;   // Red
          } else if (p.x >= 2 && p.y < 2) {
            p.r = 16; p.g = 185; p.b = 129;  // Green
          } else if (p.x < 2 && p.y >= 2) {
            p.r = 59; p.g = 130; p.b = 246;  // Blue
          } else {
            p.r = 245; p.g = 158; p.b = 11;  // Yellow
          }
        });
        break;

      case 'palette16':
      default:
        // Restore default 16 vibrant colors
        pixels = defaultPalette16.map(p => ({ ...p }));
        break;
    }

    // Refresh all 16 cells in UI
    pixels.forEach((p, idx) => {
      const cell = el.cells[idx];
      if (cell) cell.style.backgroundColor = getHexColor(p);
      const hexLabel = el.cellHex[idx];
      if (hexLabel) hexLabel.textContent = getHexColor(p);
    });

    selectPixel(selectedPixelIdx);
    renderPreviewCanvas();
    checkAllChallenges();
  }

  // =========================================================================
  // 4. HARDWARE SIMULATION ENGINE (CYCLE-ACCURATE RTL EMULATION)
  // =========================================================================
  function recordWaveSnapshot(clkVal) {
    const snap = {
      cycle: sim.cycle,
      clk: clkVal,
      rst: sim.rst,
      start: sim.start,
      busy: sim.busy,
      valid: sim.valid,
      done: sim.done,
      state: sim.state,
      pixelCnt: sim.pixelCnt,
      x: sim.outX,
      y: sim.outY,
      r: sim.outR,
      g: sim.outG,
      b: sim.outB,
      pixelName: sim.activePixelIdx >= 0 ? `P${sim.activePixelIdx}` : '—'
    };

    waveHistory.push(snap);
    if (waveHistory.length > MAX_HISTORY) {
      waveHistory.shift();
    }
  }

  function stepClockCycle() {
    sim.cycle++;

    // RTL Clock Edge Evaluation
    if (sim.rst) {
      sim.state = STATE_IDLE;
      sim.pixelCnt = 0;
      sim.busy = false;
      sim.valid = false;
      sim.done = false;
      sim.outX = 0;
      sim.outY = 0;
      sim.outR = 0;
      sim.outG = 0;
      sim.outB = 0;
      sim.activePixelIdx = -1;
      sim.rasterized.fill(false);
    } else {
      switch (sim.state) {
        case STATE_IDLE:
          sim.done = false;
          if (sim.start) {
            sim.state = STATE_GEN;
            sim.pixelCnt = 0;
            sim.busy = true;
            sim.valid = true;
            // First pixel P0 (0,0)
            const p0 = pixels[0];
            sim.outX = p0.x;
            sim.outY = p0.y;
            sim.outR = p0.r;
            sim.outG = p0.g;
            sim.outB = p0.b;
            sim.activePixelIdx = 0;
            sim.rasterized[0] = true;
            sim.start = false; // single cycle start strobe
          } else {
            sim.busy = false;
            sim.valid = false;
            sim.activePixelIdx = -1;
          }
          break;

        case STATE_GEN:
          if (sim.pixelCnt < 15) {
            sim.pixelCnt++;
            const idx = sim.pixelCnt;
            const p = pixels[idx];
            // Hardware bit decomposition: X = index[1:0], Y = index[3:2]
            sim.outX = idx & 0x3;
            sim.outY = (idx >> 2) & 0x3;
            sim.outR = p.r;
            sim.outG = p.g;
            sim.outB = p.b;
            sim.valid = true;
            sim.busy = true;
            sim.activePixelIdx = idx;
            sim.rasterized[idx] = true;
          } else {
            // Completed all 16 pixels
            sim.state = STATE_DONE;
            sim.valid = false;
            sim.busy = false;
            sim.done = true;
            sim.activePixelIdx = -1;
          }
          break;

        case STATE_DONE:
          sim.done = false;
          sim.state = STATE_IDLE;
          break;
      }
    }

    recordWaveSnapshot(1);
    updateSimUI();
    drawWaveforms();

    // Auto-pause if done
    if (sim.state === STATE_DONE && sim.isRunning) {
      setTimeout(() => {
        pauseSimulation();
      }, sim.speedMs);
    }
  }

  function startFrameGeneration() {
    if (sim.state === STATE_IDLE) {
      sim.start = true;
      stepClockCycle();
    } else {
      stepClockCycle();
    }
  }

  function resetSimulation() {
    pauseSimulation();
    sim.rst = true;
    stepClockCycle();
    sim.rst = false;
    sim.cycle = 0;
    waveHistory = [];
    recordWaveSnapshot(0);
    updateSimUI();
    drawWaveforms();
  }

  function toggleAutoPlay() {
    if (sim.isRunning) {
      pauseSimulation();
    } else {
      sim.isRunning = true;
      if (el.btnAuto) el.btnAuto.textContent = '⏸ Pause';
      if (sim.state === STATE_IDLE && !sim.start) {
        sim.start = true;
      }
      sim.timer = setInterval(() => {
        stepClockCycle();
      }, sim.speedMs);
    }
  }

  function pauseSimulation() {
    sim.isRunning = false;
    if (sim.timer) {
      clearInterval(sim.timer);
      sim.timer = null;
    }
    if (el.btnAuto) el.btnAuto.textContent = '▶ Auto Play';
  }

  function updateSimUI() {
    // Status banner
    const stateNames = ['IDLE', 'GENERATING', 'DONE'];
    if (el.statusState) {
      el.statusState.textContent = stateNames[sim.state] || 'IDLE';
      el.statusState.className = 'status-pill-val ' + (sim.state === STATE_GEN ? 'active-warn' : (sim.state === STATE_DONE ? 'active-high' : ''));
    }
    if (el.statusCycle) el.statusCycle.textContent = sim.cycle;
    if (el.statusActivePixel) {
      el.statusActivePixel.textContent = (sim.activePixelIdx >= 0) ? `P${sim.activePixelIdx}` : 'None';
    }
    if (el.statusCoords) {
      el.statusCoords.textContent = sim.valid ? `(${sim.outX}, ${sim.outY})` : '—';
    }
    if (el.statusRGB) {
      el.statusRGB.textContent = sim.valid ? `#${toHex(sim.outR)}${toHex(sim.outG)}${toHex(sim.outB)}` : '—';
    }
    if (el.statusValid) {
      el.statusValid.textContent = sim.valid ? '1' : '0';
      el.statusValid.className = 'status-pill-val ' + (sim.valid ? 'active-high' : '');
    }
    if (el.statusBusy) {
      el.statusBusy.textContent = sim.busy ? '1' : '0';
      el.statusBusy.className = 'status-pill-val ' + (sim.busy ? 'active-warn' : '');
    }
    if (el.statusDone) {
      el.statusDone.textContent = sim.done ? '1' : '0';
      el.statusDone.className = 'status-pill-val ' + (sim.done ? 'active-high' : '');
    }

    // Probe Table
    if (el.probeState) el.probeState.textContent = stateNames[sim.state];
    if (el.probeCnt) el.probeCnt.textContent = `${sim.pixelCnt} (4'b${sim.pixelCnt.toString(2).padStart(4, '0')})`;
    if (el.probeValid) el.probeValid.textContent = sim.valid ? '1 (HIGH)' : '0 (LOW)';
    if (el.probeBusy) el.probeBusy.textContent = sim.busy ? '1 (HIGH)' : '0 (LOW)';
    if (el.probeDone) el.probeDone.textContent = sim.done ? '1 (PULSE)' : '0 (IDLE)';
    if (el.probeCoords) el.probeCoords.textContent = sim.valid ? `X=${sim.outX}, Y=${sim.outY}` : 'X=0, Y=0';
    if (el.probeRGBHex) el.probeRGBHex.textContent = sim.valid ? `#${toHex(sim.outR)}${toHex(sim.outG)}${toHex(sim.outB)}` : '#000000';
    if (el.probeRGBDec) el.probeRGBDec.textContent = sim.valid ? `(${sim.outR}, ${sim.outG}, ${sim.outB})` : '(0, 0, 0)';

    // Live Raster Highlight on 4x4 Grid Cells
    el.cells.forEach((cell, idx) => {
      if (cell) {
        if (sim.activePixelIdx === idx && sim.valid) {
          cell.classList.add('active-raster');
        } else {
          cell.classList.remove('active-raster');
        }
      }
    });

    renderPreviewCanvas();
  }

  // =========================================================================
  // 5. HIGH-DPI TIMING DIAGRAM (WAVEFORMS ENGINE)
  // =========================================================================
  let waveZoom = 1.0;
  let waveHoverIndex = null;

  function drawWaveforms() {
    const canvas = el.waveCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const signals = [
      { name: 'clk',                type: 'digital', color: '#38BDF8' },
      { name: 'rst',                type: 'digital', color: '#EF4444' },
      { name: 'start',              type: 'digital', color: '#A855F7' },
      { name: 'busy',               type: 'digital', color: '#F59E0B' },
      { name: 'pixel_valid',        type: 'digital', color: '#22C55E' },
      { name: 'pixel_x [1:0]',      type: 'bus_x',   color: '#60A5FA' },
      { name: 'pixel_y [1:0]',      type: 'bus_y',   color: '#818CF8' },
      { name: 'pixel_index [3:0]',  type: 'bus_idx', color: '#C084FC' },
      { name: 'RGB [23:0]',         type: 'bus_rgb', color: '#EC4899' },
      { name: 'done',               type: 'digital', color: '#10B981' }
    ];

    const labelWidth = 150;
    const rowHeight = 34;
    const topMargin = 32;
    const cssHeight = topMargin + signals.length * rowHeight + 10;

    // High-DPI Scaling via Device Pixel Ratio
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const parentWidth = (canvas.parentElement ? canvas.parentElement.clientWidth : 900) || 900;
    const basePlotWidth = Math.max(500, parentWidth - labelWidth - 30);
    const count = Math.max(16, waveHistory.length);
    const stepX = Math.max(48, Math.round((basePlotWidth / count) * waveZoom));
    const totalCssWidth = Math.max(parentWidth, labelWidth + waveHistory.length * stepX + 60);

    canvas.style.width = totalCssWidth + 'px';
    canvas.style.height = cssHeight + 'px';

    if (canvas.width !== Math.round(totalCssWidth * dpr) || canvas.height !== Math.round(cssHeight * dpr)) {
      canvas.width = Math.round(totalCssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
    }

    ctx.resetTransform ? ctx.resetTransform() : ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Clear background
    ctx.fillStyle = '#090D16';
    ctx.fillRect(0, 0, totalCssWidth, cssHeight);

    // 1. Grid, Column Glows and Cycle Headers
    for (let i = 0; i < waveHistory.length; i++) {
      const snap = waveHistory[i];
      const x0 = labelWidth + i * stepX;

      // Active Valid Strobe Background Glow
      if (snap.valid) {
        ctx.fillStyle = 'rgba(34, 197, 94, 0.08)';
        ctx.fillRect(x0, topMargin, stepX, cssHeight - topMargin);
      }

      // Vertical Grid Line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, topMargin);
      ctx.lineTo(x0, cssHeight);
      ctx.stroke();

      // Cycle Header Text
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillStyle = (waveHoverIndex === i) ? '#38BDF8' : '#94A3B8';
      ctx.textAlign = 'center';
      ctx.fillText(`C${snap.cycle}`, x0 + stepX / 2, 14);

      // Simulation Time in Nanoseconds (100MHz = 10ns clock period)
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#64748B';
      ctx.fillText(`${snap.cycle * 10}ns`, x0 + stepX / 2, 26);
    }

    // 2. Horizontal Signal Rows
    signals.forEach((sig, rIdx) => {
      const yBase = topMargin + (rIdx + 1) * rowHeight;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, yBase);
      ctx.lineTo(totalCssWidth, yBase);
      ctx.stroke();
    });

    // 3. Signal Waveform Traces
    signals.forEach((sig, rIdx) => {
      const yBase = topMargin + (rIdx + 1) * rowHeight - 7;
      const yHigh = yBase - 18;

      for (let i = 0; i < waveHistory.length; i++) {
        const snap = waveHistory[i];
        const x0 = labelWidth + i * stepX;
        const x1 = x0 + stepX;

        if (sig.type === 'digital') {
          const val = getSignalValue(sig, snap) ? 1 : 0;
          const y = (val === 1) ? yHigh : yBase;

          ctx.strokeStyle = sig.color;
          ctx.lineWidth = 2.2;
          ctx.beginPath();

          if (i === 0) {
            ctx.moveTo(x0, y);
          } else {
            const prevVal = getSignalValue(sig, waveHistory[i - 1]) ? 1 : 0;
            const yPrev = (prevVal === 1) ? yHigh : yBase;
            ctx.moveTo(x0, yPrev);
            ctx.lineTo(x0, y);
          }
          ctx.lineTo(x1, y);
          ctx.stroke();

          // 0 or 1 indicator
          ctx.font = 'bold 10px "JetBrains Mono", monospace';
          ctx.fillStyle = (val === 1) ? sig.color : '#64748B';
          ctx.textAlign = 'center';
          ctx.fillText(String(val), x0 + stepX / 2, (val === 1 ? yHigh - 3 : yBase - 3));

        } else if (sig.type === 'bus_x' || sig.type === 'bus_y') {
          const isX = (sig.type === 'bus_x');
          const val = isX ? (snap.valid ? snap.x : 0) : (snap.valid ? snap.y : 0);
          const busLabel = isX ? `X:${val}` : `Y:${val}`;

          drawBusSegment(ctx, x0, x1, yBase, yHigh, sig.color, busLabel);

        } else if (sig.type === 'bus_idx') {
          const val = snap.valid ? snap.pixelCnt : 0;
          const busLabel = snap.valid ? `Idx:${val}` : '0';

          drawBusSegment(ctx, x0, x1, yBase, yHigh, sig.color, busLabel);

        } else if (sig.type === 'bus_rgb') {
          const hex = snap.valid ? `#${toHex(snap.r)}${toHex(snap.g)}${toHex(snap.b)}` : '#000000';
          const pName = snap.valid ? snap.pixelName : '—';

          // Hexagonal bus shape
          ctx.beginPath();
          ctx.moveTo(x0 + 4, yBase - 9);
          ctx.lineTo(x0 + 8, yHigh);
          ctx.lineTo(x1 - 8, yHigh);
          ctx.lineTo(x1 - 4, yBase - 9);
          ctx.lineTo(x1 - 8, yBase);
          ctx.lineTo(x0 + 8, yBase);
          ctx.closePath();
          ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
          ctx.fill();
          ctx.strokeStyle = sig.color;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          if (snap.valid) {
            // Color preview chip
            ctx.fillStyle = hex;
            ctx.fillRect(x0 + 6, yHigh + 3, 10, 10);
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.lineWidth = 1;
            ctx.strokeRect(x0 + 6, yHigh + 3, 10, 10);

            ctx.font = 'bold 9px "JetBrains Mono", monospace';
            ctx.fillStyle = '#F8FAFC';
            ctx.textAlign = 'left';
            ctx.fillText(`${hex} [${pName}]`, x0 + 19, yBase - 4);
          } else {
            ctx.font = 'bold 10px "JetBrains Mono", monospace';
            ctx.fillStyle = '#64748B';
            ctx.textAlign = 'center';
            ctx.fillText('0 (IDLE)', x0 + stepX / 2, yBase - 4);
          }
        }
      }
    });

    // 4. Fixed Signal Labels Gutter
    ctx.fillStyle = '#0B1120';
    ctx.fillRect(0, 0, labelWidth, cssHeight);

    // Gutter Divider Line
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(labelWidth, 0);
    ctx.lineTo(labelWidth, cssHeight);
    ctx.stroke();

    // Gutter Header
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'left';
    ctx.fillText('SIGNAL NAME', 14, 18);

    signals.forEach((sig, rIdx) => {
      const yBase = topMargin + (rIdx + 1) * rowHeight - 7;
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.fillStyle = sig.color;
      ctx.textAlign = 'left';
      ctx.fillText(sig.name, 14, yBase - 3);
    });

    // 5. Interactive Cursor Crosshair & Tooltip
    if (waveHoverIndex !== null && waveHoverIndex >= 0 && waveHoverIndex < waveHistory.length) {
      const hx = labelWidth + waveHoverIndex * stepX + stepX / 2;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(hx, topMargin);
      ctx.lineTo(hx, cssHeight);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(hx, topMargin, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawBusSegment(ctx, x0, x1, yBase, yHigh, color, label) {
    ctx.beginPath();
    ctx.moveTo(x0 + 4, yBase - 9);
    ctx.lineTo(x0 + 8, yHigh);
    ctx.lineTo(x1 - 8, yHigh);
    ctx.lineTo(x1 - 4, yBase - 9);
    ctx.lineTo(x1 - 8, yBase);
    ctx.lineTo(x0 + 8, yBase);
    ctx.closePath();
    ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = 'bold 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#F8FAFC';
    ctx.textAlign = 'center';
    ctx.fillText(label, x0 + (x1 - x0) / 2, yBase - 4);
  }

  function getSignalValue(sig, snap) {
    switch (sig.name) {
      case 'clk': return snap.clk;
      case 'rst': return snap.rst;
      case 'start': return snap.start;
      case 'busy': return snap.busy;
      case 'pixel_valid': return snap.valid;
      case 'done': return snap.done;
      default: return false;
    }
  }

  // Waveform Zoom & Pan Controls
  function setWaveZoom(val) {
    waveZoom = Math.max(0.4, Math.min(3.0, val));
    if (el.waveZoomLevel) el.waveZoomLevel.textContent = `${Math.round(waveZoom * 100)}%`;
    drawWaveforms();
  }

  // =========================================================================
  // 6. FRAME PREVIEW & CRISP 256x256 PNG EXPORT
  // =========================================================================
  function renderPreviewCanvas() {
    const canvas = el.previewCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cellW = w / 4;
    const cellH = h / 4;

    ctx.clearRect(0, 0, w, h);
    pixels.forEach((p, idx) => {
      ctx.fillStyle = getHexColor(p);
      ctx.fillRect(p.x * cellW, p.y * cellH, cellW, cellH);

      // Grid line
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.strokeRect(p.x * cellW, p.y * cellH, cellW, cellH);

      // Active raster overlay
      if (sim.activePixelIdx === idx && sim.valid) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillRect(p.x * cellW, p.y * cellH, cellW, cellH);
      }
    });
  }

  function exportFrameAsPNG() {
    // Generate crisp 256x256 pixel enlarged image using nearest-neighbor scaling
    // Each of the 4x4 pixels is enlarged to 64x64 pixels
    const offscreen = document.createElement('canvas');
    offscreen.width = 256;
    offscreen.height = 256;
    const ctx = offscreen.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const blockSize = 64;
    pixels.forEach(p => {
      ctx.fillStyle = getHexColor(p);
      ctx.fillRect(p.x * blockSize, p.y * blockSize, blockSize, blockSize);
    });

    offscreen.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = `ecrionix_4x4_gpu_frame_${Date.now()}.png`;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  }

  // =========================================================================
  // 7. STUDENT HANDS-ON CHALLENGES EVALUATOR (6 CHALLENGES)
  // =========================================================================
  function checkAllChallenges() {
    // Helper to get hex
    const h = pixels.map(p => getHexColor(p));

    // Challenge 1: Checkerboard Pattern
    // (x+y)%2 == 0 must all be Color A, and (x+y)%2 == 1 must all be Color B, A != B
    const c1Card = document.getElementById('ch1Card');
    const c1Status = document.getElementById('ch1Status');
    const c1Feedback = document.getElementById('ch1Feedback');

    const evens = [];
    const odds = [];
    pixels.forEach((p, idx) => {
      if ((p.x + p.y) % 2 === 0) evens.push(h[idx]);
      else odds.push(h[idx]);
    });
    const evenUniform = evens.every(val => val === evens[0]);
    const oddUniform = odds.every(val => val === odds[0]);
    const isChecker = evenUniform && oddUniform && (evens[0] !== odds[0]);

    if (isChecker) {
      if (c1Card) c1Card.classList.add('solved');
      if (c1Status) { c1Status.textContent = '✅ Solved!'; c1Status.classList.add('completed'); }
      if (c1Feedback) c1Feedback.textContent = 'Excellent! Complete alternating 4×4 checkerboard pattern active.';
    } else {
      if (c1Card) c1Card.classList.remove('solved');
      if (c1Status) { c1Status.textContent = 'In Progress'; c1Status.classList.remove('completed'); }
      if (c1Feedback) c1Feedback.textContent = 'Ensure all even (X+Y) cells match one color, and all odd (X+Y) cells match a second color.';
    }

    // Challenge 2: Framed Border
    // Outer 12 pixels border match Color A, inner 4 (P5, P6, P9, P10) match Color B, A != B
    const c2Card = document.getElementById('ch2Card');
    const c2Status = document.getElementById('ch2Status');
    const c2Feedback = document.getElementById('ch2Feedback');

    const borderIndices = [0, 1, 2, 3, 4, 7, 8, 11, 12, 13, 14, 15];
    const innerIndices = [5, 6, 9, 10];
    const borderVals = borderIndices.map(i => h[i]);
    const innerVals = innerIndices.map(i => h[i]);
    const borderUniform = borderVals.every(val => val === borderVals[0]);
    const innerUniform = innerVals.every(val => val === innerVals[0]);
    const isFramed = borderUniform && innerUniform && (borderVals[0] !== innerVals[0]);

    if (isFramed) {
      if (c2Card) c2Card.classList.add('solved');
      if (c2Status) { c2Status.textContent = '✅ Solved!'; c2Status.classList.add('completed'); }
      if (c2Feedback) c2Feedback.textContent = 'Superb! Outer border frame of 12 pixels encloses the inner 2×2 core.';
    } else {
      if (c2Card) c2Card.classList.remove('solved');
      if (c2Status) { c2Status.textContent = 'In Progress'; c2Status.classList.remove('completed'); }
      if (c2Feedback) c2Feedback.textContent = 'Set the 12 outer border cells to one color, and inner cells P5, P6, P9, P10 to another.';
    }

    // Challenge 3: Main Diagonal
    // P0, P5, P10, P15 (X == Y) are bright (#06B6D4 Cyan or #EF4444 Red), other 12 pixels match
    const c3Card = document.getElementById('ch3Card');
    const c3Status = document.getElementById('ch3Status');
    const c3Feedback = document.getElementById('ch3Feedback');

    const diagIndices = [0, 5, 10, 15];
    const nonDiagIndices = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14];
    const diagVals = diagIndices.map(i => h[i]);
    const nonDiagVals = nonDiagIndices.map(i => h[i]);
    const diagUniform = diagVals.every(val => val === diagVals[0]);
    const nonDiagUniform = nonDiagVals.every(val => val === nonDiagVals[0]);
    const isDiag = diagUniform && nonDiagUniform && (diagVals[0] !== nonDiagVals[0]);

    if (isDiag) {
      if (c3Card) c3Card.classList.add('solved');
      if (c3Status) { c3Status.textContent = '✅ Solved!'; c3Status.classList.add('completed'); }
      if (c3Feedback) c3Feedback.textContent = 'Great job! The primary diagonal (0,0)->(3,3) is illuminated against the background.';
    } else {
      if (c3Card) c3Card.classList.remove('solved');
      if (c3Status) { c3Status.textContent = 'In Progress'; c3Status.classList.remove('completed'); }
      if (c3Feedback) c3Feedback.textContent = 'Make pixels P0, P5, P10, P15 identical, and contrasting with all other 12 cells.';
    }

    // Challenge 4: Four Quadrants
    // Q0 (P0,P1,P4,P5), Q1 (P2,P3,P6,P7), Q2 (P8,P9,P12,P13), Q3 (P10,P11,P14,P15)
    // Each quadrant uniform, and all 4 quadrants unique
    const c4Card = document.getElementById('ch4Card');
    const c4Status = document.getElementById('ch4Status');
    const c4Feedback = document.getElementById('ch4Feedback');

    const q0 = [0, 1, 4, 5].map(i => h[i]);
    const q1 = [2, 3, 6, 7].map(i => h[i]);
    const q2 = [8, 9, 12, 13].map(i => h[i]);
    const q3 = [10, 11, 14, 15].map(i => h[i]);

    const q0Uni = q0.every(v => v === q0[0]);
    const q1Uni = q1.every(v => v === q1[0]);
    const q2Uni = q2.every(v => v === q2[0]);
    const q3Uni = q3.every(v => v === q3[0]);
    const allQUnique = (q0[0] !== q1[0] && q0[0] !== q2[0] && q0[0] !== q3[0] &&
                        q1[0] !== q2[0] && q1[0] !== q3[0] && q2[0] !== q3[0]);
    const isQuadrants = q0Uni && q1Uni && q2Uni && q3Uni && allQUnique;

    if (isQuadrants) {
      if (c4Card) c4Card.classList.add('solved');
      if (c4Status) { c4Status.textContent = '✅ Solved!'; c4Status.classList.add('completed'); }
      if (c4Feedback) c4Feedback.textContent = 'Awesome! All 4 quadrants (2×2 sub-grids) are independently painted with distinct colors.';
    } else {
      if (c4Card) c4Card.classList.remove('solved');
      if (c4Status) { c4Status.textContent = 'In Progress'; c4Status.classList.remove('completed'); }
      if (c4Feedback) c4Feedback.textContent = 'Paint each 2×2 corner quadrant with a uniform color, using 4 different colors.';
    }
  }

  // Quiz Challenge 5
  window.checkQuizChallenge5 = function (option) {
    const c5Card = document.getElementById('ch5Card');
    const c5Status = document.getElementById('ch5Status');
    const c5Feedback = document.getElementById('ch5Feedback');
    if (option === 'bit-slice') {
      if (c5Card) c5Card.classList.add('solved');
      if (c5Status) { c5Status.textContent = '✅ Solved!'; c5Status.classList.add('completed'); }
      if (c5Feedback) c5Feedback.textContent = 'Correct! Since 4 is a power of 2 (2²), division and modulo become zero-gate bit slices: X = index[1:0] and Y = index[3:2].';
    } else {
      if (c5Card) c5Card.classList.remove('solved');
      if (c5Status) { c5Status.textContent = 'Try Again'; c5Status.classList.remove('completed'); }
      if (c5Feedback) c5Feedback.textContent = 'Hint: Look at binary representation of numbers 0 to 15. How do bits relate to powers of 2?';
    }
  };

  // Quiz Challenge 6
  window.checkQuizChallenge6 = function (option) {
    const c6Card = document.getElementById('ch6Card');
    const c6Status = document.getElementById('ch6Status');
    const c6Feedback = document.getElementById('ch6Feedback');
    if (option === '625k') {
      if (c6Card) c6Card.classList.add('solved');
      if (c6Status) { c6Status.textContent = '✅ Solved!'; c6Status.classList.add('completed'); }
      if (c6Feedback) c6Feedback.textContent = 'Spot on! At 10 MHz (10,000,000 cycles/sec), a 16-pixel frame requires 16 clock cycles: 10,000,000 / 16 = 625,000 frames/sec.';
    } else {
      if (c6Card) c6Card.classList.remove('solved');
      if (c6Status) { c6Status.textContent = 'Try Again'; c6Status.classList.remove('completed'); }
      if (c6Feedback) c6Feedback.textContent = 'Divide the clock rate (10,000,000 Hz) by the number of pixels per frame (16 cycles).';
    }
  };

  // =========================================================================
  // 8. CLOUD ICARUS VERILOG RUNNER
  // =========================================================================
  window.runIcarusSimulation = function () {
    const outputArea = document.getElementById('icarusOutputArea');
    const btn = document.getElementById('btnRunIcarus');
    if (!outputArea) return;

    outputArea.textContent = '⏳ Submitting Verilog RTL and testbench to Icarus Verilog runner...';
    if (btn) btn.disabled = true;

    const rtlCode = document.getElementById('rtlSourceCode') ? document.getElementById('rtlSourceCode').textContent : '';
    const tbCode = document.getElementById('tbSourceCode') ? document.getElementById('tbSourceCode').textContent : '';

    const payload = JSON.stringify({ code: rtlCode + '\n\n' + tbCode });

    fetch('https://ecrionix-ecrionix-verilog.hf.space/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload
    })
      .then(res => res.json())
      .then(data => {
        if (btn) btn.disabled = false;
        if (data.error) {
          outputArea.textContent = `❌ Simulation Error:\n${data.error}\n${data.output || ''}`;
        } else {
          outputArea.textContent = `✅ Icarus Verilog Execution Finished:\n\n${data.output || 'No output recorded.'}`;
        }
      })
      .catch(err => {
        if (btn) btn.disabled = false;
        outputArea.textContent = `⚠️ Network/Runner Error: Unable to reach cloud simulator.\nDetails: ${err.message}\n\nYou can still run this locally using:\n  iverilog -g2001 -o sim_exp03.out rtl/pixel_generator_4x4.v tb/pixel_generator_4x4_tb.v\n  vvp sim_exp03.out`;
      });
  };

  // =========================================================================
  // 9. EVENT LISTENERS & INITIALIZATION
  // =========================================================================
  function init() {
    // 1. Grid cell click handlers
    el.cells.forEach((cell, idx) => {
      if (cell) {
        cell.addEventListener('click', () => {
          selectPixel(idx);
        });
      }
    });

    // 2. Sliders
    const handleSliderInput = () => {
      const r = el.sliderR ? el.sliderR.value : 0;
      const g = el.sliderG ? el.sliderG.value : 0;
      const b = el.sliderB ? el.sliderB.value : 0;
      updateSelectedPixelColor(r, g, b);
    };

    if (el.sliderR) el.sliderR.addEventListener('input', handleSliderInput);
    if (el.sliderG) el.sliderG.addEventListener('input', handleSliderInput);
    if (el.sliderB) el.sliderB.addEventListener('input', handleSliderInput);

    // 3. Pattern preset buttons
    const presetButtons = document.querySelectorAll('button[data-pattern]');
    presetButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pattern = e.currentTarget.getAttribute('data-pattern');
        applyPatternPreset(pattern);
        presetButtons.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
      });
    });

    // 4. Quick Color palette swatches in inspector
    const swatchButtons = document.querySelectorAll('button[data-swatch]');
    swatchButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const hex = e.currentTarget.getAttribute('data-swatch');
        if (hex && hex.length === 7) {
          const r = parseInt(hex.slice(1, 3), 16);
          const g = parseInt(hex.slice(3, 5), 16);
          const b = parseInt(hex.slice(5, 7), 16);
          updateSelectedPixelColor(r, g, b);
        }
      });
    });

    // 5. Sim buttons
    if (el.btnStart) el.btnStart.addEventListener('click', startFrameGeneration);
    if (el.btnStep) el.btnStep.addEventListener('click', stepClockCycle);
    if (el.btnAuto) el.btnAuto.addEventListener('click', toggleAutoPlay);
    if (el.btnReset) el.btnReset.addEventListener('click', resetSimulation);

    // Speed selector
    if (el.speedSelect) {
      el.speedSelect.addEventListener('change', (e) => {
        sim.speedMs = parseInt(e.target.value, 10) || 400;
        if (sim.isRunning) {
          pauseSimulation();
          toggleAutoPlay();
        }
      });
    }

    // 6. Export PNG
    if (el.btnExportPng) el.btnExportPng.addEventListener('click', exportFrameAsPNG);

    // 7. Waveform Zoom & Hover Controls
    if (el.waveZoomIn) el.waveZoomIn.addEventListener('click', () => setWaveZoom(waveZoom + 0.2));
    if (el.waveZoomOut) el.waveZoomOut.addEventListener('click', () => setWaveZoom(waveZoom - 0.2));
    if (el.waveFit) el.waveFit.addEventListener('click', () => setWaveZoom(1.0));
    if (el.waveReset) el.waveReset.addEventListener('click', () => setWaveZoom(1.0));

    if (el.waveCanvas) {
      el.waveCanvas.addEventListener('mousemove', (e) => {
        const rect = el.waveCanvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const labelWidth = 150;
        const parentWidth = (el.waveCanvas.parentElement ? el.waveCanvas.parentElement.clientWidth : 900) || 900;
        const basePlotWidth = Math.max(500, parentWidth - labelWidth - 30);
        const count = Math.max(16, waveHistory.length);
        const stepX = Math.max(48, Math.round((basePlotWidth / count) * waveZoom));

        if (mouseX >= labelWidth) {
          const idx = Math.floor((mouseX - labelWidth) / stepX);
          if (idx >= 0 && idx < waveHistory.length) {
            waveHoverIndex = idx;
            const snap = waveHistory[idx];
            if (el.waveCursorInfo) {
              const hex = snap.valid ? `#${toHex(snap.r)}${toHex(snap.g)}${toHex(snap.b)}` : '#000000';
              el.waveCursorInfo.textContent = `Cursor: Cycle ${snap.cycle} (${snap.cycle * 10}ns) | State: ${['IDLE','GEN','DONE'][snap.state]} | Valid: ${snap.valid ? 1 : 0} | X:${snap.valid ? snap.x : 0}, Y:${snap.valid ? snap.y : 0} | Index:${snap.valid ? snap.pixelCnt : 0} | RGB: ${hex}`;
            }
          } else {
            waveHoverIndex = null;
          }
        } else {
          waveHoverIndex = null;
        }
        drawWaveforms();
      });

      el.waveCanvas.addEventListener('mouseleave', () => {
        waveHoverIndex = null;
        if (el.waveCursorInfo) el.waveCursorInfo.textContent = 'Cursor: Hover over waveform to inspect cycle signals';
        drawWaveforms();
      });
    }

    // 8. Theme Change Synchronization (handles centralized /assets/theme-toggle.js)
    window.addEventListener('ecx-theme-change', () => {
      drawWaveforms();
    });

    // 9. Initial Render
    applyPatternPreset('palette16');
    selectPixel(0);
    recordWaveSnapshot(0);
    updateSimUI();
    drawWaveforms();
    window.addEventListener('resize', drawWaveforms);
  }

  // Run on DOM load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
