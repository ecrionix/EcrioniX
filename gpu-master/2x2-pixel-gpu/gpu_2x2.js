/**
 * EcrioniX GPU Master - Experiment 02: Build a 2x2 Pixel GPU
 * Interactive Simulation Engine, 2x2 Rasterizer, Dynamic Waveforms & Challenge Validator
 * 
 * Hardware Architecture:
 *   Sequential 4-pixel rasterizer (P0 -> P1 -> P2 -> P3)
 *   Scan Order: (0,0) -> (1,0) -> (0,1) -> (1,1)
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. HARDWARE STATE & PIXEL DATA
  // =========================================================================
  const pixels = [
    { name: 'P0', x: 0, y: 0, r: 255, g: 0,   b: 0   }, // Top-Left: Red
    { name: 'P1', x: 1, y: 0, r: 0,   g: 255, b: 0   }, // Top-Right: Green
    { name: 'P2', x: 0, y: 1, r: 0,   g: 0,   b: 255 }, // Bottom-Left: Blue
    { name: 'P3', x: 1, y: 1, r: 255, g: 255, b: 0   }  // Bottom-Right: Yellow
  ];

  let selectedPixelIdx = 0; // Currently focused pixel for editing
  let currentPattern = 'four-color'; // 'four-color', 'checkerboard', 'all-red', 'custom'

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
    rasterized: [false, false, false, false], // canvas rendered flags
    isRunning: false,
    timer: null,
    speedMs: 600
  };

  // Waveform History Buffer (stores cycle snapshots)
  const MAX_HISTORY = 16;
  let waveHistory = [];

  // =========================================================================
  // 2. DOM ELEMENT REFERENCES
  // =========================================================================
  const el = {
    // 2x2 Interactive Canvas Cells
    cells: [
      document.getElementById('cellP0'),
      document.getElementById('cellP1'),
      document.getElementById('cellP2'),
      document.getElementById('cellP3')
    ],
    cellHex: [
      document.getElementById('hexP0'),
      document.getElementById('hexP1'),
      document.getElementById('hexP2'),
      document.getElementById('hexP3')
    ],
    // Inspector Details
    inspectorId: document.getElementById('inspectId'),
    inspectorCoords: document.getElementById('inspectCoords'),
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
    // Raster Step Pills
    stepPills: [
      document.getElementById('stepPill0'),
      document.getElementById('stepPill1'),
      document.getElementById('stepPill2'),
      document.getElementById('stepPill3')
    ],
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
    // Waveform Canvas
    waveCanvas: document.getElementById('waveCanvas')
  };

  // =========================================================================
  // 3. PIXEL & COLOR MANAGEMENT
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
    if (index < 0 || index >= 4) return;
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

    // Update inspector
    if (el.inspectorId) el.inspectorId.textContent = `${p.name} (Pixel ${index})`;
    if (el.inspectorCoords) el.inspectorCoords.textContent = `(X=${p.x}, Y=${p.y})`;
    if (el.valR) el.valR.textContent = p.r;
    if (el.valG) el.valG.textContent = p.g;
    if (el.valB) el.valB.textContent = p.b;
    if (el.valHex) el.valHex.textContent = getHexColor(p);
    if (el.bitsR) el.bitsR.textContent = toBinary8(p.r);
    if (el.bitsG) el.bitsG.textContent = toBinary8(p.g);
    if (el.bitsB) el.bitsB.textContent = toBinary8(p.b);
  }

  function updateSelectedPixelColor(r, g, b) {
    const p = pixels[selectedPixelIdx];
    if (!p) return;

    p.r = Math.max(0, Math.min(255, r));
    p.g = Math.max(0, Math.min(255, g));
    p.b = Math.max(0, Math.min(255, b));

    // Update Cell in 2x2 Canvas
    const cell = el.cells[selectedPixelIdx];
    const hex = getHexColor(p);
    if (cell) {
      cell.style.backgroundColor = hex;
      // Contrast check for hex label
      const brightness = (p.r * 299 + p.g * 587 + p.b * 114) / 1000;
      const hexPill = el.cellHex[selectedPixelIdx];
      if (hexPill) {
        hexPill.textContent = hex;
        hexPill.style.color = brightness > 150 ? '#0F172A' : '#FFFFFF';
        hexPill.style.backgroundColor = brightness > 150 ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.7)';
      }
    }

    // Refresh Inspector
    selectPixel(selectedPixelIdx);

    // Refresh Preview Canvas
    drawPreviewCanvas();

    // Check Challenges
    checkAllChallenges();
  }

  function applyPresetColor(r, g, b) {
    if (el.sliderR) el.sliderR.value = r;
    if (el.sliderG) el.sliderG.value = g;
    if (el.sliderB) el.sliderB.value = b;
    updateSelectedPixelColor(r, g, b);
  }

  // Built-in Demos
  function applyPattern(type) {
    currentPattern = type;
    document.querySelectorAll('.pattern-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.pattern === type);
    });

    if (type === 'four-color') {
      pixels[0].r = 255; pixels[0].g = 0;   pixels[0].b = 0;   // Red
      pixels[1].r = 0;   pixels[1].g = 255; pixels[1].b = 0;   // Green
      pixels[2].r = 0;   pixels[2].g = 0;   pixels[2].b = 255; // Blue
      pixels[3].r = 255; pixels[3].g = 255; pixels[3].b = 0;   // Yellow
    } else if (type === 'checkerboard') {
      pixels[0].r = 0;   pixels[0].g = 0;   pixels[0].b = 0;   // Black
      pixels[1].r = 255; pixels[1].g = 255; pixels[1].b = 255; // White
      pixels[2].r = 255; pixels[2].g = 255; pixels[2].b = 255; // White
      pixels[3].r = 0;   pixels[3].g = 0;   pixels[3].b = 0;   // Black
    } else if (type === 'all-red') {
      pixels[0].r = 255; pixels[0].g = 0;   pixels[0].b = 0;
      pixels[1].r = 255; pixels[1].g = 0;   pixels[1].b = 0;
      pixels[2].r = 255; pixels[2].g = 0;   pixels[2].b = 0;
      pixels[3].r = 255; pixels[3].g = 0;   pixels[3].b = 0;
    }

    // Refresh all 4 cells
    pixels.forEach((p, idx) => {
      const cell = el.cells[idx];
      const hex = getHexColor(p);
      if (cell) cell.style.backgroundColor = hex;
      const hexPill = el.cellHex[idx];
      if (hexPill) {
        hexPill.textContent = hex;
        const brightness = (p.r * 299 + p.g * 587 + p.b * 114) / 1000;
        hexPill.style.color = brightness > 150 ? '#0F172A' : '#FFFFFF';
        hexPill.style.backgroundColor = brightness > 150 ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.7)';
      }
    });

    selectPixel(selectedPixelIdx);
    drawPreviewCanvas();
    checkAllChallenges();
  }

  // =========================================================================
  // 4. HARDWARE SIMULATION ENGINE (CYCLE ACCURATE)
  // =========================================================================
  function recordWaveSnapshot(clkVal) {
    waveHistory.push({
      cycle: sim.cycle,
      clk: clkVal,
      rst: sim.rst,
      start: sim.start,
      busy: sim.busy,
      valid: sim.valid,
      x: sim.outX,
      y: sim.outY,
      r: sim.outR,
      g: sim.outG,
      b: sim.outB,
      done: sim.done,
      state: sim.state,
      pixelName: sim.activePixelIdx >= 0 ? pixels[sim.activePixelIdx].name : '—'
    });

    if (waveHistory.length > MAX_HISTORY) {
      waveHistory.shift();
    }
  }

  function stepClockCycle() {
    sim.cycle++;

    // Execute Verilog always @(posedge clk) block
    if (sim.rst) {
      sim.state = STATE_IDLE;
      sim.pixelCnt = 0;
      sim.outX = 0;
      sim.outY = 0;
      sim.outR = 0;
      sim.outG = 0;
      sim.outB = 0;
      sim.valid = false;
      sim.busy = false;
      sim.done = false;
      sim.activePixelIdx = -1;
      sim.rasterized = [false, false, false, false];
    } else {
      switch (sim.state) {
        case STATE_IDLE:
          sim.done = false;
          if (sim.start) {
            sim.state = STATE_GEN;
            sim.busy = true;
            sim.pixelCnt = 0;
            sim.valid = true;
            sim.activePixelIdx = 0;
            // Emit Pixel 0
            sim.outX = pixels[0].x;
            sim.outY = pixels[0].y;
            sim.outR = pixels[0].r;
            sim.outG = pixels[0].g;
            sim.outB = pixels[0].b;
            sim.rasterized[0] = true;
            sim.start = false; // Auto clear start pulse
          } else {
            sim.valid = false;
            sim.busy = false;
            sim.activePixelIdx = -1;
          }
          break;

        case STATE_GEN:
          switch (sim.pixelCnt) {
            case 0:
              // Advance to Pixel 1
              sim.pixelCnt = 1;
              sim.outX = pixels[1].x;
              sim.outY = pixels[1].y;
              sim.outR = pixels[1].r;
              sim.outG = pixels[1].g;
              sim.outB = pixels[1].b;
              sim.valid = true;
              sim.activePixelIdx = 1;
              sim.rasterized[1] = true;
              break;

            case 1:
              // Advance to Pixel 2
              sim.pixelCnt = 2;
              sim.outX = pixels[2].x;
              sim.outY = pixels[2].y;
              sim.outR = pixels[2].r;
              sim.outG = pixels[2].g;
              sim.outB = pixels[2].b;
              sim.valid = true;
              sim.activePixelIdx = 2;
              sim.rasterized[2] = true;
              break;

            case 2:
              // Advance to Pixel 3
              sim.pixelCnt = 3;
              sim.outX = pixels[3].x;
              sim.outY = pixels[3].y;
              sim.outR = pixels[3].r;
              sim.outG = pixels[3].g;
              sim.outB = pixels[3].b;
              sim.valid = true;
              sim.activePixelIdx = 3;
              sim.rasterized[3] = true;
              break;

            case 3:
              // Completed all 4 pixels
              sim.state = STATE_DONE;
              sim.valid = false;
              sim.busy = false;
              sim.done = true;
              sim.activePixelIdx = -1;
              break;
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

    // If done in auto mode, pause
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
    // Seed initial clock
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
      el.statusActivePixel.textContent = sim.activePixelIdx >= 0 ? `${pixels[sim.activePixelIdx].name} (${sim.activePixelIdx})` : '—';
    }
    if (el.statusCoords) {
      el.statusCoords.textContent = sim.valid ? `(${sim.outX}, ${sim.outY})` : '—';
    }
    if (el.statusRGB) {
      el.statusRGB.textContent = sim.valid ? `#${toHex(sim.outR)}${toHex(sim.outG)}${toHex(sim.outB)}` : '—';
    }
    if (el.statusValid) {
      el.statusValid.textContent = sim.valid ? '1 (HIGH)' : '0 (LOW)';
      el.statusValid.className = 'status-pill-val ' + (sim.valid ? 'active-high' : '');
    }
    if (el.statusBusy) {
      el.statusBusy.textContent = sim.busy ? '1 (HIGH)' : '0 (LOW)';
      el.statusBusy.className = 'status-pill-val ' + (sim.busy ? 'active-warn' : '');
    }
    if (el.statusDone) {
      el.statusDone.textContent = sim.done ? '1 (PULSE)' : '0 (LOW)';
      el.statusDone.className = 'status-pill-val ' + (sim.done ? 'active-high' : '');
    }

    // Step pills
    el.stepPills.forEach((pill, idx) => {
      if (!pill) return;
      pill.classList.toggle('current', sim.activePixelIdx === idx);
      pill.classList.toggle('done-step', sim.rasterized[idx]);
    });

    // Probe Table
    if (el.probeState) el.probeState.textContent = `2'b0${sim.state} (${stateNames[sim.state]})`;
    if (el.probeCnt) el.probeCnt.textContent = `2'd${sim.pixelCnt}`;
    if (el.probeValid) el.probeValid.textContent = sim.valid ? "1'b1" : "1'b0";
    if (el.probeBusy) el.probeBusy.textContent = sim.busy ? "1'b1" : "1'b0";
    if (el.probeDone) el.probeDone.textContent = sim.done ? "1'b1" : "1'b0";
    if (el.probeCoords) el.probeCoords.textContent = `X=${sim.outX}, Y=${sim.outY}`;
    if (el.probeRGBHex) el.probeRGBHex.textContent = sim.valid ? `#${toHex(sim.outR)}${toHex(sim.outG)}${toHex(sim.outB)}` : "8'h00, 8'h00, 8'h00";
    if (el.probeRGBDec) el.probeRGBDec.textContent = sim.valid ? `(${sim.outR}, ${sim.outG}, ${sim.outB})` : '(0, 0, 0)';

    // Live Raster Outline Highlight on active cell
    el.cells.forEach((cell, idx) => {
      if (cell) {
        if (sim.activePixelIdx === idx && sim.valid) {
          cell.style.outline = '4px solid #10B981';
          cell.style.outlineOffset = '2px';
        } else {
          cell.style.outline = 'none';
        }
      }
    });
  }

  // =========================================================================
  // 5. TIMING DIAGRAM (HTML5 CANVAS WAVEFORMS)
  // =========================================================================
  function drawWaveforms() {
    const canvas = el.waveCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    // Background grid
    ctx.fillStyle = '#0A0F1D';
    ctx.fillRect(0, 0, width, height);

    const signals = [
      { name: 'clk', type: 'digital', color: '#38BDF8' },
      { name: 'rst', type: 'digital', color: '#EF4444' },
      { name: 'start', type: 'digital', color: '#A855F7' },
      { name: 'busy', type: 'digital', color: '#F59E0B' },
      { name: 'pixel_valid', type: 'digital', color: '#22C55E' },
      { name: 'pixel_x [1:0]', type: 'bus', color: '#60A5FA' },
      { name: 'pixel_y [1:0]', type: 'bus', color: '#60A5FA' },
      { name: 'RGB [23:0]', type: 'bus', color: '#EC4899' },
      { name: 'done', type: 'digital', color: '#10B981' }
    ];

    const labelWidth = 120;
    const availableWidth = width - labelWidth - 20;
    const visibleCycles = Math.max(8, waveHistory.length);
    const stepX = availableWidth / visibleCycles;
    const rowHeight = 28;
    const topMargin = 26;

    // Cycle header numbers
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'center';
    for (let c = 0; c < visibleCycles; c++) {
      const cx = labelWidth + c * stepX + stepX / 2;
      ctx.fillText(`C${c + 1}`, cx, 16);
      // Vertical grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(labelWidth + c * stepX, topMargin);
      ctx.lineTo(labelWidth + c * stepX, height);
      ctx.stroke();
    }

    signals.forEach((sig, sIdx) => {
      const yBase = topMargin + sIdx * rowHeight + 20;

      // Draw Signal Name Label
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillStyle = sig.color;
      ctx.textAlign = 'left';
      ctx.fillText(sig.name, 10, yBase - 4);

      // Baseline
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(labelWidth, yBase);
      ctx.lineTo(width - 10, yBase);
      ctx.stroke();

      // Render History
      ctx.strokeStyle = sig.color;
      ctx.lineWidth = 2;

      for (let i = 0; i < waveHistory.length; i++) {
        const snap = waveHistory[i];
        const xStart = labelWidth + i * stepX;
        const xEnd = xStart + stepX;

        if (sig.type === 'digital') {
          let val = false;
          if (sig.name === 'clk') val = snap.clk;
          else if (sig.name === 'rst') val = snap.rst;
          else if (sig.name === 'start') val = snap.start;
          else if (sig.name === 'busy') val = snap.busy;
          else if (sig.name === 'pixel_valid') val = snap.valid;
          else if (sig.name === 'done') val = snap.done;

          const yVal = val ? yBase - 14 : yBase;

          ctx.beginPath();
          if (i > 0) {
            const prevVal = getSignalValue(signals[sIdx], waveHistory[i - 1]);
            const yPrev = prevVal ? yBase - 14 : yBase;
            ctx.moveTo(xStart, yPrev);
            ctx.lineTo(xStart, yVal);
          } else {
            ctx.moveTo(xStart, yVal);
          }
          ctx.lineTo(xEnd, yVal);
          ctx.stroke();
        } else {
          // Bus type (e.g. coordinates or RGB)
          let busLabel = '0';
          if (sig.name === 'pixel_x [1:0]') busLabel = snap.valid ? String(snap.x) : '0';
          else if (sig.name === 'pixel_y [1:0]') busLabel = snap.valid ? String(snap.y) : '0';
          else if (sig.name === 'RGB [23:0]') busLabel = snap.valid ? snap.pixelName : '0';

          const yTop = yBase - 14;
          const yBot = yBase;

          // Hexagonal bus shape
          ctx.beginPath();
          ctx.moveTo(xStart + 3, yTop);
          ctx.lineTo(xEnd - 3, yTop);
          ctx.lineTo(xEnd, yTop + 7);
          ctx.lineTo(xEnd - 3, yBot);
          ctx.lineTo(xStart + 3, yBot);
          ctx.lineTo(xStart, yTop + 7);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
          ctx.fill();
          ctx.stroke();

          // Bus text value
          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillStyle = '#E2E8F0';
          ctx.textAlign = 'center';
          ctx.fillText(busLabel, xStart + stepX / 2, yTop + 10);
        }
      }
    });
  }

  function getSignalValue(sig, snap) {
    if (sig.name === 'clk') return snap.clk;
    if (sig.name === 'rst') return snap.rst;
    if (sig.name === 'start') return snap.start;
    if (sig.name === 'busy') return snap.busy;
    if (sig.name === 'pixel_valid') return snap.valid;
    if (sig.name === 'done') return snap.done;
    return false;
  }

  // =========================================================================
  // 6. FRAME PREVIEW & PNG EXPORT (NEAREST-NEIGHBOR)
  // =========================================================================
  function drawPreviewCanvas() {
    const canvas = el.previewCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Use sharp nearest-neighbor interpolation
    ctx.imageSmoothingEnabled = false;

    // Render 2x2 grid onto large preview
    const halfW = w / 2;
    const halfH = h / 2;

    ctx.fillStyle = getHexColor(pixels[0]);
    ctx.fillRect(0, 0, halfW, halfH);

    ctx.fillStyle = getHexColor(pixels[1]);
    ctx.fillRect(halfW, 0, halfW, halfH);

    ctx.fillStyle = getHexColor(pixels[2]);
    ctx.fillRect(0, halfH, halfW, halfH);

    ctx.fillStyle = getHexColor(pixels[3]);
    ctx.fillRect(halfW, halfH, halfW, halfH);

    // Subtle 1px grid divider line
    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(halfW, 0); ctx.lineTo(halfW, h);
    ctx.moveTo(0, halfH); ctx.lineTo(w, halfH);
    ctx.stroke();
  }

  function exportFrameAsPNG() {
    // Generate crisp 256x256 pixel enlarged image using nearest-neighbor scaling
    const offscreen = document.createElement('canvas');
    offscreen.width = 256;
    offscreen.height = 256;
    const ctx = offscreen.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    // P0: Top-Left (0..128, 0..128)
    ctx.fillStyle = getHexColor(pixels[0]);
    ctx.fillRect(0, 0, 128, 128);

    // P1: Top-Right (128..256, 0..128)
    ctx.fillStyle = getHexColor(pixels[1]);
    ctx.fillRect(128, 0, 128, 128);

    // P2: Bottom-Left (0..128, 128..256)
    ctx.fillStyle = getHexColor(pixels[2]);
    ctx.fillRect(0, 128, 128, 128);

    // P3: Bottom-Right (128..256, 128..256)
    ctx.fillStyle = getHexColor(pixels[3]);
    ctx.fillRect(128, 128, 128, 128);

    // Create download anchor
    const link = document.createElement('a');
    link.download = `ecrionix_2x2_gpu_frame_${Date.now()}.png`;
    link.href = offscreen.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // =========================================================================
  // 7. STUDENT CHALLENGES EVALUATOR
  // =========================================================================
  function checkAllChallenges() {
    // Challenge 1: Four Different Colours
    const c1Card = document.getElementById('ch1Card');
    const c1Status = document.getElementById('ch1Status');
    const c1Feedback = document.getElementById('ch1Feedback');
    const h0 = getHexColor(pixels[0]);
    const h1 = getHexColor(pixels[1]);
    const h2 = getHexColor(pixels[2]);
    const h3 = getHexColor(pixels[3]);
    const allUnique = (h0 !== h1 && h0 !== h2 && h0 !== h3 && h1 !== h2 && h1 !== h3 && h2 !== h3);
    if (allUnique) {
      if (c1Card) c1Card.classList.add('solved');
      if (c1Status) { c1Status.textContent = '✅ Solved!'; c1Status.classList.add('completed'); }
      if (c1Feedback) c1Feedback.textContent = 'Awesome! All 4 pixels have distinct colors.';
    } else {
      if (c1Card) c1Card.classList.remove('solved');
      if (c1Status) { c1Status.textContent = 'In Progress'; c1Status.classList.remove('completed'); }
      if (c1Feedback) c1Feedback.textContent = 'Make sure each of the 4 pixels has a unique RGB value.';
    }

    // Challenge 2: Checkerboard (P0==P3 and P1==P2 and P0!=P1)
    const c2Card = document.getElementById('ch2Card');
    const c2Status = document.getElementById('ch2Status');
    const c2Feedback = document.getElementById('ch2Feedback');
    const isChecker = (h0 === h3 && h1 === h2 && h0 !== h1);
    if (isChecker) {
      if (c2Card) c2Card.classList.add('solved');
      if (c2Status) { c2Status.textContent = '✅ Solved!'; c2Status.classList.add('completed'); }
      if (c2Feedback) c2Feedback.textContent = 'Perfect checkerboard! Opposite diagonals match.';
    } else {
      if (c2Card) c2Card.classList.remove('solved');
      if (c2Status) { c2Status.textContent = 'In Progress'; c2Status.classList.remove('completed'); }
      if (c2Feedback) c2Feedback.textContent = 'Set P0=P3 and P1=P2 with contrasting colors.';
    }

    // Challenge 3: All White (All #FFFFFF)
    const c3Card = document.getElementById('ch3Card');
    const c3Status = document.getElementById('ch3Status');
    const c3Feedback = document.getElementById('ch3Feedback');
    const isAllWhite = (h0 === '#FFFFFF' && h1 === '#FFFFFF' && h2 === '#FFFFFF' && h3 === '#FFFFFF');
    if (isAllWhite) {
      if (c3Card) c3Card.classList.add('solved');
      if (c3Status) { c3Status.textContent = '✅ Solved!'; c3Status.classList.add('completed'); }
      if (c3Feedback) c3Feedback.textContent = 'Spot on! Full frame saturation at RGB(255,255,255).';
    } else {
      if (c3Card) c3Card.classList.remove('solved');
      if (c3Status) { c3Status.textContent = 'In Progress'; c3Status.classList.remove('completed'); }
      if (c3Feedback) c3Feedback.textContent = 'Set Red=255, Green=255, Blue=255 on all four pixels.';
    }

    // Challenge 4: Diagonal Pattern (P0==P3 Red, others != Red)
    const c4Card = document.getElementById('ch4Card');
    const c4Status = document.getElementById('ch4Status');
    const c4Feedback = document.getElementById('ch4Feedback');
    const isDiagRed = (h0 === '#FF0000' && h3 === '#FF0000' && h1 !== '#FF0000' && h2 !== '#FF0000');
    if (isDiagRed) {
      if (c4Card) c4Card.classList.add('solved');
      if (c4Status) { c4Status.textContent = '✅ Solved!'; c4Status.classList.add('completed'); }
      if (c4Feedback) c4Feedback.textContent = 'Great! Diagonal axis (0,0) and (1,1) are illuminated.';
    } else {
      if (c4Card) c4Card.classList.remove('solved');
      if (c4Status) { c4Status.textContent = 'In Progress'; c4Status.classList.remove('completed'); }
      if (c4Feedback) c4Feedback.textContent = 'Set P0 and P3 to pure Red (#FF0000), and P1, P2 to other colors.';
    }
  }

  // Quiz-based Challenge 5
  window.checkQuizAnswer = function (option) {
    const c5Card = document.getElementById('ch5Card');
    const c5Status = document.getElementById('ch5Status');
    const c5Feedback = document.getElementById('ch5Feedback');
    if (option === '1,1') {
      if (c5Card) c5Card.classList.add('solved');
      if (c5Status) { c5Status.textContent = '✅ Solved!'; c5Status.classList.add('completed'); }
      if (c5Feedback) c5Feedback.textContent = 'Correct! In 0-indexed coordinates, bottom-right is (X=1, Y=1).';
    } else {
      if (c5Card) c5Card.classList.remove('solved');
      if (c5Status) { c5Status.textContent = 'Try Again'; c5Status.classList.remove('completed'); }
      if (c5Feedback) c5Feedback.textContent = 'Remember: X increases horizontally (0, 1), Y increases vertically (0, 1).';
    }
  };

  // Quiz-based Challenge 6
  window.checkChallenge6 = function (choice) {
    const c6Card = document.getElementById('ch6Card');
    const c6Status = document.getElementById('ch6Status');
    const c6Feedback = document.getElementById('ch6Feedback');
    if (choice === 'serialize') {
      if (c6Card) c6Card.classList.add('solved');
      if (c6Status) { c6Status.textContent = '✅ Solved!'; c6Status.classList.add('completed'); }
      if (c6Feedback) c6Feedback.textContent = 'Correct! Standard display buses (VGA/HDMI/DP) serialize pixel streams sequentially.';
    } else {
      if (c6Card) c6Card.classList.remove('solved');
      if (c6Status) { c6Status.textContent = 'Try Again'; c6Status.classList.remove('completed'); }
      if (c6Feedback) c6Feedback.textContent = 'Incorrect. Consider how display cables stream pixels one clock edge at a time.';
    }
  };

  // =========================================================================
  // 8. CLOUD ICARUS VERILOG RUNNER INTEGRATION
  // =========================================================================
  window.runIcarusSimulation = function () {
    const outputArea = document.getElementById('icarusOutputArea');
    const btn = document.getElementById('btnRunIcarus');
    if (!outputArea) return;

    outputArea.textContent = '⏳ Submitting Verilog RTL and testbench to Icarus Verilog runner...';
    if (btn) btn.disabled = true;

    // Read active RTL code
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
        if (data.stdout || data.output) {
          outputArea.textContent = data.stdout || data.output;
        } else if (data.stderr) {
          outputArea.textContent = '❌ Compiler Warning/Error:\n' + data.stderr;
        } else {
          outputArea.textContent = JSON.stringify(data, null, 2);
        }
      })
      .catch(err => {
        outputArea.textContent = '⚠️ Remote simulation service note: ' + err.message + '\n(Local behavioral RTL functional simulation remains fully operational above!)';
      })
      .finally(() => {
        if (btn) btn.disabled = false;
      });
  };

  // =========================================================================
  // 9. EVENT LISTENERS & INITIALIZATION
  // =========================================================================
  function initEvents() {
    // Cell clicks
    el.cells.forEach((cell, idx) => {
      if (cell) {
        cell.addEventListener('click', () => selectPixel(idx));
      }
    });

    // Slider inputs
    function onSliderChange() {
      const r = parseInt(el.sliderR.value, 10) || 0;
      const g = parseInt(el.sliderG.value, 10) || 0;
      const b = parseInt(el.sliderB.value, 10) || 0;
      updateSelectedPixelColor(r, g, b);
    }

    if (el.sliderR) el.sliderR.addEventListener('input', onSliderChange);
    if (el.sliderG) el.sliderG.addEventListener('input', onSliderChange);
    if (el.sliderB) el.sliderB.addEventListener('input', onSliderChange);

    // Preset color chips
    document.querySelectorAll('.preset-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const r = parseInt(chip.dataset.r, 10);
        const g = parseInt(chip.dataset.g, 10);
        const b = parseInt(chip.dataset.b, 10);
        applyPresetColor(r, g, b);
      });
    });

    // Pattern buttons
    document.querySelectorAll('.pattern-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyPattern(btn.dataset.pattern);
      });
    });

    // Sim controls
    if (el.btnStart) el.btnStart.addEventListener('click', startFrameGeneration);
    if (el.btnStep) el.btnStep.addEventListener('click', stepClockCycle);
    if (el.btnAuto) el.btnAuto.addEventListener('click', toggleAutoPlay);
    if (el.btnReset) el.btnReset.addEventListener('click', resetSimulation);

    if (el.speedSelect) {
      el.speedSelect.addEventListener('change', (e) => {
        sim.speedMs = parseInt(e.target.value, 10) || 600;
        if (sim.isRunning) {
          pauseSimulation();
          toggleAutoPlay();
        }
      });
    }

    // Export PNG
    if (el.btnExportPng) el.btnExportPng.addEventListener('click', exportFrameAsPNG);

    // Block diagram interactive hover/click
    document.querySelectorAll('.diagram-block').forEach(block => {
      block.addEventListener('click', () => {
        const info = document.getElementById('diagramInfoBox');
        if (info && block.dataset.desc) {
          info.innerHTML = `<strong>${block.dataset.title}:</strong> ${block.dataset.desc}`;
        }
      });
    });

    // Code copy buttons
    const btnCopyRtl = document.getElementById('btnCopyRtl');
    if (btnCopyRtl) {
      btnCopyRtl.addEventListener('click', () => {
        const code = document.getElementById('rtlSourceCode').textContent;
        navigator.clipboard.writeText(code).then(() => {
          btnCopyRtl.textContent = '✅ Copied!';
          setTimeout(() => btnCopyRtl.textContent = 'Copy RTL', 2000);
        });
      });
    }

    const btnCopyTb = document.getElementById('btnCopyTb');
    if (btnCopyTb) {
      btnCopyTb.addEventListener('click', () => {
        const code = document.getElementById('tbSourceCode').textContent;
        navigator.clipboard.writeText(code).then(() => {
          btnCopyTb.textContent = '✅ Copied!';
          setTimeout(() => btnCopyTb.textContent = 'Copy Testbench', 2000);
        });
      });
    }

    // Window resize waveform redraw
    window.addEventListener('resize', () => {
      if (el.waveCanvas) {
        el.waveCanvas.width = el.waveCanvas.parentElement.clientWidth || 800;
        drawWaveforms();
      }
    });
  }

  // Initialize Page
  document.addEventListener('DOMContentLoaded', () => {
    initEvents();
    if (el.waveCanvas) {
      el.waveCanvas.width = el.waveCanvas.parentElement.clientWidth || 800;
      el.waveCanvas.height = 290;
    }
    applyPattern('four-color');
    selectPixel(0);
    resetSimulation();
  });

})();
