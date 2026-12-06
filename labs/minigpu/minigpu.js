// =============================================================================
// Project: EcrioniX MiniGPU - Cycle-Accurate 2D Graphics Processor
// File:    minigpu.js
// Purpose: Interactive Architecture Diagram, Graphics Studio, Dual Simulation
//          Engine & VCD Timing Waveform Viewer
// Author:  EcrioniX Hardware Engineering Team (https://ecrionix.org)
// =============================================================================

(function() {
  'use strict';

  // State Management
  const state = {
    resolution: { width: 160, height: 120, totalPixels: 19200 },
    commandQueue: [],
    selectedBlock: 'rasterizer_controller',
    activeTab: 'tab-module',
    diagramZoom: 1.0,
    diagramPan: { x: 0, y: 0 },
    isPanning: false,
    panStart: { x: 0, y: 0 },
    waveVisibleCycles: 48,
    waveHoverIdx: -1,
    diagramRefs: null,

    // Hardware Stepper State (Cycle-Accurate RTL Model)
    stepper: {
      running: false,
      rafId: null,
      lastFrameTime: 0,
      cycleAccumulator: 0,
      speedHz: 2500, // Clocks per second during playback
      clk: 0,
      cycleCount: 0,
      rst_n: 1,

      // Host Interface & FIFO
      cmd_ready: true,
      fifo_wr_en: false,
      fifo_rd_en: false,
      fifo_mem: [],
      fifo_wr_ptr: 0,
      fifo_rd_ptr: 0,
      fifo_count: 0,

      // Decoder
      dec_state: 0, // 0=IDLE, 1=WAIT, 2=POP
      cmd_valid: false,
      cur_cmd: null,

      // Rasterizer Controller
      raster_state: 0, // 0=IDLE, 1=SETUP, 2=RASTERIZE, 3=WRITE, 4=COMPLETE
      raster_cmd: null,
      cmd_done: false,
      bbox_min_x: 0,
      bbox_max_x: 0,
      bbox_min_y: 0,
      bbox_max_y: 0,
      cur_pixel_x: 0,
      cur_pixel_y: 0,
      eval_enable: false,
      shape_hit: false,
      pixel_valid: false,
      fb_we: false,
      fb_addr: 0,
      fb_data: 0,
      total_pixels_rendered: 0,
      total_cmds_done: 0,

      // Framebuffer (19,200 x 24-bit RGB)
      framebuffer: new Uint32Array(19200),

      // Display Controller
      h_count: 0,
      v_count: 0,
      disp_x: 0,
      disp_y: 0,
      disp_rgb: 0,
      hsync: true,
      vsync: true,
      display_enable: false,
      disp_next_active: false,
      frame_tick: false,

      // Waveform cycle history
      trace: []
    }
  };

  // Default Hardware Test Scene Presets
  const PRESETS = {
    default: [
      { type: 3, name: 'Clear Screen (Black)', color: '#000000', params: {} },
      { type: 0, name: 'Red Rectangle', color: '#FF0000', params: { x0: 20, y0: 20, x1: 40, y1: 30 } },
      { type: 1, name: 'Green Circle', color: '#00FF00', params: { x0: 100, y0: 50, x1: 25 } },
      { type: 2, name: 'Blue Triangle', color: '#0000FF', params: { x0: 30, y0: 80, x1: 80, y1: 80, x2: 55, y2: 110 } },
      { type: 0, name: 'Yellow Overlap', color: '#FFFF00', params: { x0: 95, y0: 45, x1: 15, y1: 15 } }
    ],
    rgb: [
      { type: 3, name: 'Clear Screen (#0a0f1d)', color: '#0A0F1D', params: {} },
      { type: 0, name: 'Cyan Rect', color: '#00E5FF', params: { x0: 15, y0: 15, x1: 50, y1: 40 } },
      { type: 1, name: 'Magenta Circle', color: '#E040FB', params: { x0: 110, y0: 40, x1: 30 } },
      { type: 2, name: 'Amber Triangle', color: '#FFD700', params: { x0: 40, y0: 70, x1: 120, y1: 70, x2: 80, y2: 115 } }
    ],
    clear: [
      { type: 3, name: 'Clear Screen (#1E293B)', color: '#1E293B', params: {} }
    ]
  };

  // DOM Elements
  let els = {};

  function initDOMElements() {
    els = {
      // Toolbar
      btnRunBackend: document.getElementById('btnRunBackend'),
      btnPlayPause: document.getElementById('btnPlayPause'),
      btnStep1: document.getElementById('btnStep1'),
      btnStep10: document.getElementById('btnStep10'),
      btnStep100: document.getElementById('btnStep100'),
      btnStepCmd: document.getElementById('btnStepCmd'),
      btnRunAll: document.getElementById('btnRunAll'),
      btnReset: document.getElementById('btnReset'),
      speedSelect: document.getElementById('speedSelect'),
      metricCycles: document.getElementById('metricCycles'),
      metricRendered: document.getElementById('metricRendered'),
      metricCmds: document.getElementById('metricCmds'),
      metricState: document.getElementById('metricState'),

      // Studio Command Builder
      shapeSelect: document.getElementById('shapeSelect'),
      inputColor: document.getElementById('inputColor'),
      hexColor: document.getElementById('hexColor'),
      shapeParamsContainer: document.getElementById('shapeParamsContainer'),
      btnAddCommand: document.getElementById('btnAddCommand'),
      presetSelect: document.getElementById('presetSelect'),
      btnClearQueue: document.getElementById('btnClearQueue'),
      queueList: document.getElementById('queueList'),

      // Diagram
      diagramViewport: document.getElementById('diagramViewport'),
      diagramSvg: document.getElementById('diagramSvg'),
      diagramTooltip: document.getElementById('diagramTooltip'),
      hudFsm: document.getElementById('hudFsm'),
      hudFifo: document.getElementById('hudFifo'),
      hudCmd: document.getElementById('hudCmd'),
      btnZoomIn: document.getElementById('btnZoomIn'),
      btnZoomOut: document.getElementById('btnZoomOut'),
      btnZoomFit: document.getElementById('btnZoomFit'),

      // Screen & Telemetry
      fbCanvas: document.getElementById('fbCanvas'),
      pixelHoverCoord: document.getElementById('pixelHoverCoord'),
      pixelHoverColor: document.getElementById('pixelHoverColor'),
      pixelHoverAddr: document.getElementById('pixelHoverAddr'),
      telemCurPixel: document.getElementById('telemCurPixel'),
      telemFbAddr: document.getElementById('telemFbAddr'),
      telemFbWe: document.getElementById('telemFbWe'),
      telemDispScan: document.getElementById('telemDispScan'),

      // Tabs
      tabBtns: document.querySelectorAll('.mgpu-tab-btn'),
      tabContents: document.querySelectorAll('.mgpu-tab-content'),
      moduleTitle: document.getElementById('inspectModuleTitle'),
      moduleDesc: document.getElementById('inspectModuleDesc'),
      modulePorts: document.getElementById('inspectModulePorts'),
      moduleRegisters: document.getElementById('inspectModuleRegisters'),
      moduleCode: document.getElementById('inspectModuleCode'),
      moduleFileBadge: document.getElementById('moduleFileBadge'),
      moduleMetaBadge: document.getElementById('moduleMetaBadge'),
      btnDownloadModule: document.getElementById('btnDownloadModule'),
      btnCopyModuleRtl: document.getElementById('btnCopyModuleRtl'),
      btnOpenDownloadModal: document.getElementById('btnOpenDownloadModal'),
      btnToolbarDownload: document.getElementById('btnToolbarDownload'),
      btnCloseDownloadModal: document.getElementById('btnCloseDownloadModal'),
      downloadModal: document.getElementById('downloadModal'),
      consoleBox: document.getElementById('simConsoleBox'),
      waveCanvas: document.getElementById('waveCanvas'),
      waveCursorReadout: document.getElementById('waveCursorReadout'),
      btnWaveZoomIn: document.getElementById('btnWaveZoomIn'),
      btnWaveZoomOut: document.getElementById('btnWaveZoomOut'),
      btnWaveLatest: document.getElementById('btnWaveLatest')
    };
  }

  // ===========================================================================
  // 1. Graphics Studio & Command Queue Builder
  // ===========================================================================
  function updateShapeParamFields() {
    const type = parseInt(els.shapeSelect.value, 10);
    let html = '';

    if (type === 0) { // Rectangle
      html = `
        <div class="mgpu-input-row">
          <div class="mgpu-form-group">
            <label>Origin X (0..159)</label>
            <input type="number" id="p_x0" class="mgpu-input" value="20" min="0" max="159">
          </div>
          <div class="mgpu-form-group">
            <label>Origin Y (0..119)</label>
            <input type="number" id="p_y0" class="mgpu-input" value="20" min="0" max="119">
          </div>
        </div>
        <div class="mgpu-input-row">
          <div class="mgpu-form-group">
            <label>Width W (1..160)</label>
            <input type="number" id="p_x1" class="mgpu-input" value="40" min="1" max="160">
          </div>
          <div class="mgpu-form-group">
            <label>Height H (1..120)</label>
            <input type="number" id="p_y1" class="mgpu-input" value="30" min="1" max="120">
          </div>
        </div>
      `;
    } else if (type === 1) { // Circle
      html = `
        <div class="mgpu-input-row">
          <div class="mgpu-form-group">
            <label>Center X (0..159)</label>
            <input type="number" id="p_x0" class="mgpu-input" value="100" min="0" max="159">
          </div>
          <div class="mgpu-form-group">
            <label>Center Y (0..119)</label>
            <input type="number" id="p_y0" class="mgpu-input" value="50" min="0" max="119">
          </div>
        </div>
        <div class="mgpu-form-group">
          <label>Radius R (0..80)</label>
          <input type="number" id="p_x1" class="mgpu-input" value="25" min="0" max="80">
        </div>
      `;
    } else if (type === 2) { // Triangle
      html = `
        <div class="mgpu-input-row">
          <div class="mgpu-form-group">
            <label>Vertex 0 X / Y</label>
            <div style="display:flex;gap:4px">
              <input type="number" id="p_x0" class="mgpu-input" value="30" min="0" max="159">
              <input type="number" id="p_y0" class="mgpu-input" value="80" min="0" max="119">
            </div>
          </div>
          <div class="mgpu-form-group">
            <label>Vertex 1 X / Y</label>
            <div style="display:flex;gap:4px">
              <input type="number" id="p_x1" class="mgpu-input" value="80" min="0" max="159">
              <input type="number" id="p_y1" class="mgpu-input" value="80" min="0" max="119">
            </div>
          </div>
        </div>
        <div class="mgpu-form-group">
          <label>Vertex 2 X / Y</label>
          <div style="display:flex;gap:4px">
            <input type="number" id="p_x2" class="mgpu-input" value="55" min="0" max="159">
            <input type="number" id="p_y2" class="mgpu-input" value="110" min="0" max="119">
          </div>
        </div>
      `;
    } else if (type === 3) { // Clear
      html = `
        <div style="font-size:0.8rem;color:var(--mgpu-text-muted);padding:0.4rem 0;">
          Clears all 19,200 framebuffer addresses (160x120) with the selected background color.
        </div>
      `;
    }

    els.shapeParamsContainer.innerHTML = html;
  }

  function clampInt(val, minVal, maxVal, fallback) {
    const n = parseInt(val, 10);
    if (Number.isNaN(n)) return fallback;
    return Math.max(minVal, Math.min(maxVal, n));
  }

  function addCommandFromInputs() {
    const s = state.stepper;
    if (s.fifo_count >= 16) {
      if (els.consoleBox) {
        els.consoleBox.textContent = '[HOST INTERFACE] Backpressure asserted: cmd_ready_out = 0 (Command FIFO 16/16 full). Step simulation or clear queue.';
      }
      return;
    }

    const type = parseInt(els.shapeSelect.value, 10);
    const rawHex = (els.inputColor.value || '#FF0000').toUpperCase();
    const color = /^#[0-9A-F]{6}$/.test(rawHex) ? rawHex : '#FF0000';
    const cmd = { type: type, color: color, params: {} };

    const shapeNames = ['Rectangle', 'Circle', 'Triangle', 'Clear Screen'];
    cmd.name = shapeNames[type];

    if (type === 0) {
      cmd.params.x0 = clampInt(document.getElementById('p_x0').value, 0, 159, 0);
      cmd.params.y0 = clampInt(document.getElementById('p_y0').value, 0, 119, 0);
      cmd.params.x1 = clampInt(document.getElementById('p_x1').value, 1, 160, 10);
      cmd.params.y1 = clampInt(document.getElementById('p_y1').value, 1, 120, 10);
    } else if (type === 1) {
      cmd.params.x0 = clampInt(document.getElementById('p_x0').value, 0, 159, 0);
      cmd.params.y0 = clampInt(document.getElementById('p_y0').value, 0, 119, 0);
      cmd.params.x1 = clampInt(document.getElementById('p_x1').value, 0, 80, 10);
    } else if (type === 2) {
      cmd.params.x0 = clampInt(document.getElementById('p_x0').value, 0, 159, 0);
      cmd.params.y0 = clampInt(document.getElementById('p_y0').value, 0, 119, 0);
      cmd.params.x1 = clampInt(document.getElementById('p_x1').value, 0, 159, 0);
      cmd.params.y1 = clampInt(document.getElementById('p_y1').value, 0, 119, 0);
      cmd.params.x2 = clampInt(document.getElementById('p_x2').value, 0, 159, 0);
      cmd.params.y2 = clampInt(document.getElementById('p_y2').value, 0, 119, 0);
    }

    state.commandQueue.push(cmd);
    renderQueueList();

    // Enqueue directly into circular hardware FIFO at runtime (like cmd_interface -> command_fifo)
    const cmdCopy = JSON.parse(JSON.stringify(cmd));
    s.fifo_mem[s.fifo_wr_ptr] = cmdCopy;
    s.fifo_wr_ptr = (s.fifo_wr_ptr + 1) % 16;
    s.fifo_count = Math.min(16, s.fifo_count + 1);
    s.cmd_ready = (s.fifo_count < 16);
    updateUI();
    updateDiagramTelemetry();
  }

  function renderQueueList() {
    if (state.commandQueue.length === 0) {
      els.queueList.innerHTML = '<div style="padding:0.75rem;font-size:0.78rem;color:var(--mgpu-text-dim);text-align:center;">Command queue is empty. Add drawing commands above or choose a preset.</div>';
      return;
    }

    let html = '';
    state.commandQueue.forEach((cmd, idx) => {
      let desc = '';
      if (cmd.type === 0) desc = `X=${cmd.params.x0}, Y=${cmd.params.y0}, W=${cmd.params.x1}, H=${cmd.params.y1}`;
      else if (cmd.type === 1) desc = `Center=(${cmd.params.x0},${cmd.params.y0}), R=${cmd.params.x1}`;
      else if (cmd.type === 2) desc = `(${cmd.params.x0},${cmd.params.y0}) -> (${cmd.params.x1},${cmd.params.y1}) -> (${cmd.params.x2},${cmd.params.y2})`;
      else if (cmd.type === 3) desc = `Fill 160x120`;

      html += `
        <div class="mgpu-queue-item">
          <div style="display:flex;align-items:center;gap:0.5rem">
            <span class="mgpu-queue-color-swatch" style="background:${cmd.color}"></span>
            <div>
              <strong style="color:var(--mgpu-text)">${idx + 1}. ${cmd.name}</strong>
              <div style="font-size:0.72rem;color:var(--mgpu-text-muted)">${desc}</div>
            </div>
          </div>
          <button class="mgpu-btn" style="padding:0.2rem 0.4rem;font-size:0.7rem;" data-action="remove" data-index="${idx}">✕</button>
        </div>
      `;
    });
    els.queueList.innerHTML = html;

    // Attach remove handlers
    els.queueList.querySelectorAll('button[data-action="remove"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const idx = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        state.commandQueue.splice(idx, 1);
        renderQueueList();
        resetHardwareState();
      });
    });
  }

  function loadPreset(name) {
    if (PRESETS[name]) {
      state.commandQueue = JSON.parse(JSON.stringify(PRESETS[name]));
      renderQueueList();
      resetHardwareState();
    }
  }

  // ===========================================================================
  // 2. Interactive Semiconductor IP Block Diagram (Orthogonal EDA Schematic)
  // ===========================================================================
  const DIAGRAM_LAYOUT = {
    stages: [
      { x: 24, y: 50, w: 724, h: 120, title: 'STAGE 1 · HOST INTERFACE & COMMAND FIFO', tone: 'cmd' },
      { x: 24, y: 214, w: 488, h: 332, title: 'STAGE 2 · 2D RASTERIZATION PIPELINE', tone: 'pixel' },
      { x: 536, y: 214, w: 504, h: 332, title: 'STAGE 3 · DUAL-PORT VIDEO SRAM & DISPLAY', tone: 'mem' }
    ],
    blocks: [
      { id: 'cmd_interface', x: 38, y: 76, w: 180, h: 80, title: 'Host Cmd Interface', file: 'cmd_interface.v', tone: 'cmd' },
      { id: 'command_fifo', x: 288, y: 76, w: 184, h: 80, title: 'Command FIFO (16×86)', file: 'command_fifo.v', tone: 'cmd' },
      { id: 'command_decoder', x: 540, y: 76, w: 194, h: 80, title: 'Command Decoder', file: 'command_decoder.v', tone: 'cmd' },

      { id: 'rectangle_rasterizer', x: 42, y: 240, w: 168, h: 74, title: 'Rectangle Engine', file: 'rectangle_rasterizer.v', tone: 'pixel' },
      { id: 'circle_rasterizer', x: 42, y: 336, w: 168, h: 74, title: 'Circle Engine', file: 'circle_rasterizer.v', tone: 'pixel' },
      { id: 'triangle_rasterizer', x: 42, y: 432, w: 168, h: 74, title: 'Triangle Engine', file: 'triangle_rasterizer.v', tone: 'pixel' },

      { id: 'rasterizer_controller', x: 286, y: 240, w: 210, h: 126, title: 'Rasterizer Controller', file: 'rasterizer_controller.v', tone: 'pixel' },
      { id: 'pixel_color_generator', x: 286, y: 424, w: 210, h: 82, title: 'Pixel Color Gen', file: 'pixel_color_generator.v', tone: 'pixel' },

      { id: 'framebuffer', x: 554, y: 240, w: 210, h: 152, title: 'Dual-Port Framebuffer', file: 'framebuffer.v', tone: 'mem' },
      { id: 'display_controller', x: 824, y: 240, w: 200, h: 126, title: 'Display Controller', file: 'display_controller.v', tone: 'disp' },
      { id: 'graphics_output', x: 824, y: 424, w: 200, h: 82, title: 'Graphics Video Out', file: 'minigpu_top.v', tone: 'disp' }
    ],
    wires: [
      { id: 'w-if-fifo', group: 'fifo_wr', type: 'command', d: 'M 218 102 L 288 102', lx: 253, ly: 93, anchor: 'middle', label: 'wr_data[86b]', tip: 'cmd_interface.fifo_wr_data [85:0] & fifo_wr_en -> command_fifo' },
      { id: 'w-fifo-full', group: 'fifo_full', type: 'command', dashed: true, d: 'M 288 134 L 218 134', lx: 253, ly: 149, anchor: 'middle', label: 'fifo_full', tip: 'command_fifo.full -> cmd_interface.fifo_full (backpressure)' },
      { id: 'w-fifo-dec', group: 'fifo_rd', type: 'command', d: 'M 472 102 L 540 102', lx: 506, ly: 93, anchor: 'middle', label: 'rd_data[86b]', tip: 'command_fifo.rd_data [85:0] & empty -> command_decoder' },
      { id: 'w-dec-rd', group: 'fifo_rd', type: 'command', dashed: true, d: 'M 540 134 L 472 134', lx: 506, ly: 149, anchor: 'middle', label: 'fifo_rd_en', tip: 'command_decoder.fifo_rd_en -> command_fifo.rd_en (dequeue pulse)' },

      { id: 'w-dec-rc', group: 'dec_cmd', type: 'command', d: 'M 610 156 L 610 184 L 391 184 L 391 240', lx: 500, ly: 178, anchor: 'middle', label: 'cmd_valid / bbox[30b]', tip: 'command_decoder -> rasterizer_controller (cmd_valid, cmd_type, bbox_min/max, color)' },
      { id: 'w-rc-dec', group: 'dec_done', type: 'command', dashed: true, d: 'M 445 240 L 445 200 L 665 200 L 665 156', lx: 555, ly: 211, anchor: 'middle', label: 'cmd_done / idle', tip: 'rasterizer_controller (cmd_done, raster_idle) -> command_decoder' },

      { id: 'w-dec-shapes', group: 'dec_cmd', type: 'command', dashed: true, noArrow: true, d: 'M 565 156 L 565 168 L 16 168 L 16 524 L 391 524', lx: 280, ly: 164, anchor: 'middle', label: 'unpacked shape_x0..y2 / color[24b]', tip: 'command_decoder unpacked geometry coordinates & RGB888 color -> shape engines & color gen' },
      { id: 'w-dec-rect', group: 'dec_cmd', type: 'command', d: 'M 16 277 L 42 277', tip: 'command_decoder.shape_x0/y0/x1/y1 -> rectangle_rasterizer' },
      { id: 'w-dec-circ', group: 'dec_cmd', type: 'command', d: 'M 16 373 L 42 373', tip: 'command_decoder.shape_x0/y0/x1 -> circle_rasterizer' },
      { id: 'w-dec-tri', group: 'dec_cmd', type: 'command', d: 'M 16 469 L 42 469', tip: 'command_decoder.shape_x0..y2 -> triangle_rasterizer' },
      { id: 'w-dec-cgen', group: 'dec_cmd', type: 'command', d: 'M 391 524 L 391 506', lx: 391, ly: 536, anchor: 'middle', label: 'cmd_type / color[24b]', tip: 'command_decoder -> pixel_color_generator (cmd_type, shape_color)' },

      { id: 'w-rc-eval', group: 'eval', type: 'pixel', noArrow: true, d: 'M 286 268 L 234 268 L 234 460', lx: 260, ly: 258, anchor: 'middle', label: 'eval / x,y', tip: 'rasterizer_controller -> shape engines (eval_enable, cur_pixel_x[7:0], cur_pixel_y[6:0])' },
      { id: 'w-eval-rect', group: 'eval_rect', type: 'pixel', d: 'M 234 268 L 210 268', tip: 'eval_enable & cur_pixel_x/y -> rectangle_rasterizer' },
      { id: 'w-eval-circ', group: 'eval_circ', type: 'pixel', d: 'M 234 364 L 210 364', tip: 'eval_enable & cur_pixel_x/y -> circle_rasterizer' },
      { id: 'w-eval-tri', group: 'eval_tri', type: 'pixel', d: 'M 234 460 L 210 460', tip: 'eval_enable & cur_pixel_x/y -> triangle_rasterizer' },

      { id: 'w-hit-rect', group: 'hit_rect', type: 'pixel', d: 'M 210 294 L 256 294', tip: 'rectangle_rasterizer.hit -> active shape mux' },
      { id: 'w-hit-circ', group: 'hit_circ', type: 'pixel', d: 'M 210 390 L 256 390', tip: 'circle_rasterizer.hit -> active shape mux' },
      { id: 'w-hit-tri', group: 'hit_tri', type: 'pixel', d: 'M 210 486 L 256 486', tip: 'triangle_rasterizer.hit -> active shape mux' },
      { id: 'w-hit-mux', group: 'hit_any', type: 'pixel', d: 'M 256 294 L 256 465 L 286 465', lx: 256, ly: 454, anchor: 'end', label: 'shape_hit', tip: 'active_shape_hit -> pixel_color_generator & rasterizer_controller' },
      { id: 'w-cgen-rc', group: 'pix_valid', type: 'pixel', d: 'M 391 424 L 391 366', lx: 400, ly: 398, anchor: 'start', label: 'pixel_valid[1b]', tip: 'pixel_color_generator.pixel_valid -> rasterizer_controller.pixel_valid' },

      { id: 'w-fb-we', group: 'mem_a', type: 'memory', d: 'M 496 278 L 554 278', lx: 525, ly: 270, anchor: 'middle', label: 'we_a', tip: 'Port A Write Enable: rasterizer_controller.fb_we -> framebuffer.we_a' },
      { id: 'w-fb-addr', group: 'mem_a', type: 'memory', d: 'M 496 312 L 554 312', lx: 525, ly: 304, anchor: 'middle', label: 'addr_a[15]', tip: 'Port A Write Address: rasterizer_controller.fb_addr [14:0] -> framebuffer.addr_a' },
      { id: 'w-fb-data', group: 'mem_a', type: 'memory', d: 'M 496 346 L 554 346', lx: 525, ly: 338, anchor: 'middle', label: 'din_a[24]', tip: 'Port A RGB888 Data: rasterizer_controller.fb_data [23:0] -> framebuffer.din_a' },

      { id: 'w-fb-re', group: 'mem_b', type: 'memory', d: 'M 824 278 L 764 278', lx: 794, ly: 270, anchor: 'middle', label: 're_b / addr_b', tip: 'Port B Prefetch Read: display_controller -> framebuffer (fb_read_en, fb_read_addr [14:0])' },
      { id: 'w-fb-dout', group: 'mem_b_data', type: 'memory', d: 'M 764 334 L 824 334', lx: 794, ly: 350, anchor: 'middle', label: 'dout_b[24b]', tip: 'Port B Synchronous Read Data (1-cycle latency): framebuffer.dout_b -> display_controller' },

      { id: 'w-disp-rgb', group: 'disp_out', type: 'display', d: 'M 874 366 L 874 424', lx: 866, ly: 398, anchor: 'end', label: 'rgb[24b]', tip: 'display_controller.rgb_out [23:0] -> graphics_output.disp_rgb' },
      { id: 'w-disp-sync', group: 'disp_sync', type: 'display', d: 'M 974 366 L 974 424', lx: 966, ly: 398, anchor: 'end', label: 'hs/vs/de', tip: 'display_controller (hsync, vsync, display_enable, disp_x/y, frame_tick) -> graphics_output' }
    ]
  };

  function svgEl(tag, attrs, text) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      Object.keys(attrs).forEach(k => el.setAttribute(k, attrs[k]));
    }
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function getWireColor(type) {
    if (type === 'pixel') return '#16A34A';
    if (type === 'memory') return '#D97706';
    if (type === 'display') return '#8B5CF6';
    return '#0284C7';
  }

  function showDiagramTooltip(text, clientX, clientY) {
    if (!els.diagramTooltip || !els.diagramViewport) return;
    const rect = els.diagramViewport.getBoundingClientRect();
    els.diagramTooltip.textContent = text;
    els.diagramTooltip.style.display = 'block';
    const left = Math.min(rect.width - 270, Math.max(10, clientX - rect.left + 12));
    const top = Math.min(rect.height - 60, Math.max(10, clientY - rect.top - 12));
    els.diagramTooltip.style.left = left + 'px';
    els.diagramTooltip.style.top = top + 'px';
  }

  function hideDiagramTooltip() {
    if (els.diagramTooltip) els.diagramTooltip.style.display = 'none';
  }

  function renderArchitectureDiagram() {
    const svg = els.diagramSvg;
    if (!svg) return;
    svg.innerHTML = '';

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const refs = { blocks: {}, statuses: {}, wires: {}, rootGroup: null, topCardText: null };
    state.diagramRefs = refs;

    // Arrowhead markers
    const defs = svgEl('defs');
    const markerSpecs = [
      { id: 'arrow-command', color: '#0284C7' },
      { id: 'arrow-pixel', color: '#16A34A' },
      { id: 'arrow-memory', color: '#D97706' },
      { id: 'arrow-display', color: '#8B5CF6' }
    ];
    markerSpecs.forEach(m => {
      const marker = svgEl('marker', {
        id: m.id, viewBox: '0 0 10 10', refX: '8.5', refY: '5',
        markerWidth: '5.5', markerHeight: '5.5', orient: 'auto-start-reverse'
      });
      marker.appendChild(svgEl('path', { d: 'M 0 1.2 L 9 5 L 0 8.8 z', fill: m.color }));
      defs.appendChild(marker);
    });
    svg.appendChild(defs);

    const g = svgEl('g', {
      id: 'diagramRootGroup',
      transform: `translate(${state.diagramPan.x}, ${state.diagramPan.y}) scale(${state.diagramZoom})`
    });
    refs.rootGroup = g;

    // 1. Stage Background Containers
    DIAGRAM_LAYOUT.stages.forEach(st => {
      const toneColors = {
        cmd: isDark ? 'rgba(2, 132, 199, 0.08)' : 'rgba(2, 132, 199, 0.04)',
        pixel: isDark ? 'rgba(22, 163, 74, 0.08)' : 'rgba(22, 163, 74, 0.04)',
        mem: isDark ? 'rgba(217, 119, 6, 0.08)' : 'rgba(217, 119, 6, 0.04)'
      };
      const borderColors = {
        cmd: isDark ? 'rgba(56, 189, 248, 0.28)' : 'rgba(2, 132, 199, 0.24)',
        pixel: isDark ? 'rgba(34, 197, 94, 0.28)' : 'rgba(22, 163, 74, 0.24)',
        mem: isDark ? 'rgba(245, 158, 11, 0.28)' : 'rgba(217, 119, 6, 0.24)'
      };
      g.appendChild(svgEl('rect', {
        x: st.x, y: st.y, width: st.w, height: st.h, rx: 10,
        fill: toneColors[st.tone],
        stroke: borderColors[st.tone],
        'stroke-width': '1.2',
        'stroke-dasharray': '5 4'
      }));
      g.appendChild(svgEl('text', {
        x: st.x + 12, y: st.y + 17,
        'font-size': '10px', 'font-weight': '800', 'letter-spacing': '0.06em',
        fill: isDark ? '#94A3B8' : '#475569'
      }, st.title));
    });

    // Top-right Chip SoC Clock/Reset Overview Box
    g.appendChild(svgEl('rect', {
      x: 766, y: 50, width: 274, height: 120, rx: 10,
      fill: isDark ? 'rgba(30, 41, 59, 0.55)' : 'rgba(241, 245, 249, 0.85)',
      stroke: isDark ? '#334155' : '#CBD5E1',
      'stroke-width': '1.2'
    }));
    g.appendChild(svgEl('text', {
      x: 780, y: 69, 'font-size': '10px', 'font-weight': '800', 'letter-spacing': '0.06em',
      fill: isDark ? '#94A3B8' : '#475569'
    }, 'MINIGPU_TOP · CLOCK & STATS'));
    const topCardMain = svgEl('text', {
      x: 780, y: 98, 'font-size': '12px', 'font-weight': '700',
      'font-family': 'ui-monospace, monospace',
      fill: isDark ? '#F8FAFC' : '#0F172A'
    }, 'clk: 50MHz  rst_n: 1');
    const topCardSub = svgEl('text', {
      x: 780, y: 122, 'font-size': '11px', 'font-weight': '600',
      'font-family': 'ui-monospace, monospace',
      fill: isDark ? '#38BDF8' : '#0284C7'
    }, '160x120x24b (19,200 px)');
    const topCardState = svgEl('text', {
      x: 780, y: 145, 'font-size': '11px', 'font-weight': '700',
      'font-family': 'ui-monospace, monospace',
      fill: isDark ? '#4ADE80' : '#16A34A'
    }, 'Cycle: 0 | Rendered: 0 px');
    refs.topCardText = topCardState;
    g.appendChild(topCardMain);
    g.appendChild(topCardSub);
    g.appendChild(topCardState);

    // 2. Render Connections / Buses
    DIAGRAM_LAYOUT.wires.forEach(w => {
      const color = getWireColor(w.type);
      const attrs = {
        d: w.d,
        fill: 'none',
        stroke: color,
        'stroke-width': w.dashed ? '1.6' : '2',
        opacity: '0.82',
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round',
        style: 'cursor:pointer; transition: opacity 0.15s, stroke-width 0.15s;'
      };
      if (w.dashed) attrs['stroke-dasharray'] = '4 3';
      if (!w.noArrow) attrs['marker-end'] = `url(#arrow-${w.type})`;

      const path = svgEl('path', attrs);
      path.addEventListener('mousemove', (e) => showDiagramTooltip(w.tip, e.clientX, e.clientY));
      path.addEventListener('mouseleave', hideDiagramTooltip);
      g.appendChild(path);

      if (!refs.wires[w.group]) refs.wires[w.group] = [];
      refs.wires[w.group].push({ el: path, baseWidth: w.dashed ? 1.6 : 2, color: color });

      if (w.label) {
        const lbl = svgEl('text', {
          x: w.lx, y: w.ly,
          'text-anchor': w.anchor || 'middle',
          'font-size': '9.5px',
          'font-weight': '700',
          'font-family': 'ui-monospace, SFMono-Regular, monospace',
          fill: isDark ? '#CBD5E1' : '#334155',
          'paint-order': 'stroke',
          stroke: isDark ? '#0B1120' : '#F8FAFC',
          'stroke-width': '3px',
          'pointer-events': 'none'
        }, w.label);
        g.appendChild(lbl);
      }
    });

    // Small junction dots on multi-drop buses
    [[16, 277, '#0284C7'], [16, 373, '#0284C7'], [16, 469, '#0284C7'], [234, 268, '#16A34A'], [234, 364, '#16A34A'], [256, 390, '#16A34A']].forEach(([cx, cy, fill]) => {
      g.appendChild(svgEl('circle', { cx, cy, r: 3, fill }));
    });
    // MUX indicator pill on shape_hit join
    g.appendChild(svgEl('rect', {
      x: 243, y: 457, width: 26, height: 16, rx: 4,
      fill: isDark ? '#14532D' : '#DCFCE7', stroke: '#16A34A', 'stroke-width': '1.2'
    }));
    g.appendChild(svgEl('text', {
      x: 256, y: 468, 'text-anchor': 'middle', 'font-size': '8.5px', 'font-weight': '800',
      fill: isDark ? '#86EFAC' : '#166534'
    }, 'MUX'));

    // Port A / Port B labels inside Framebuffer margin
    g.appendChild(svgEl('text', {
      x: 562, y: 264, 'font-size': '9px', 'font-weight': '800', fill: '#D97706'
    }, 'PORT A (WR)'));
    g.appendChild(svgEl('text', {
      x: 756, y: 264, 'text-anchor': 'end', 'font-size': '9px', 'font-weight': '800', fill: '#D97706'
    }, 'PORT B (RD)'));

    // 3. Render Hardware IP Blocks
    DIAGRAM_LAYOUT.blocks.forEach(b => {
      const isSelected = (state.selectedBlock === b.id);
      const group = svgEl('g', { style: 'cursor:pointer;', 'data-block-id': b.id });

      const headerBarColors = {
        cmd: isDark ? '#0369A1' : '#0284C7',
        pixel: isDark ? '#15803D' : '#16A34A',
        mem: isDark ? '#B45309' : '#D97706',
        disp: isDark ? '#6D28D9' : '#8B5CF6'
      };

      const cardBg = isDark ? (isSelected ? '#1E293B' : '#0F172A') : (isSelected ? '#EFF6FF' : '#FFFFFF');
      const cardStroke = isSelected ? (isDark ? '#38BDF8' : '#0284C7') : (isDark ? '#334155' : '#CBD5E1');

      const rect = svgEl('rect', {
        x: b.x, y: b.y, width: b.w, height: b.h, rx: 8,
        fill: cardBg, stroke: cardStroke,
        'stroke-width': isSelected ? '2.5' : '1.5'
      });

      const headerAccent = svgEl('rect', {
        x: b.x + 1, y: b.y + 1, width: b.w - 2, height: 5, rx: 4,
        fill: headerBarColors[b.tone] || '#0284C7'
      });

      const title = svgEl('text', {
        x: b.x + b.w / 2, y: b.y + 26,
        'text-anchor': 'middle', 'font-size': '12.5px', 'font-weight': '800',
        fill: isDark ? '#F8FAFC' : '#0F172A', 'pointer-events': 'none'
      }, b.title);

      const sub = svgEl('text', {
        x: b.x + b.w / 2, y: b.y + 42,
        'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '600',
        'font-family': 'ui-monospace, monospace',
        fill: isDark ? '#94A3B8' : '#64748B', 'pointer-events': 'none'
      }, b.file);

      const status = svgEl('text', {
        x: b.x + b.w / 2, y: b.y + b.h - 14,
        'text-anchor': 'middle', 'font-size': '10px', 'font-weight': '700',
        'font-family': 'ui-monospace, monospace',
        fill: headerBarColors[b.tone], 'pointer-events': 'none'
      }, 'IDLE');

      group.appendChild(rect);
      group.appendChild(headerAccent);
      group.appendChild(title);
      group.appendChild(sub);
      group.appendChild(status);

      group.addEventListener('click', () => selectBlock(b.id));
      group.addEventListener('mousemove', (e) => showDiagramTooltip(`Click to inspect ${b.title} (${b.file}) ports & Verilog RTL`, e.clientX, e.clientY));
      group.addEventListener('mouseleave', hideDiagramTooltip);

      refs.blocks[b.id] = { rect, status, isSelected, toneColor: headerBarColors[b.tone], baseStroke: cardStroke };
      g.appendChild(group);
    });

    svg.appendChild(g);
    updateDiagramTelemetry();
  }

  function updateDiagramTelemetry() {
    const s = state.stepper;
    const refs = state.diagramRefs;
    const stateNames = ['IDLE', 'SETUP', 'RASTER', 'WRITE', 'DONE'];
    const decNames = ['DEC_IDLE', 'DEC_WAIT', 'DEC_POP'];
    const activeType = s.raster_cmd ? s.raster_cmd.type : (s.cur_cmd ? s.cur_cmd.type : -1);
    const activeName = s.raster_cmd ? s.raster_cmd.name : (s.cur_cmd ? s.cur_cmd.name : 'None');

    if (els.hudFsm) els.hudFsm.textContent = stateNames[s.raster_state] || 'IDLE';
    if (els.hudFifo) els.hudFifo.textContent = `${s.fifo_count}/16`;
    if (els.hudCmd) els.hudCmd.textContent = activeName;

    if (!refs) return;

    if (refs.topCardText) {
      refs.topCardText.textContent = `Cyc: ${s.cycleCount} | Px: ${s.total_pixels_rendered}`;
    }

    const st = refs.statuses;
    if (st.cmd_interface) st.cmd_interface.textContent = `rdy=${s.fifo_count < 16 ? 1 : 0} | q=${state.commandQueue.length}`;
    if (st.command_fifo) st.command_fifo.textContent = `cnt: ${s.fifo_count}/16 ${s.fifo_count === 0 ? '(EMPTY)' : '(READY)'}`;
    if (st.command_decoder) st.command_decoder.textContent = `${decNames[s.dec_state]} ${s.cmd_valid ? '· VALID=1' : ''}`;
    if (st.rectangle_rasterizer) st.rectangle_rasterizer.textContent = (s.eval_enable && activeType === 0) ? (s.shape_hit ? 'ACTIVE · HIT=1' : 'ACTIVE · MISS') : 'STANDBY';
    if (st.circle_rasterizer) st.circle_rasterizer.textContent = (s.eval_enable && activeType === 1) ? (s.shape_hit ? 'ACTIVE · HIT=1' : 'ACTIVE · MISS') : 'STANDBY';
    if (st.triangle_rasterizer) st.triangle_rasterizer.textContent = (s.eval_enable && activeType === 2) ? (s.shape_hit ? 'ACTIVE · HIT=1' : 'ACTIVE · MISS') : 'STANDBY';
    if (st.rasterizer_controller) {
      const hexC = s.raster_cmd ? s.raster_cmd.color : '#000000';
      st.rasterizer_controller.textContent = `${stateNames[s.raster_state]} (${s.cur_pixel_x},${s.cur_pixel_y}) ${hexC}`;
    }
    if (st.pixel_color_generator) st.pixel_color_generator.textContent = s.pixel_valid ? `VALID=1 (#${s.fb_data.toString(16).padStart(6, '0').toUpperCase()})` : 'VALID=0';
    if (st.framebuffer) st.framebuffer.textContent = `we_a=${s.fb_we ? 1 : 0} @0x${s.fb_addr.toString(16).toUpperCase()} | re_b=${s.disp_next_active ? 1 : 0}`;
    if (st.display_controller) st.display_controller.textContent = `(${s.disp_x},${s.disp_y}) DE=${s.display_enable ? 1 : 0}`;
    if (st.graphics_output) st.graphics_output.textContent = `HS=${s.hsync ? 1 : 0} VS=${s.vsync ? 1 : 0} 160×120`;

    // Live active block glow & active wire emphasis
    const activeFlags = {
      cmd_interface: s.fifo_count < 16 && state.commandQueue.length > s.total_cmds_done,
      command_fifo: s.fifo_count > 0,
      command_decoder: s.dec_state !== 0,
      rectangle_rasterizer: s.eval_enable && activeType === 0,
      circle_rasterizer: s.eval_enable && activeType === 1,
      triangle_rasterizer: s.eval_enable && activeType === 2,
      rasterizer_controller: s.raster_state !== 0,
      pixel_color_generator: s.eval_enable && s.pixel_valid,
      framebuffer: s.fb_we || s.disp_next_active,
      display_controller: s.display_enable,
      graphics_output: s.display_enable
    };

    Object.keys(refs.blocks).forEach(id => {
      const b = refs.blocks[id];
      if (!b.isSelected) {
        b.rect.setAttribute('stroke', activeFlags[id] ? b.toneColor : b.baseStroke);
        b.rect.setAttribute('stroke-width', activeFlags[id] ? '2.2' : '1.5');
      }
    });

    const wireActive = {
      fifo_wr: false,
      fifo_full: s.fifo_count >= 16,
      fifo_rd: s.fifo_count > 0,
      dec_cmd: s.cmd_valid || s.dec_state === 1,
      dec_done: s.cmd_done || s.raster_state === 4,
      eval: s.eval_enable,
      eval_rect: s.eval_enable && activeType === 0,
      eval_circ: s.eval_enable && activeType === 1,
      eval_tri: s.eval_enable && activeType === 2,
      hit_rect: s.eval_enable && activeType === 0 && s.shape_hit,
      hit_circ: s.eval_enable && activeType === 1 && s.shape_hit,
      hit_tri: s.eval_enable && activeType === 2 && s.shape_hit,
      hit_any: s.eval_enable && s.shape_hit,
      pix_valid: s.eval_enable && s.pixel_valid,
      mem_a: s.fb_we,
      mem_b: s.disp_next_active,
      mem_b_data: s.display_enable,
      disp_out: s.display_enable,
      disp_sync: true
    };

    Object.keys(refs.wires).forEach(grp => {
      const on = !!wireActive[grp];
      refs.wires[grp].forEach(w => {
        w.el.setAttribute('opacity', on ? '1' : '0.45');
        w.el.setAttribute('stroke-width', on ? String(w.baseWidth + 1.1) : String(w.baseWidth));
      });
    });
  }

  function selectBlock(blockId) {
    state.selectedBlock = blockId;
    renderArchitectureDiagram();
    updateModuleInspector();
  }

  function updateModuleInspector() {
    const manifest = window.MINIGPU_MANIFEST;
    if (!manifest) return;

    const block = manifest.blocks.find(b => b.id === state.selectedBlock);
    if (!block) return;

    els.moduleTitle.textContent = `${block.name} (${block.module})`;
    els.moduleDesc.textContent = block.description;

    // Render Ports Table
    let portsHtml = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">';
    
    // Inputs
    portsHtml += '<div><h4 style="font-size:0.8rem;margin-bottom:0.4rem;color:var(--mgpu-text);">INPUT PORTS</h4>';
    block.inputs.forEach(p => {
      portsHtml += `
        <div style="font-size:0.75rem;padding:0.25rem 0.4rem;border-bottom:1px solid var(--mgpu-border);display:flex;justify-content:space-between">
          <span style="font-family:monospace;font-weight:700;color:var(--mgpu-primary)">${p.name}</span>
          <span style="color:var(--mgpu-text-muted)">[${p.width}-bit] ${p.desc}</span>
        </div>
      `;
    });
    portsHtml += '</div>';

    // Outputs
    portsHtml += '<div><h4 style="font-size:0.8rem;margin-bottom:0.4rem;color:var(--mgpu-text);">OUTPUT PORTS</h4>';
    block.outputs.forEach(p => {
      portsHtml += `
        <div style="font-size:0.75rem;padding:0.25rem 0.4rem;border-bottom:1px solid var(--mgpu-border);display:flex;justify-content:space-between">
          <span style="font-family:monospace;font-weight:700;color:var(--mgpu-success)">${p.name}</span>
          <span style="color:var(--mgpu-text-muted)">[${p.width}-bit] ${p.desc}</span>
        </div>
      `;
    });
    portsHtml += '</div></div>';
    els.modulePorts.innerHTML = portsHtml;

    // Registers & FSM
    let regHtml = `<p><strong>Registers:</strong> ${block.registers.join(', ')}</p>`;
    regHtml += `<p style="margin-top:0.4rem"><strong>FSM / Operation:</strong> ${block.fsm.join(', ')}</p>`;
    els.moduleRegisters.innerHTML = regHtml;

    // RTL Code
    const sources = window.MINIGPU_RTL_SOURCES;
    const src = (sources && sources[block.module]) ? sources[block.module] : '';
    if (src) {
      els.moduleCode.textContent = src;
      state.currentModuleFile = block.module;
      state.currentModuleCode = src;
      if (els.moduleFileBadge) els.moduleFileBadge.textContent = block.module;
      if (els.moduleMetaBadge) {
        const lineCount = src.split('\n').length;
        els.moduleMetaBadge.textContent = `${lineCount} lines · Synthesizable Verilog RTL`;
      }
    } else {
      els.moduleCode.textContent = '// RTL source not loaded.';
    }
  }

  // ===========================================================================
  // 3. Hardware Stepper & Cycle-Accurate RTL Simulation Engine
  // ===========================================================================
  function stopPlayback() {
    const s = state.stepper;
    s.running = false;
    if (s.rafId) {
      cancelAnimationFrame(s.rafId);
      s.rafId = null;
    }
    if (els.btnPlayPause) els.btnPlayPause.textContent = '▶ Play';
  }

  function startPlayback() {
    const s = state.stepper;
    if (s.running) return;
    s.running = true;
    s.lastFrameTime = performance.now();
    s.cycleAccumulator = 0;
    if (els.btnPlayPause) els.btnPlayPause.textContent = '⏸ Pause';

    function frame(now) {
      if (!s.running) return;
      const dt = Math.min(0.1, Math.max(0, (now - s.lastFrameTime) / 1000));
      s.lastFrameTime = now;
      s.cycleAccumulator += dt * s.speedHz;
      const stepsToRun = Math.min(800, Math.floor(s.cycleAccumulator));
      if (stepsToRun > 0) {
        s.cycleAccumulator -= stepsToRun;
        for (let i = 0; i < stepsToRun; i++) {
          stepClockCycle();
        }
        updateUI();
        updateDiagramTelemetry();
        renderFramebufferCanvas();
        if (state.activeTab === 'tab-waveform') renderWaveform();
      }
      s.rafId = requestAnimationFrame(frame);
    }
    s.rafId = requestAnimationFrame(frame);
  }

  function resetHardwareState() {
    const s = state.stepper;
    stopPlayback();

    s.cycleCount = 0;
    s.clk = 0;
    s.rst_n = 1;
    s.total_pixels_rendered = 0;
    s.total_cmds_done = 0;

    // Clear Framebuffer
    s.framebuffer.fill(0);

    // Load FIFO from Command Queue
    s.fifo_mem = JSON.parse(JSON.stringify(state.commandQueue));
    s.fifo_count = Math.min(16, s.fifo_mem.length);
    s.fifo_rd_ptr = 0;
    s.fifo_wr_ptr = s.fifo_count % 16;
    s.cmd_ready = (s.fifo_count < 16);
    s.fifo_wr_en = false;
    s.fifo_rd_en = false;

    // Reset FSMs
    s.dec_state = 0;
    s.cmd_valid = false;
    s.cur_cmd = null;
    s.raster_state = 0;
    s.raster_cmd = null;
    s.cmd_done = false;
    s.bbox_min_x = 0;
    s.bbox_max_x = 0;
    s.bbox_min_y = 0;
    s.bbox_max_y = 0;
    s.cur_pixel_x = 0;
    s.cur_pixel_y = 0;
    s.eval_enable = false;
    s.shape_hit = false;
    s.pixel_valid = false;
    s.fb_we = false;
    s.fb_addr = 0;
    s.fb_data = 0;

    // Reset Display Controller
    s.h_count = 0;
    s.v_count = 0;
    s.disp_x = 0;
    s.disp_y = 0;
    s.disp_rgb = 0;
    s.hsync = true;
    s.vsync = true;
    s.display_enable = false;
    s.disp_next_active = true;
    s.frame_tick = false;

    s.trace = [];
    recordTraceSample();

    updateUI();
    updateDiagramTelemetry();
    renderFramebufferCanvas();
    if (state.activeTab === 'tab-waveform') renderWaveform();
  }

  function stepClockCycle() {
    const s = state.stepper;

    // Snapshot registered state prior to posedge clk (Verilog non-blocking semantics)
    const prevRasterState = s.raster_state;
    const prevRasterIdle  = (prevRasterState === 0);
    const prevDecState    = s.dec_state;
    const prevCmdValid    = s.cmd_valid;
    const prevCmdDone     = s.cmd_done;
    const prevFifoRdEn    = s.fifo_rd_en;
    const prevCurCmd      = s.cur_cmd;
    const prevCurX        = s.cur_pixel_x;
    const prevCurY        = s.cur_pixel_y;
    const prevH           = s.h_count;
    const prevV           = s.v_count;

    // Combinational shape evaluation on current coordinates (before posedge)
    let combShapeHit = false;
    let combPixelValid = false;
    if (prevRasterState === 2 && s.raster_cmd) {
      combShapeHit = evaluateShapeCoverage(s.raster_cmd, prevCurX, prevCurY);
      combPixelValid = (s.raster_cmd.type === 3) || combShapeHit;
    }

    // 1. Command FIFO pointer update (command_fifo.v)
    if (prevFifoRdEn && s.fifo_count > 0) {
      s.fifo_rd_ptr = (s.fifo_rd_ptr + 1) % 16;
      s.fifo_count--;
    }
    s.cmd_ready = (s.fifo_count < 16);

    // 2. Command Decoder FSM (command_decoder.v)
    s.fifo_rd_en = false;
    if (prevDecState === 0) { // DEC_IDLE
      s.cmd_valid = false;
      if (s.fifo_count > 0 && prevRasterIdle) {
        s.cur_cmd = s.fifo_mem[s.fifo_rd_ptr];
        s.cmd_valid = true;
        s.dec_state = 1; // DEC_WAIT
      }
    } else if (prevDecState === 1) { // DEC_WAIT
      if (prevCmdDone) {
        s.cmd_valid = false;
        s.fifo_rd_en = true; // Next posedge pops FIFO
        s.dec_state = 2; // DEC_POP
      } else if (!prevRasterIdle) {
        s.cmd_valid = false;
      }
    } else if (prevDecState === 2) { // DEC_POP
      s.fifo_rd_en = false;
      s.dec_state = 0; // DEC_IDLE
      s.cur_cmd = null;
    }

    // 3. Rasterizer Controller FSM (rasterizer_controller.v)
    s.cmd_done = false;
    s.fb_we = false;

    if (prevRasterState === 0) { // STATE_IDLE
      s.eval_enable = false;
      s.shape_hit = false;
      s.pixel_valid = false;
      if (prevCmdValid && prevCurCmd) {
        s.raster_cmd = prevCurCmd;
        setupBoundingBox(prevCurCmd);
        s.raster_state = 1; // STATE_SETUP
      }
    } else if (prevRasterState === 1) { // STATE_SETUP
      s.cur_pixel_x = s.bbox_min_x;
      s.cur_pixel_y = s.bbox_min_y;
      s.eval_enable = true;
      s.raster_state = 2; // STATE_RASTERIZE
    } else if (prevRasterState === 2) { // STATE_RASTERIZE
      s.eval_enable = true;
      s.shape_hit = combShapeHit;
      s.pixel_valid = combPixelValid;

      if (combPixelValid && s.raster_cmd) {
        s.fb_we = true;
        s.fb_addr = prevCurY * 160 + prevCurX;
        s.fb_data = parseColorHex(s.raster_cmd.color);
        s.framebuffer[s.fb_addr] = s.fb_data;
        s.total_pixels_rendered++;
      }

      if (prevCurX < s.bbox_max_x) {
        s.cur_pixel_x = prevCurX + 1;
      } else {
        s.cur_pixel_x = s.bbox_min_x;
        if (prevCurY < s.bbox_max_y) {
          s.cur_pixel_y = prevCurY + 1;
        } else {
          s.eval_enable = false;
          s.raster_state = 4; // STATE_COMPLETE
        }
      }
    } else if (prevRasterState === 4) { // STATE_COMPLETE
      s.eval_enable = false;
      s.shape_hit = false;
      s.pixel_valid = false;
      s.cmd_done = true;
      s.total_cmds_done++;
      s.raster_state = 0; // STATE_IDLE
    }

    // 4. Display Controller (display_controller.v: 200x130 raster, 1-cycle Port B pre-fetch)
    const nextH = (prevH === 199) ? 0 : prevH + 1;
    const nextV = (prevH === 199) ? ((prevV === 129) ? 0 : prevV + 1) : prevV;
    s.h_count = nextH;
    s.v_count = nextV;
    s.disp_next_active = (nextH < 160 && nextV < 120);

    s.hsync = !(prevH >= 168 && prevH < 184);
    s.vsync = !(prevV >= 122 && prevV < 126);
    s.display_enable = (prevH < 160 && prevV < 120);
    s.frame_tick = (prevH === 199 && prevV === 129);

    if (prevH < 160 && prevV < 120) {
      s.disp_x = prevH;
      s.disp_y = prevV;
      s.disp_rgb = s.framebuffer[prevV * 160 + prevH];
    } else {
      s.disp_x = 0;
      s.disp_y = 0;
      s.disp_rgb = 0;
    }

    s.cycleCount++;
    s.clk = 1;
    recordTraceSample();
  }

  function setupBoundingBox(cmd) {
    const s = state.stepper;
    if (cmd.type === 0) { // Rect (matches command_decoder.v)
      s.bbox_min_x = (cmd.params.x0 < 160) ? Math.max(0, cmd.params.x0) : 0;
      s.bbox_max_x = (cmd.params.x0 + cmd.params.x1 > 160) ? 159 :
                     (cmd.params.x1 > 0 ? cmd.params.x0 + cmd.params.x1 - 1 : cmd.params.x0);
      s.bbox_min_y = (cmd.params.y0 < 120) ? Math.max(0, cmd.params.y0) : 0;
      s.bbox_max_y = (cmd.params.y0 + cmd.params.y1 > 120) ? 119 :
                     (cmd.params.y1 > 0 ? cmd.params.y0 + cmd.params.y1 - 1 : cmd.params.y0);
    } else if (cmd.type === 1) { // Circle
      s.bbox_min_x = Math.max(0, cmd.params.x0 - cmd.params.x1);
      s.bbox_max_x = Math.min(159, cmd.params.x0 + cmd.params.x1);
      s.bbox_min_y = Math.max(0, cmd.params.y0 - cmd.params.x1);
      s.bbox_max_y = Math.min(119, cmd.params.y0 + cmd.params.x1);
    } else if (cmd.type === 2) { // Triangle
      s.bbox_min_x = Math.max(0, Math.min(cmd.params.x0, cmd.params.x1, cmd.params.x2));
      s.bbox_max_x = Math.min(159, Math.max(cmd.params.x0, cmd.params.x1, cmd.params.x2));
      s.bbox_min_y = Math.max(0, Math.min(cmd.params.y0, cmd.params.y1, cmd.params.y2));
      s.bbox_max_y = Math.min(119, Math.max(cmd.params.y0, cmd.params.y1, cmd.params.y2));
    } else if (cmd.type === 3) { // Clear
      s.bbox_min_x = 0;
      s.bbox_max_x = 159;
      s.bbox_min_y = 0;
      s.bbox_max_y = 119;
    }
  }

  function evaluateShapeCoverage(cmd, x, y) {
    if (!cmd) return false;
    if (x >= 160 || y >= 120) return false;

    if (cmd.type === 3) return true; // Clear screen covers all

    if (cmd.type === 0) { // Rectangle (rectangle_rasterizer.v)
      return (cmd.params.x1 > 0 && cmd.params.y1 > 0 &&
              x >= cmd.params.x0 && x < cmd.params.x0 + cmd.params.x1 &&
              y >= cmd.params.y0 && y < cmd.params.y0 + cmd.params.y1);
    }

    if (cmd.type === 1) { // Circle (circle_rasterizer.v)
      const dx = x - cmd.params.x0;
      const dy = y - cmd.params.y0;
      return (dx * dx + dy * dy) <= (cmd.params.x1 * cmd.params.x1);
    }

    if (cmd.type === 2) { // Triangle (triangle_rasterizer.v with non_degenerate guard)
      const e01 = (x - cmd.params.x0) * (cmd.params.y1 - cmd.params.y0) - (y - cmd.params.y0) * (cmd.params.x1 - cmd.params.x0);
      const e12 = (x - cmd.params.x1) * (cmd.params.y2 - cmd.params.y1) - (y - cmd.params.y1) * (cmd.params.x2 - cmd.params.x1);
      const e20 = (x - cmd.params.x2) * (cmd.params.y0 - cmd.params.y2) - (y - cmd.params.y2) * (cmd.params.x0 - cmd.params.x2);

      const allPos = (e01 >= 0 && e12 >= 0 && e20 >= 0);
      const allNeg = (e01 <= 0 && e12 <= 0 && e20 <= 0);
      const nonDegenerate = (e01 !== 0 || e12 !== 0 || e20 !== 0);
      return (allPos || allNeg) && nonDegenerate;
    }

    return false;
  }

  function parseColorHex(hexStr) {
    if (!hexStr) return 0;
    const v = parseInt(hexStr.replace('#', ''), 16);
    return Number.isNaN(v) ? 0 : v;
  }

  function recordTraceSample() {
    const s = state.stepper;
    if (s.trace.length >= 200) s.trace.shift(); // Keep latest 200 clock cycles

    s.trace.push({
      cycle: s.cycleCount,
      clk: s.clk,
      rst_n: s.rst_n,
      cmd_valid: s.cmd_valid ? 1 : 0,
      cmd_done: s.cmd_done ? 1 : 0,
      cmd_ready: s.cmd_ready ? 1 : 0,
      eval_enable: s.eval_enable ? 1 : 0,
      shape_hit: s.shape_hit ? 1 : 0,
      raster_state: s.raster_state,
      cur_x: s.cur_pixel_x,
      cur_y: s.cur_pixel_y,
      fb_we: s.fb_we ? 1 : 0,
      fb_addr: s.fb_addr,
      display_enable: s.display_enable ? 1 : 0,
      hsync: s.hsync ? 1 : 0,
      vsync: s.vsync ? 1 : 0
    });
  }

  function stepUntilNextCommand() {
    const s = state.stepper;
    if (s.fifo_count === 0 && s.dec_state === 0 && s.raster_state === 0) return;
    stopPlayback();
    const startDone = s.total_cmds_done;
    const startQueuedDone = s.cycleCount;
    for (let i = 0; i < 40000; i++) {
      stepClockCycle();
      if (s.total_cmds_done > startDone && s.dec_state === 0 && s.raster_state === 0) break;
      if (s.fifo_count === 0 && s.dec_state === 0 && s.raster_state === 0 && s.cycleCount > startQueuedDone + 2) break;
    }
    updateUI();
    updateDiagramTelemetry();
    renderFramebufferCanvas();
    if (state.activeTab === 'tab-waveform') renderWaveform();
  }

  function runFullScene() {
    const s = state.stepper;
    stopPlayback();
    if (s.fifo_count === 0 && s.dec_state === 0 && s.raster_state === 0 && state.commandQueue.length > 0) {
      resetHardwareState();
    }
    for (let i = 0; i < 250000; i++) {
      if (s.fifo_count === 0 && s.dec_state === 0 && s.raster_state === 0) break;
      stepClockCycle();
    }
    updateUI();
    updateDiagramTelemetry();
    renderFramebufferCanvas();
    if (state.activeTab === 'tab-waveform') renderWaveform();
  }

  function updateUI() {
    const s = state.stepper;
    els.metricCycles.textContent = s.cycleCount.toLocaleString();
    els.metricRendered.textContent = s.total_pixels_rendered.toLocaleString();
    els.metricCmds.textContent = `${s.total_cmds_done} / ${state.commandQueue.length}`;

    const stateNames = ['IDLE', 'SETUP', 'RASTERIZE', 'WRITE', 'COMPLETE'];
    els.metricState.textContent = stateNames[s.raster_state] || 'IDLE';

    els.telemCurPixel.textContent = `(${s.cur_pixel_x}, ${s.cur_pixel_y})`;
    els.telemFbAddr.textContent = `0x${s.fb_addr.toString(16).toUpperCase().padStart(4, '0')} (${s.fb_addr})`;
    els.telemFbWe.textContent = s.fb_we ? 'ACTIVE HIGH (1)' : 'IDLE (0)';
    els.telemDispScan.textContent = `(${s.disp_x}, ${s.disp_y}) | DE=${s.display_enable ? 1 : 0}`;
  }

  // ===========================================================================
  // 4. Framebuffer Canvas Rendering
  // ===========================================================================
  function renderFramebufferCanvas() {
    const canvas = els.fbCanvas;
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(160, 120);
    const fb = state.stepper.framebuffer;

    for (let i = 0; i < 19200; i++) {
      const rgb = fb[i];
      const r = (rgb >> 16) & 0xFF;
      const g = (rgb >> 8) & 0xFF;
      const b = rgb & 0xFF;
      const idx = i * 4;
      imgData.data[idx] = r;
      imgData.data[idx + 1] = g;
      imgData.data[idx + 2] = b;
      imgData.data[idx + 3] = 255;
    }

    ctx.putImageData(imgData, 0, 0);

    // If rasterizer is active, draw tiny crosshair at cur_pixel
    if (state.stepper.raster_state === 2) {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1;
      ctx.strokeRect(state.stepper.cur_pixel_x - 1, state.stepper.cur_pixel_y - 1, 3, 3);
    }
  }

  // ===========================================================================
  // 5. Remote Icarus Verilog Execution
  // ===========================================================================
  function runRemoteVerilogSimulation() {
    const sources = window.MINIGPU_RTL_SOURCES;
    if (!sources || !sources['combined_minigpu_sim.v']) {
      els.consoleBox.textContent = 'Error: Verilog testbench source not found.';
      switchTab('tab-console');
      return;
    }

    els.btnRunBackend.disabled = true;
    els.btnRunBackend.textContent = '⏳ Compiling RTL...';
    els.consoleBox.textContent = 'Submitting synthesizable Verilog RTL + 7-testbench suite to remote Icarus Verilog runner...\nCompiler: iverilog -g2012\nSimulator: vvp\n';
    switchTab('tab-console');

    fetch('https://ecrionix-ecrionix-verilog.hf.space/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: sources['combined_minigpu_sim.v'] })
    })
      .then(async res => {
        const text = await res.text();
        let data;
        try { data = JSON.parse(text); } catch (_) { data = null; }
        if (!res.ok) {
          throw new Error((data && (data.detail || data.stderr || data.error)) || `HTTP ${res.status}`);
        }
        return data;
      })
      .then(data => {
        els.btnRunBackend.disabled = false;
        els.btnRunBackend.textContent = '⚙️ Run Remote RTL Sim';
        if (data && data.stdout) {
          els.consoleBox.textContent = data.stdout + (data.stderr ? '\n[STDERR]\n' + data.stderr : '');
        } else if (data && data.stderr) {
          els.consoleBox.textContent = 'Simulation Error:\n' + data.stderr;
        } else if (data && data.output) {
          els.consoleBox.textContent = data.output;
        } else {
          els.consoleBox.textContent = 'Simulation finished with unexpected response payload:\n' + JSON.stringify(data, null, 2);
        }
        switchTab('tab-console');
      })
      .catch(err => {
        els.btnRunBackend.disabled = false;
        els.btnRunBackend.textContent = '⚙️ Run Remote RTL Sim';
        els.consoleBox.textContent = 'Remote execution endpoint error: ' + err.message + '\nYou can still use the in-browser cycle-accurate hardware stepper!';
        switchTab('tab-console');
      });
  }

  // ===========================================================================
  // 6. Interactive VCD Waveform Viewer (GTKWave-Style Bus & Clock Rendering)
  // ===========================================================================
  function formatStateLabel(v) {
    return ['IDLE', 'SETUP', 'RASTR', 'WRITE', 'DONE'][v] || String(v);
  }

  function formatWaveBusValue(sigName, val, segW) {
    if (sigName === 'raster_state') return formatStateLabel(val);
    if (sigName === 'fb_addr') {
      const hex = val.toString(16).toUpperCase().padStart(4, '0');
      return (segW && segW < 46) ? hex : ('0x' + hex);
    }
    return String(val);
  }

  function renderWaveform() {
    const canvas = els.waveCanvas;
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width = canvas.parentElement.clientWidth || 800;
    const h = canvas.height = canvas.parentElement.clientHeight || 380;

    ctx.fillStyle = '#060911';
    ctx.fillRect(0, 0, w, h);

    const fullTrace = state.stepper.trace;
    if (!fullTrace || fullTrace.length < 2) {
      ctx.fillStyle = '#94A3B8';
      ctx.font = '12px ui-monospace, monospace';
      ctx.fillText('Reset at Cycle 0. Click "Step +1", "+10", "Next Cmd", or "Play" to capture RTL clock edges.', 20, h / 2);
      return;
    }

    const visibleCount = Math.min(fullTrace.length, Math.max(12, state.waveVisibleCycles || 48));
    const trace = fullTrace.slice(fullTrace.length - visibleCount);

    const signals = [
      { name: 'clk', color: '#38BDF8', type: 'clock' },
      { name: 'rst_n', color: '#4ADE80', type: 'digital' },
      { name: 'cmd_valid', color: '#818CF8', type: 'digital' },
      { name: 'cmd_done', color: '#C084FC', type: 'digital' },
      { name: 'raster_state', color: '#FBBF24', type: 'bus' },
      { name: 'eval_enable', color: '#2DD4BF', type: 'digital' },
      { name: 'shape_hit', color: '#4ADE80', type: 'digital' },
      { name: 'cur_x', color: '#F472B6', type: 'bus' },
      { name: 'cur_y', color: '#F472B6', type: 'bus' },
      { name: 'fb_we', color: '#22C55E', type: 'digital' },
      { name: 'fb_addr', color: '#34D399', type: 'bus' },
      { name: 'display_enable', color: '#A78BFA', type: 'digital' },
      { name: 'hsync', color: '#E879F9', type: 'digital' },
      { name: 'vsync', color: '#E879F9', type: 'digital' }
    ];

    const labelW = 132;
    const headerH = 26;
    const rowH = (h - headerH - 4) / signals.length;
    const colW = Math.max(4, (w - labelW - 12) / trace.length);

    // Header bar & left signal pane background
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, labelW, h);
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(labelW, 0, w - labelW, headerH);

    // Time axis grid & cycle labels
    ctx.font = '10px ui-monospace, monospace';
    const labelStride = colW >= 36 ? 1 : (colW >= 18 ? 2 : (colW >= 10 ? 5 : 10));
    for (let i = 0; i < trace.length; i++) {
      const x = labelW + i * colW;
      ctx.strokeStyle = (i % labelStride === 0) ? 'rgba(148,163,184,0.22)' : 'rgba(148,163,184,0.06)';
      ctx.beginPath();
      ctx.moveTo(x, headerH);
      ctx.lineTo(x, h);
      ctx.stroke();

      if (i % labelStride === 0) {
        ctx.fillStyle = '#CBD5E1';
        ctx.fillText(`C${trace[i].cycle}`, x + 3, 17);
      }
    }

    // Signals
    signals.forEach((sig, sIdx) => {
      const yTop = headerH + sIdx * rowH;
      const yHigh = yTop + 4;
      const yLow = yTop + rowH - 5;
      const yMid = (yHigh + yLow) / 2;

      // Label badge
      ctx.fillStyle = sIdx % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent';
      ctx.fillRect(0, yTop, w, rowH);

      ctx.fillStyle = sig.color;
      ctx.font = 'bold 11px ui-monospace, monospace';
      ctx.fillText(sig.name, 10, yTop + rowH * 0.65);

      // Horizontal separator
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.beginPath();
      ctx.moveTo(0, yTop + rowH);
      ctx.lineTo(w, yTop + rowH);
      ctx.stroke();

      ctx.strokeStyle = sig.color;
      ctx.lineWidth = 1.6;

      if (sig.type === 'clock') {
        ctx.beginPath();
        trace.forEach((_, idx) => {
          const x0 = labelW + idx * colW;
          const xMid = x0 + colW * 0.5;
          const x1 = x0 + colW;
          if (idx === 0) ctx.moveTo(x0, yLow);
          ctx.lineTo(x0, yHigh);
          ctx.lineTo(xMid, yHigh);
          ctx.lineTo(xMid, yLow);
          ctx.lineTo(x1, yLow);
        });
        ctx.stroke();
      } else if (sig.type === 'digital') {
        ctx.beginPath();
        trace.forEach((sample, idx) => {
          const x0 = labelW + idx * colW;
          const x1 = x0 + colW;
          const val = sample[sig.name] ? 1 : 0;
          const y = val ? yHigh : yLow;
          if (idx === 0) {
            ctx.moveTo(x0, y);
          } else {
            const prevY = trace[idx - 1][sig.name] ? yHigh : yLow;
            if (prevY !== y) ctx.lineTo(x0, y);
          }
          ctx.lineTo(x1, y);
        });
        ctx.stroke();
      } else {
        // Merge contiguous identical bus values into unified hex/enum bands
        let segStart = 0;
        for (let idx = 1; idx <= trace.length; idx++) {
          const ended = idx === trace.length || trace[idx][sig.name] !== trace[segStart][sig.name];
          if (!ended) continue;

          const x0 = labelW + segStart * colW;
          const x1 = labelW + idx * colW;
          const segW = x1 - x0;
          const val = trace[segStart][sig.name];
          const bevel = Math.min(4, segW * 0.2);

          ctx.fillStyle = 'rgba(251, 191, 36, 0.12)';
          ctx.beginPath();
          ctx.moveTo(x0, yMid);
          ctx.lineTo(x0 + bevel, yHigh);
          ctx.lineTo(x1 - bevel, yHigh);
          ctx.lineTo(x1, yMid);
          ctx.lineTo(x1 - bevel, yLow);
          ctx.lineTo(x0 + bevel, yLow);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          if (segW >= 24) {
            const txt = formatWaveBusValue(sig.name, val, segW);
            ctx.fillStyle = '#F8FAFC';
            ctx.font = '10px ui-monospace, monospace';
            const clipped = segW < txt.length * 6.5 ? txt.slice(0, Math.max(2, Math.floor((segW - 6) / 6.5))) : txt;
            ctx.fillText(clipped, x0 + 5, yTop + rowH * 0.65);
          }
          segStart = idx;
        }
      }
    });

    // Hover crosshair & live signal inspection
    if (state.waveHoverIdx >= 0 && state.waveHoverIdx < trace.length) {
      const sample = trace[state.waveHoverIdx];
      const cx = labelW + (state.waveHoverIdx + 0.5) * colW;
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, headerH);
      ctx.lineTo(cx, h);
      ctx.stroke();
      ctx.setLineDash([]);

      if (els.waveCursorReadout) {
        els.waveCursorReadout.textContent =
          `Cycle ${sample.cycle} | FSM=${formatStateLabel(sample.raster_state)} | cur=(${sample.cur_x},${sample.cur_y}) | ` +
          `hit=${sample.shape_hit} | fb_we=${sample.fb_we} @0x${sample.fb_addr.toString(16).toUpperCase().padStart(4, '0')} | DE=${sample.display_enable}`;
      }
    }
  }

  // ===========================================================================
  // 7. Tab Management & Event Handlers
  // ===========================================================================
  function switchTab(tabId) {
    state.activeTab = tabId;
    els.tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    els.tabContents.forEach(content => {
      content.classList.toggle('active', content.id === tabId);
    });
    if (tabId === 'tab-waveform') {
      renderWaveform();
    }
  }

  function setupEvents() {
    // Download Modal Listeners
    function openDlModal() {
      if (els.downloadModal) els.downloadModal.classList.add('active');
    }
    function closeDlModal() {
      if (els.downloadModal) els.downloadModal.classList.remove('active');
    }
    if (els.btnOpenDownloadModal) els.btnOpenDownloadModal.addEventListener('click', openDlModal);
    if (els.btnToolbarDownload) els.btnToolbarDownload.addEventListener('click', openDlModal);
    if (els.btnCloseDownloadModal) els.btnCloseDownloadModal.addEventListener('click', closeDlModal);
    if (els.downloadModal) {
      els.downloadModal.addEventListener('click', (e) => {
        if (e.target === els.downloadModal) closeDlModal();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDlModal();
    });

    // Individual Module Download & Copy
    if (els.btnDownloadModule) {
      els.btnDownloadModule.addEventListener('click', () => {
        const filename = state.currentModuleFile || 'minigpu_module.v';
        const content = state.currentModuleCode || (els.moduleCode ? els.moduleCode.textContent : '');
        if (!content) return;
        const blob = new Blob([content], { type: 'text/x-verilog;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
      });
    }

    if (els.btnCopyModuleRtl) {
      els.btnCopyModuleRtl.addEventListener('click', () => {
        const content = state.currentModuleCode || (els.moduleCode ? els.moduleCode.textContent : '');
        if (!content) return;
        navigator.clipboard.writeText(content).then(() => {
          const btn = els.btnCopyModuleRtl;
          const orig = btn.innerHTML;
          btn.innerHTML = '✓ Copied!';
          btn.style.color = 'var(--mgpu-success)';
          setTimeout(() => {
            btn.innerHTML = orig;
            btn.style.color = '';
          }, 2000);
        });
      });
    }

    // Toolbar buttons
    els.btnPlayPause.addEventListener('click', () => {
      if (state.stepper.running) stopPlayback();
      else startPlayback();
    });

    els.btnStep1.addEventListener('click', () => {
      stopPlayback();
      stepClockCycle();
      updateUI();
      updateDiagramTelemetry();
      renderFramebufferCanvas();
      if (state.activeTab === 'tab-waveform') renderWaveform();
    });

    els.btnStep10.addEventListener('click', () => {
      stopPlayback();
      for (let i = 0; i < 10; i++) stepClockCycle();
      updateUI();
      updateDiagramTelemetry();
      renderFramebufferCanvas();
      if (state.activeTab === 'tab-waveform') renderWaveform();
    });

    els.btnStep100.addEventListener('click', () => {
      stopPlayback();
      for (let i = 0; i < 100; i++) stepClockCycle();
      updateUI();
      updateDiagramTelemetry();
      renderFramebufferCanvas();
      if (state.activeTab === 'tab-waveform') renderWaveform();
    });

    if (els.btnStepCmd) els.btnStepCmd.addEventListener('click', stepUntilNextCommand);
    if (els.btnRunAll) els.btnRunAll.addEventListener('click', runFullScene);
    els.btnReset.addEventListener('click', resetHardwareState);

    els.speedSelect.addEventListener('change', (e) => {
      state.stepper.speedHz = parseInt(e.target.value, 10) || 2500;
    });

    els.btnRunBackend.addEventListener('click', runRemoteVerilogSimulation);

    // Waveform controls & cursor hover
    if (els.btnWaveZoomIn) {
      els.btnWaveZoomIn.addEventListener('click', () => {
        state.waveVisibleCycles = Math.max(12, Math.floor(state.waveVisibleCycles / 2));
        renderWaveform();
      });
    }
    if (els.btnWaveZoomOut) {
      els.btnWaveZoomOut.addEventListener('click', () => {
        state.waveVisibleCycles = Math.min(200, state.waveVisibleCycles * 2);
        renderWaveform();
      });
    }
    if (els.btnWaveLatest) {
      els.btnWaveLatest.addEventListener('click', () => {
        state.waveVisibleCycles = 48;
        state.waveHoverIdx = -1;
        if (els.waveCursorReadout) els.waveCursorReadout.textContent = 'Hover waveform to inspect exact clock cycle signals';
        renderWaveform();
      });
    }
    if (els.waveCanvas) {
      els.waveCanvas.addEventListener('mousemove', (e) => {
        const fullTrace = state.stepper.trace;
        if (!fullTrace || fullTrace.length < 2) return;
        const rect = els.waveCanvas.getBoundingClientRect();
        const visibleCount = Math.min(fullTrace.length, Math.max(12, state.waveVisibleCycles || 48));
        const labelW = 132;
        const colW = Math.max(4, (rect.width - labelW - 12) / visibleCount);
        const relX = e.clientX - rect.left - labelW;
        const idx = Math.floor(relX / colW);
        state.waveHoverIdx = (idx >= 0 && idx < visibleCount) ? idx : -1;
        renderWaveform();
      });
      els.waveCanvas.addEventListener('mouseleave', () => {
        state.waveHoverIdx = -1;
        renderWaveform();
      });
    }

    // Studio inputs
    els.shapeSelect.addEventListener('change', updateShapeParamFields);
    els.inputColor.addEventListener('input', (e) => {
      els.hexColor.value = e.target.value.toUpperCase();
    });
    els.hexColor.addEventListener('input', (e) => {
      const val = e.target.value;
      if (/^#[0-9a-fA-F]{6}$/.test(val)) els.inputColor.value = val;
    });
    els.btnAddCommand.addEventListener('click', addCommandFromInputs);
    els.btnClearQueue.addEventListener('click', () => {
      state.commandQueue = [];
      renderQueueList();
      resetHardwareState();
    });
    els.presetSelect.addEventListener('change', (e) => {
      loadPreset(e.target.value);
    });

    // Diagram zoom / pan (fast root transform update without rebuilding DOM)
    function applyDiagramTransform() {
      if (state.diagramRefs && state.diagramRefs.rootGroup) {
        state.diagramRefs.rootGroup.setAttribute(
          'transform',
          `translate(${state.diagramPan.x}, ${state.diagramPan.y}) scale(${state.diagramZoom})`
        );
      } else {
        renderArchitectureDiagram();
      }
    }

    els.btnZoomIn.addEventListener('click', () => {
      state.diagramZoom = Math.min(2.2, +(state.diagramZoom + 0.15).toFixed(2));
      applyDiagramTransform();
    });
    els.btnZoomOut.addEventListener('click', () => {
      state.diagramZoom = Math.max(0.55, +(state.diagramZoom - 0.15).toFixed(2));
      applyDiagramTransform();
    });
    els.btnZoomFit.addEventListener('click', () => {
      state.diagramZoom = 1.0;
      state.diagramPan = { x: 0, y: 0 };
      applyDiagramTransform();
    });

    els.diagramViewport.addEventListener('mousedown', (e) => {
      if (e.target.closest('button') || e.target.closest('g[data-block-id]')) return;
      state.isPanning = true;
      state.panStart = { x: e.clientX - state.diagramPan.x, y: e.clientY - state.diagramPan.y };
    });
    window.addEventListener('mousemove', (e) => {
      if (state.isPanning) {
        state.diagramPan.x = e.clientX - state.panStart.x;
        state.diagramPan.y = e.clientY - state.panStart.y;
        applyDiagramTransform();
      }
    });
    window.addEventListener('mouseup', () => {
      state.isPanning = false;
    });

    // Framebuffer pixel hover inspection
    els.fbCanvas.addEventListener('mousemove', (e) => {
      const rect = els.fbCanvas.getBoundingClientRect();
      const scaleX = 160 / rect.width;
      const scaleY = 120 / rect.height;
      const x = Math.min(159, Math.max(0, Math.floor((e.clientX - rect.left) * scaleX)));
      const y = Math.min(119, Math.max(0, Math.floor((e.clientY - rect.top) * scaleY)));
      const addr = y * 160 + x;
      const color = state.stepper.framebuffer[addr];
      const hex = '#' + color.toString(16).padStart(6, '0').toUpperCase();

      els.pixelHoverCoord.textContent = `(${x}, ${y})`;
      els.pixelHoverColor.textContent = hex;
      els.pixelHoverAddr.textContent = `0x${addr.toString(16).toUpperCase().padStart(4, '0')} (${addr})`;
    });

    // Tabs
    els.tabBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tabId = e.currentTarget.getAttribute('data-tab');
        switchTab(tabId);
      });
    });

    // Window resize
    window.addEventListener('resize', () => {
      if (state.activeTab === 'tab-waveform') renderWaveform();
    });
  }

  // ===========================================================================
  // Initializer
  // ===========================================================================
  window.addEventListener('DOMContentLoaded', () => {
    initDOMElements();
    updateShapeParamFields();
    setupEvents();
    loadPreset('default');
    renderArchitectureDiagram();
    updateModuleInspector();
    resetHardwareState();

    // Theme Change Listeners
    window.addEventListener('ecx-theme-change', () => {
      renderArchitectureDiagram();
      if (state.activeTab === 'tab-waveform') renderWaveform();
    });
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
          renderArchitectureDiagram();
          if (state.activeTab === 'tab-waveform') renderWaveform();
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });
  });

})();
