// =============================================================================
// EcrioniX GPU Master - Experiment 01: 1-Pixel GPU
// Interactive RTL Simulation Engine, High-DPI Waveform Canvas & Student Challenges
// =============================================================================

(function() {
  'use strict';

  // --- Verilog RTL Source Code ---
  const RTL_SOURCE = `// =============================================================================
// Project: EcrioniX GPU Master - Experiment 01
// Module:  pixel_generator
// Purpose: Synthesizable 1-Pixel Graphics Pipeline Stage with Registered Latency
// Author:  EcrioniX Hardware Engineering & VLSI Academy (https://ecrionix.org)
// =============================================================================

\`timescale 1ns / 1ps

module pixel_generator (
    input  wire        clk,
    input  wire        rst,             // Synchronous active-high reset
    input  wire        pixel_valid_in,  // Input pixel valid strobe
    input  wire [9:0]  pixel_x_in,      // 10-bit horizontal coordinate (0-1023)
    input  wire [9:0]  pixel_y_in,      // 10-bit vertical coordinate (0-1023)
    input  wire [7:0]  red_in,          // 8-bit Red component (0-255)
    input  wire [7:0]  green_in,        // 8-bit Green component (0-255)
    input  wire [7:0]  blue_in,         // 8-bit Blue component (0-255)

    output reg         pixel_valid_out, // 1-cycle registered valid output
    output reg  [9:0]  pixel_x_out,     // 1-cycle registered horizontal coordinate
    output reg  [9:0]  pixel_y_out,     // 1-cycle registered vertical coordinate
    output reg  [7:0]  red_out,         // 1-cycle registered Red component
    output reg  [7:0]  green_out,       // 1-cycle registered Green component
    output reg  [7:0]  blue_out         // 1-cycle registered Blue component
);

    // Sequential registered pixel generation logic
    always @(posedge clk) begin
        if (rst) begin
            // Synchronous reset clears all registered state to 0
            pixel_valid_out <= 1'b0;
            pixel_x_out     <= 10'd0;
            pixel_y_out     <= 10'd0;
            red_out         <= 8'd0;
            green_out       <= 8'd0;
            blue_out        <= 8'd0;
        end
        else begin
            // Propagate valid signal through flip-flop stage
            pixel_valid_out <= pixel_valid_in;

            // When pixel_valid_in is HIGH, latch new coordinate and RGB data
            if (pixel_valid_in) begin
                pixel_x_out <= pixel_x_in;
                pixel_y_out <= pixel_y_in;
                red_out     <= red_in;
                green_out   <= green_in;
                blue_out    <= blue_in;
            end
            // When pixel_valid_in is LOW, previous coordinate and RGB values
            // are held stable in registers while pixel_valid_out deasserts.
        end
    end

endmodule`;

  const TB_SOURCE = `// =============================================================================
// Project: EcrioniX GPU Master - Experiment 01
// Module:  pixel_generator_tb
// Purpose: Hardware Verification Testbench for 1-Pixel Graphics Pipeline Stage
// Author:  EcrioniX Hardware Engineering & VLSI Academy (https://ecrionix.org)
// =============================================================================

\`timescale 1ns / 1ps

module pixel_generator_tb;

    reg        clk;
    reg        rst;
    reg        pixel_valid_in;
    reg  [9:0] pixel_x_in;
    reg  [9:0] pixel_y_in;
    reg  [7:0] red_in;
    reg  [7:0] green_in;
    reg  [7:0] blue_in;

    wire       pixel_valid_out;
    wire [9:0] pixel_x_out;
    wire [9:0] pixel_y_out;
    wire [7:0] red_out;
    wire [7:0] green_out;
    wire [7:0] blue_out;

    integer pass_count = 0;
    integer fail_count = 0;

    // Instantiate Unit Under Test (UUT)
    pixel_generator uut (
        .clk(clk),
        .rst(rst),
        .pixel_valid_in(pixel_valid_in),
        .pixel_x_in(pixel_x_in),
        .pixel_y_in(pixel_y_in),
        .red_in(red_in),
        .green_in(green_in),
        .blue_in(blue_in),
        .pixel_valid_out(pixel_valid_out),
        .pixel_x_out(pixel_x_out),
        .pixel_y_out(pixel_y_out),
        .red_out(red_out),
        .green_out(green_out),
        .blue_out(blue_out)
    );

    // 50 MHz clock generator (20ns period: 10ns HIGH, 10ns LOW)
    always #10 clk = ~clk;

    initial begin
        $dumpfile("pixel_sim.vcd");
        $dumpvars(0, pixel_generator_tb);

        $display("=================================================================");
        $display("   ECRIONIX GPU MASTER - EXPERIMENT 01: 1-PIXEL VERIFICATION    ");
        $display("=================================================================");

        clk = 0; rst = 1; pixel_valid_in = 0;
        pixel_x_in = 10'd0; pixel_y_in = 10'd0;
        red_in = 8'd0; green_in = 8'd0; blue_in = 8'd0;

        #25;
        @(posedge clk); #1;
        if (pixel_valid_out === 1'b0 && red_out === 8'd0 && green_out === 8'd0 && blue_out === 8'd0 && pixel_x_out === 10'd0 && pixel_y_out === 10'd0) begin
            $display("[TEST 1 PASS] Reset holds all outputs at 0.");
            pass_count = pass_count + 1;
        end else begin
            $display("[TEST 1 FAIL] Reset did not clear outputs!");
            fail_count = fail_count + 1;
        end

        rst = 0;

        // TEST 2: Pure Red Pixel at (0, 0)
        @(negedge clk);
        pixel_valid_in = 1; pixel_x_in = 10'd0; pixel_y_in = 10'd0;
        red_in = 8'd255; green_in = 8'd0; blue_in = 8'd0;
        @(posedge clk); #1;
        if (pixel_valid_out === 1'b1 && red_out === 8'd255 && green_out === 8'd0 && blue_out === 8'd0 && pixel_x_out === 10'd0 && pixel_y_out === 10'd0) begin
            $display("[TEST 2 PASS] Pure Red (255, 0, 0) at (0,0) captured with 1-cycle latency.");
            pass_count = pass_count + 1;
        end else begin
            $display("[TEST 2 FAIL] Pure Red failed!");
            fail_count = fail_count + 1;
        end

        // TEST 3: Pure Blue Pixel at (10, 20)
        @(negedge clk);
        pixel_valid_in = 1; pixel_x_in = 10'd10; pixel_y_in = 10'd20;
        red_in = 8'd0; green_in = 8'd0; blue_in = 8'd255;
        @(posedge clk); #1;
        if (pixel_valid_out === 1'b1 && red_out === 8'd0 && green_out === 8'd0 && blue_out === 8'd255 && pixel_x_out === 10'd10 && pixel_y_out === 10'd20) begin
            $display("[TEST 3 PASS] Pure Blue (0, 0, 255) at (10,20) captured correctly.");
            pass_count = pass_count + 1;
        end else begin
            $display("[TEST 3 FAIL] Pure Blue failed!");
            fail_count = fail_count + 1;
        end

        // TEST 4: Yellow Pixel at (100, 200)
        @(negedge clk);
        pixel_valid_in = 1; pixel_x_in = 10'd100; pixel_y_in = 10'd200;
        red_in = 8'd255; green_in = 8'd255; blue_in = 8'd0;
        @(posedge clk); #1;
        if (pixel_valid_out === 1'b1 && red_out === 8'd255 && green_out === 8'd255 && blue_out === 8'd0 && pixel_x_out === 10'd100 && pixel_y_out === 10'd200) begin
            $display("[TEST 4 PASS] Yellow (255, 255, 0) at (100,200) captured correctly.");
            pass_count = pass_count + 1;
        end else begin
            $display("[TEST 4 FAIL] Yellow failed!");
            fail_count = fail_count + 1;
        end

        // TEST 5: Valid=0 Output Retention Check
        @(negedge clk);
        pixel_valid_in = 0; pixel_x_in = 10'd555; pixel_y_in = 10'd777;
        red_in = 8'd42; green_in = 8'd42; blue_in = 8'd42;
        @(posedge clk); #1;
        if (pixel_valid_out === 1'b0 && red_out === 8'd255 && green_out === 8'd255 && blue_out === 8'd0 && pixel_x_out === 10'd100 && pixel_y_out === 10'd200) begin
            $display("[TEST 5 PASS] Valid=0 holds previous color/coords while pixel_valid_out goes LOW.");
            pass_count = pass_count + 1;
        end else begin
            $display("[TEST 5 FAIL] Outputs did not hold when valid=0!");
            fail_count = fail_count + 1;
        end

        // TEST 6: Consecutive Valid Inputs
        @(negedge clk);
        pixel_valid_in = 1; pixel_x_in = 10'd1; pixel_y_in = 10'd1;
        red_in = 8'd10; green_in = 8'd20; blue_in = 8'd30;
        @(negedge clk);
        pixel_valid_in = 1; pixel_x_in = 10'd2; pixel_y_in = 10'd2;
        red_in = 8'd40; green_in = 8'd50; blue_in = 8'd60;
        @(posedge clk); #1;
        if (pixel_valid_out === 1'b1 && red_out === 8'd40 && green_out === 8'd50 && blue_out === 8'd60 && pixel_x_out === 10'd2 && pixel_y_out === 10'd2) begin
            $display("[TEST 6 PASS] Consecutive valid streaming correctly updates every clock edge.");
            pass_count = pass_count + 1;
        end else begin
            $display("[TEST 6 FAIL] Consecutive valid streaming failed!");
            fail_count = fail_count + 1;
        end

        // TEST 7: RGB Boundaries (0, 1, 127, 128, 254, 255)
        @(negedge clk);
        pixel_valid_in = 1; pixel_x_in = 10'd50; pixel_y_in = 10'd50;
        red_in = 8'd0; green_in = 8'd1; blue_in = 8'd127;
        @(posedge clk); #1;
        if (red_out === 8'd0 && green_out === 8'd1 && blue_out === 8'd127) pass_count = pass_count + 1;
        else fail_count = fail_count + 1;

        @(negedge clk);
        red_in = 8'd128; green_in = 8'd254; blue_in = 8'd255;
        @(posedge clk); #1;
        if (red_out === 8'd128 && green_out === 8'd254 && blue_out === 8'd255) pass_count = pass_count + 1;
        else fail_count = fail_count + 1;

        // TEST 8: Coordinate Boundaries (0, 1, 1022, 1023)
        @(negedge clk);
        pixel_x_in = 10'd0; pixel_y_in = 10'd1;
        @(posedge clk); #1;
        if (pixel_x_out === 10'd0 && pixel_y_out === 10'd1) pass_count = pass_count + 1;
        else fail_count = fail_count + 1;

        @(negedge clk);
        pixel_x_in = 10'd1022; pixel_y_in = 10'd1023;
        @(posedge clk); #1;
        if (pixel_x_out === 10'd1022 && pixel_y_out === 10'd1023) pass_count = pass_count + 1;
        else fail_count = fail_count + 1;

        // TEST 9: Synchronous Reset override
        @(negedge clk);
        rst = 1; pixel_valid_in = 1; red_in = 8'd255; green_in = 8'd255; blue_in = 8'd255;
        @(posedge clk); #1;
        if (pixel_valid_out === 1'b0 && red_out === 8'd0 && green_out === 8'd0 && blue_out === 8'd0) begin
            $display("[TEST 9 PASS] Synchronous reset overrides valid input and clears registers.");
            pass_count = pass_count + 1;
        end else begin
            $display("[TEST 9 FAIL] Synchronous reset override failed!");
            fail_count = fail_count + 1;
        end

        $display("=================================================================");
        $display("   EXPERIMENT 01 SUMMARY: %0d PASSED, %0d FAILED               ", pass_count, fail_count);
        $display("=================================================================");
        #20;
        $finish;
    end
endmodule`;

  // --- Hardware Simulation State ---
  const state = {
    inputs: {
      clk: 0,
      rst: 0,
      pixel_valid_in: 1,
      pixel_x_in: 0,
      pixel_y_in: 0,
      red_in: 255,
      green_in: 0,
      blue_in: 0
    },
    registers: {
      pixel_valid_out: 1,
      pixel_x_out: 0,
      pixel_y_out: 0,
      red_out: 255,
      green_out: 0,
      blue_out: 0
    },
    cycle: 0,
    running: false,
    timer: null,
    history: [],
    challenges: {
      c1: false,
      c2: false,
      c3: false,
      c4: false,
      c5: false,
      c6: false
    }
  };

  // Waveform interactive viewer state
  let waveZoom = 1.0;
  let waveHoverIndex = null;

  // Helper functions
  function toBinary8(val) {
    return (val >>> 0).toString(2).padStart(8, '0');
  }
  function toBinary10(val) {
    return (val >>> 0).toString(2).padStart(10, '0');
  }
  function toHexColor(r, g, b) {
    const hr = r.toString(16).padStart(2, '0').toUpperCase();
    const hg = g.toString(16).padStart(2, '0').toUpperCase();
    const hb = b.toString(16).padStart(2, '0').toUpperCase();
    return `#${hr}${hg}${hb}`;
  }

  // --- Cycle-Accurate Verilog RTL Step Execution ---
  function stepClockCycle() {
    state.cycle += 1;
    state.inputs.clk = (state.inputs.clk === 0) ? 1 : 0;

    // Rising edge posedge clk triggers sequential DFF updates
    if (state.inputs.rst === 1) {
      state.registers.pixel_valid_out = 0;
      state.registers.pixel_x_out = 0;
      state.registers.pixel_y_out = 0;
      state.registers.red_out = 0;
      state.registers.green_out = 0;
      state.registers.blue_out = 0;
    } else {
      state.registers.pixel_valid_out = state.inputs.pixel_valid_in;
      if (state.inputs.pixel_valid_in === 1) {
        state.registers.pixel_x_out = state.inputs.pixel_x_in;
        state.registers.pixel_y_out = state.inputs.pixel_y_in;
        state.registers.red_out = state.inputs.red_in;
        state.registers.green_out = state.inputs.green_in;
        state.registers.blue_out = state.inputs.blue_in;
      }
    }

    // Record waveform snapshot
    state.history.push({
      cycle: state.cycle,
      clk: 1,
      rst: state.inputs.rst,
      valid_in: state.inputs.pixel_valid_in,
      x_in: state.inputs.pixel_x_in,
      y_in: state.inputs.pixel_y_in,
      r_in: state.inputs.red_in,
      g_in: state.inputs.green_in,
      b_in: state.inputs.blue_in,
      valid_out: state.registers.pixel_valid_out,
      x_out: state.registers.pixel_x_out,
      y_out: state.registers.pixel_y_out,
      r_out: state.registers.red_out,
      g_out: state.registers.green_out,
      b_out: state.registers.blue_out
    });

    if (state.history.length > 32) {
      state.history.shift();
    }

    checkChallenges();
    updateUI();
    drawWaveforms();
  }

  function resetExperiment() {
    state.cycle = 0;
    state.inputs.clk = 0;
    state.inputs.rst = 0;
    state.inputs.pixel_valid_in = 1;
    state.inputs.pixel_x_in = 0;
    state.inputs.pixel_y_in = 0;
    state.inputs.red_in = 255;
    state.inputs.green_in = 0;
    state.inputs.blue_in = 0;

    state.registers.pixel_valid_out = 1;
    state.registers.pixel_x_out = 0;
    state.registers.pixel_y_out = 0;
    state.registers.red_out = 255;
    state.registers.green_out = 0;
    state.registers.blue_out = 0;

    state.history = [];
    waveHoverIndex = null;

    // Seed Cycle 0 initial state
    state.history.push({
      cycle: 0,
      clk: 0,
      rst: 0,
      valid_in: 1,
      x_in: 0,
      y_in: 0,
      r_in: 255,
      g_in: 0,
      b_in: 0,
      valid_out: 1,
      x_out: 0,
      y_out: 0,
      r_out: 255,
      g_out: 0,
      b_out: 0
    });

    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
      state.running = false;
      const btn = document.getElementById('btnRunAuto');
      if (btn) btn.innerHTML = '▶ Auto-Clock';
      const btnQ = document.getElementById('btnQuickAuto');
      if (btnQ) btnQ.innerHTML = '▶ Auto-Clock';
    }

    updateUI();
    drawWaveforms();
  }

  // --- Student Challenge Evaluator ---
  function checkChallenges() {
    const reg = state.registers;
    const inp = state.inputs;

    if (reg.pixel_valid_out === 1 && reg.red_out === 255 && reg.green_out === 0 && reg.blue_out === 0) {
      markChallenge('c1', true);
    }
    if (reg.pixel_valid_out === 1 && reg.red_out === 0 && reg.green_out === 0 && reg.blue_out === 255) {
      markChallenge('c2', true);
    }
    if (reg.pixel_valid_out === 1 && reg.red_out === 255 && reg.green_out === 255 && reg.blue_out === 0) {
      markChallenge('c3', true);
    }
    if (reg.pixel_valid_out === 1 && reg.red_out === 255 && reg.green_out === 255 && reg.blue_out === 255) {
      markChallenge('c4', true);
    }
    if (reg.pixel_valid_out === 1 && reg.pixel_x_out === 10 && reg.pixel_y_out === 20) {
      markChallenge('c5', true);
    }
    if (inp.pixel_valid_in === 0 && reg.pixel_valid_out === 0 && (reg.red_out > 0 || reg.green_out > 0 || reg.blue_out > 0)) {
      markChallenge('c6', true);
    }
  }

  function markChallenge(id, passed) {
    if (!state.challenges[id] && passed) {
      state.challenges[id] = true;
      const num = id.slice(1);
      const card = document.getElementById(`challengeCard${num}`);
      const badge = document.getElementById(`challengeBadge${num}`);
      if (card && badge) {
        card.classList.add('completed');
        badge.classList.remove('pending');
        badge.classList.add('completed');
        badge.textContent = '✓ Completed';
      }
      updateProgressCount();
    }
  }

  function updateProgressCount() {
    const completed = Object.values(state.challenges).filter(Boolean).length;
    const elProg = document.getElementById('challengesProgress');
    if (elProg) {
      elProg.textContent = `${completed} / 6 Completed`;
      if (completed === 6) {
        elProg.style.background = '#10B981';
        elProg.style.color = '#FFF';
      }
    }
  }

  // --- UI Update Routine ---
  function updateUI() {
    const inp = state.inputs;
    const reg = state.registers;

    const inHex = toHexColor(inp.red_in, inp.green_in, inp.blue_in);
    const outHex = toHexColor(reg.red_out, reg.green_out, reg.blue_out);

    // 1. Slider value displays
    const rVal = document.getElementById('valRed');
    const gVal = document.getElementById('valGreen');
    const bVal = document.getElementById('valBlue');
    if (rVal) rVal.textContent = inp.red_in;
    if (gVal) gVal.textContent = inp.green_in;
    if (bVal) bVal.textContent = inp.blue_in;

    // Sliders position synchronization
    const sR = document.getElementById('sliderRed');
    const sG = document.getElementById('sliderGreen');
    const sB = document.getElementById('sliderBlue');
    if (sR && parseInt(sR.value, 10) !== inp.red_in) sR.value = inp.red_in;
    if (sG && parseInt(sG.value, 10) !== inp.green_in) sG.value = inp.green_in;
    if (sB && parseInt(sB.value, 10) !== inp.blue_in) sB.value = inp.blue_in;

    // 2. Coordinate inputs
    const inX = document.getElementById('inputCoordX');
    const inY = document.getElementById('inputCoordY');
    if (inX && parseInt(inX.value, 10) !== inp.pixel_x_in) inX.value = inp.pixel_x_in;
    if (inY && parseInt(inY.value, 10) !== inp.pixel_y_in) inY.value = inp.pixel_y_in;

    // 3. Valid and Reset checkboxes
    const chkValid = document.getElementById('chkValidIn');
    const chkRst = document.getElementById('chkRst');
    if (chkValid) chkValid.checked = (inp.pixel_valid_in === 1);
    if (chkRst) chkRst.checked = (inp.rst === 1);

    // 4. Section 2: Mathematical Breakdown
    const mRDec = document.getElementById('mathRedDec');
    const mGDec = document.getElementById('mathGreenDec');
    const mBDec = document.getElementById('mathBlueDec');
    const mRBin = document.getElementById('mathRedBin');
    const mGBin = document.getElementById('mathGreenBin');
    const mBBin = document.getElementById('mathBlueBin');
    const mDot  = document.getElementById('mathColorDot');
    const mHex  = document.getElementById('mathResultHex');

    if (mRDec) mRDec.textContent = inp.red_in;
    if (mGDec) mGDec.textContent = inp.green_in;
    if (mBDec) mBDec.textContent = inp.blue_in;
    if (mRBin) mRBin.textContent = toBinary8(inp.red_in);
    if (mGBin) mGBin.textContent = toBinary8(inp.green_in);
    if (mBBin) mBBin.textContent = toBinary8(inp.blue_in);
    if (mDot)  mDot.style.backgroundColor = inHex;
    if (mHex)  mHex.textContent = inHex;

    // 5. Section 3: Magnified Pixel Display & Telemetry
    // Immediate responsive color representation for interactive learning
    const pixelBox = document.getElementById('magnifiedPixel');
    const activeColor = (inp.rst === 1) ? '#000000' : inHex;
    if (pixelBox) {
      pixelBox.style.backgroundColor = activeColor;
      pixelBox.style.boxShadow = `0 12px 36px ${activeColor}55`;
    }

    const tCoords = document.getElementById('telemCoords');
    const tStatus = document.getElementById('telemStatus');
    const tDecimal = document.getElementById('telemDecimal');
    const tHex = document.getElementById('telemHex');
    const tBinary = document.getElementById('telemBinary');

    if (tCoords) tCoords.textContent = `(${inp.pixel_x_in}, ${inp.pixel_y_in})`;
    if (tStatus) {
      if (inp.rst === 1) {
        tStatus.textContent = '⚠ RESET ASSERTED';
        tStatus.style.color = '#EF4444';
      } else if (inp.pixel_valid_in === 1) {
        tStatus.textContent = '● VALID (Active)';
        tStatus.style.color = '#10B981';
      } else {
        tStatus.textContent = '○ INACTIVE (valid_in=0)';
        tStatus.style.color = '#94A3B8';
      }
    }
    if (tDecimal) tDecimal.textContent = (inp.rst === 1) ? 'rgb(0, 0, 0)' : `rgb(${inp.red_in}, ${inp.green_in}, ${inp.blue_in})`;
    if (tHex) tHex.textContent = activeColor;
    if (tBinary) tBinary.textContent = (inp.rst === 1) ? '00000000_00000000_00000000' : `${toBinary8(inp.red_in)}_${toBinary8(inp.green_in)}_${toBinary8(inp.blue_in)}`;

    // 6. Clock indicator and cycle count
    const ind = document.getElementById('clkIndicator');
    if (ind) ind.classList.toggle('active', inp.clk === 1);
    const cyc = document.getElementById('simCycleCount');
    if (cyc) cyc.textContent = `Cycle: ${state.cycle}`;

    // 7. Signal Probe Table
    const elClk = document.getElementById('sigClk');
    const elRst = document.getElementById('sigRst');
    const elValIn = document.getElementById('sigValidIn');
    const elCoordIn = document.getElementById('sigCoordIn');
    const elRgbIn = document.getElementById('sigRgbIn');
    const elValOut = document.getElementById('sigValidOut');
    const elCoordOut = document.getElementById('sigCoordOut');
    const elRgbOut = document.getElementById('sigRgbOut');

    if (elClk) elClk.textContent = inp.clk;
    if (elRst) elRst.textContent = inp.rst;
    if (elValIn) elValIn.textContent = inp.pixel_valid_in;
    if (elCoordIn) elCoordIn.textContent = `(${inp.pixel_x_in}, ${inp.pixel_y_in})`;
    if (elRgbIn) elRgbIn.innerHTML = `<span style="display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:middle;margin-right:6px;background:${inHex};border:1px solid rgba(0,0,0,0.25)"></span>${inHex} (${inp.red_in},${inp.green_in},${inp.blue_in})`;

    if (elValOut) elValOut.textContent = reg.pixel_valid_out;
    if (elCoordOut) elCoordOut.textContent = `(${reg.pixel_x_out}, ${reg.pixel_y_out})`;
    if (elRgbOut) elRgbOut.innerHTML = `<span style="display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:middle;margin-right:6px;background:${outHex};border:1px solid rgba(0,0,0,0.25)"></span>${outHex} (${reg.red_out},${reg.green_out},${reg.blue_out})`;

    // 8. Block Diagram SVG signals (guarded)
    const svgInRgb = document.getElementById('svgInRgb');
    if (svgInRgb) svgInRgb.textContent = `${inp.red_in},${inp.green_in},${inp.blue_in}`;
    const svgInCoords = document.getElementById('svgInCoords');
    if (svgInCoords) svgInCoords.textContent = `(${inp.pixel_x_in},${inp.pixel_y_in})`;
    const svgInValid = document.getElementById('svgInValid');
    if (svgInValid) svgInValid.textContent = `valid=${inp.pixel_valid_in}`;
    const svgOutRgb = document.getElementById('svgOutRgb');
    if (svgOutRgb) svgOutRgb.textContent = `${reg.red_out},${reg.green_out},${reg.blue_out}`;
    const svgOutCoords = document.getElementById('svgOutCoords');
    if (svgOutCoords) svgOutCoords.textContent = `(${reg.pixel_x_out},${reg.pixel_y_out})`;
    const svgOutValid = document.getElementById('svgOutValid');
    if (svgOutValid) svgOutValid.textContent = `valid=${reg.pixel_valid_out}`;
    const svgPixelPreview = document.getElementById('svgPixelPreview');
    if (svgPixelPreview) svgPixelPreview.setAttribute('fill', outHex);
  }

  // --- High-DPI Digital Waveform Engine ---
  function drawWaveforms() {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const history = state.history;
    if (history.length === 0) return;

    const signals = [
      { name: 'clk',               type: 'digital',    color: '#38BDF8' },
      { name: 'rst',               type: 'digital',    color: '#EF4444' },
      { name: 'valid_in',          type: 'digital',    color: '#A855F7' },
      { name: 'coords_in [9:0]',   type: 'bus_coords', color: '#60A5FA' },
      { name: 'RGB_in [23:0]',     type: 'color_in',   color: '#EC4899' },
      { name: 'valid_out',         type: 'digital',    color: '#22C55E' },
      { name: 'coords_out [9:0]',  type: 'bus_coords', color: '#38BDF8' },
      { name: 'RGB_out [23:0]',    type: 'color_out',  color: '#10B981' }
    ];

    const labelWidth = 150;
    const rowHeight = 36;
    const topMargin = 30;
    const cssHeight = topMargin + signals.length * rowHeight + 10;

    // Device Pixel Ratio scaling for ultra-sharp typography and vector lines
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    const parentWidth = (canvas.parentElement ? canvas.parentElement.clientWidth : 900) || 900;
    const basePlotWidth = Math.max(500, parentWidth - labelWidth - 30);
    const stepX = Math.max(56, Math.round((basePlotWidth / Math.max(8, history.length)) * waveZoom));
    const totalCssWidth = Math.max(parentWidth, labelWidth + history.length * stepX + 60);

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

    // 1. Cycle Columns & Timing Grid
    for (let i = 0; i < history.length; i++) {
      const h = history[i];
      const x0 = labelWidth + i * stepX;
      const x1 = x0 + stepX;

      // Active Valid Strobe Background Highlight
      if (h.valid_out === 1) {
        ctx.fillStyle = 'rgba(34, 197, 94, 0.08)';
        ctx.fillRect(x0, topMargin, stepX, cssHeight - topMargin);
      }

      // Vertical Grid Lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, topMargin);
      ctx.lineTo(x0, cssHeight);
      ctx.stroke();

      // Rising Clock Edge Tick Mark
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.beginPath();
      ctx.moveTo(x0, topMargin - 4);
      ctx.lineTo(x0, topMargin + 6);
      ctx.stroke();

      // Cycle Header Number & Time in Nanoseconds
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillStyle = (waveHoverIndex === i) ? '#38BDF8' : '#94A3B8';
      ctx.textAlign = 'center';
      ctx.fillText(`C${h.cycle}`, x0 + stepX / 2, 14);

      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#64748B';
      ctx.fillText(`${h.cycle * 20}ns`, x0 + stepX / 2, 25);
    }

    // 2. Horizontal Signal Dividers
    signals.forEach((sig, rIdx) => {
      const yBase = topMargin + (rIdx + 1) * rowHeight;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, yBase);
      ctx.lineTo(totalCssWidth, yBase);
      ctx.stroke();
    });

    // 3. Render Signal Traces
    signals.forEach((sig, rIdx) => {
      const yBase = topMargin + (rIdx + 1) * rowHeight - 8;
      const yHigh = yBase - 18;

      history.forEach((h, i) => {
        const x0 = labelWidth + i * stepX;
        const x1 = x0 + stepX;

        if (sig.name === 'clk') {
          const xMid = x0 + stepX / 2;
          ctx.strokeStyle = sig.color;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(x0, yBase);
          ctx.lineTo(x0, yHigh);
          ctx.lineTo(xMid, yHigh);
          ctx.lineTo(xMid, yBase);
          ctx.lineTo(x1, yBase);
          ctx.stroke();

          ctx.font = 'bold 9px "JetBrains Mono", monospace';
          ctx.fillStyle = sig.color;
          ctx.textAlign = 'center';
          ctx.fillText('1', x0 + stepX / 4, yHigh - 3);
          ctx.fillText('0', x0 + 3 * stepX / 4, yBase - 3);

        } else if (sig.type === 'digital') {
          let val = 0;
          if (sig.name === 'rst') val = h.rst;
          else if (sig.name === 'valid_in') val = h.valid_in;
          else if (sig.name === 'valid_out') val = h.valid_out;

          const y = (val === 1) ? yHigh : yBase;

          ctx.strokeStyle = sig.color;
          ctx.lineWidth = 2.2;
          ctx.beginPath();

          if (i === 0) {
            ctx.moveTo(x0, y);
          } else {
            let prevVal = 0;
            const ph = history[i - 1];
            if (sig.name === 'rst') prevVal = ph.rst;
            else if (sig.name === 'valid_in') prevVal = ph.valid_in;
            else if (sig.name === 'valid_out') prevVal = ph.valid_out;

            const yPrev = (prevVal === 1) ? yHigh : yBase;
            ctx.moveTo(x0, yPrev);
            ctx.lineTo(x0, y);
          }
          ctx.lineTo(x1, y);
          ctx.stroke();

          // Value marker
          ctx.font = 'bold 10px "JetBrains Mono", monospace';
          ctx.fillStyle = (val === 1) ? sig.color : '#64748B';
          ctx.textAlign = 'center';
          ctx.fillText(String(val), x0 + stepX / 2, (val === 1 ? yHigh - 3 : yBase - 3));

        } else if (sig.type === 'bus_coords') {
          const isOut = (sig.name.indexOf('out') !== -1);
          const coordsText = isOut ? `(${h.x_out},${h.y_out})` : `(${h.x_in},${h.y_in})`;

          // Hexagonal bus polygon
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
          ctx.strokeStyle = sig.color;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.font = 'bold 11px "JetBrains Mono", monospace';
          ctx.fillStyle = '#F8FAFC';
          ctx.textAlign = 'center';
          ctx.fillText(coordsText, x0 + stepX / 2, yBase - 4);

        } else if (sig.type === 'color_in' || sig.type === 'color_out') {
          const isOut = (sig.type === 'color_out');
          const r = isOut ? h.r_out : h.r_in;
          const g = isOut ? h.g_out : h.g_in;
          const b = isOut ? h.b_out : h.b_in;
          const hex = toHexColor(r, g, b);

          // Hexagonal bus polygon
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

          // Color preview chip
          ctx.fillStyle = hex;
          ctx.fillRect(x0 + 10, yHigh + 3, 12, 12);
          ctx.strokeStyle = 'rgba(255,255,255,0.4)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x0 + 10, yHigh + 3, 12, 12);

          // Hex string
          ctx.font = 'bold 11px "JetBrains Mono", monospace';
          ctx.fillStyle = '#F8FAFC';
          ctx.textAlign = 'left';
          ctx.fillText(hex, x0 + 26, yBase - 4);
        }
      });
    });

    // 4. Signal Label Gutter (Fixed Overlay)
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
      const yBase = topMargin + (rIdx + 1) * rowHeight - 8;
      ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.fillStyle = sig.color;
      ctx.textAlign = 'left';
      ctx.fillText(sig.name, 14, yBase - 3);
    });

    // 5. Interactive Cursor Line & Tooltip Indicator
    if (waveHoverIndex !== null && waveHoverIndex >= 0 && waveHoverIndex < history.length) {
      const hx = labelWidth + waveHoverIndex * stepX + stepX / 2;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(hx, topMargin);
      ctx.lineTo(hx, cssHeight);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cursor Top Pill
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(hx, topMargin, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // --- Waveform Interaction & Hover Handlers ---
  function setupWaveformInteraction() {
    const canvas = document.getElementById('waveCanvas');
    const readout = document.getElementById('waveCursorInfo');
    if (!canvas) return;

    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const labelWidth = 150;

      if (mouseX < labelWidth) {
        waveHoverIndex = null;
        drawWaveforms();
        return;
      }

      const history = state.history;
      if (history.length === 0) return;

      const parentWidth = (canvas.parentElement ? canvas.parentElement.clientWidth : 900) || 900;
      const basePlotWidth = Math.max(500, parentWidth - labelWidth - 30);
      const stepX = Math.max(56, Math.round((basePlotWidth / Math.max(8, history.length)) * waveZoom));

      const idx = Math.floor((mouseX - labelWidth) / stepX);
      if (idx >= 0 && idx < history.length) {
        waveHoverIndex = idx;
        const h = history[idx];
        const hexIn = toHexColor(h.r_in, h.g_in, h.b_in);
        const hexOut = toHexColor(h.r_out, h.g_out, h.b_out);

        if (readout) {
          readout.innerHTML = `
            <span style="color:#FFF;background:#0284C7;padding:0.15rem 0.45rem;border-radius:4px;font-weight:700">Cycle C${h.cycle} (@${h.cycle * 20}ns)</span>
            <span>clk: <strong style="color:#38BDF8">${h.clk}</strong></span>
            <span>rst: <strong style="color:#EF4444">${h.rst}</strong></span>
            <span>valid_in: <strong style="color:#A855F7">${h.valid_in}</strong></span>
            <span>coords_in: <strong style="color:#60A5FA">(${h.x_in},${h.y_in})</strong></span>
            <span>rgb_in: <strong style="color:#EC4899">${hexIn}</strong></span>
            <span>valid_out: <strong style="color:#22C55E">${h.valid_out}</strong></span>
            <span>coords_out: <strong style="color:#38BDF8">(${h.x_out},${h.y_out})</strong></span>
            <span>rgb_out: <strong style="color:#10B981">${hexOut}</strong></span>
          `;
        }
        drawWaveforms();
      }
    });

    canvas.addEventListener('mouseleave', () => {
      waveHoverIndex = null;
      if (readout) {
        readout.innerHTML = `<span style="color:#64748B;">Move cursor over waveform to inspect cycle-accurate signal states</span>`;
      }
      drawWaveforms();
    });

    // Zoom & View Controls
    const btnZoomIn = document.getElementById('waveZoomIn');
    const btnZoomOut = document.getElementById('waveZoomOut');
    const btnFit = document.getElementById('waveFit');
    const btnReset = document.getElementById('waveReset');
    const badgeZoom = document.getElementById('waveZoomLevel');

    function updateZoomBadge() {
      if (badgeZoom) badgeZoom.textContent = `Zoom: ${Math.round(waveZoom * 100)}%`;
    }

    if (btnZoomIn) {
      btnZoomIn.addEventListener('click', () => {
        waveZoom = Math.min(2.5, +(waveZoom + 0.25).toFixed(2));
        updateZoomBadge();
        drawWaveforms();
      });
    }
    if (btnZoomOut) {
      btnZoomOut.addEventListener('click', () => {
        waveZoom = Math.max(0.6, +(waveZoom - 0.25).toFixed(2));
        updateZoomBadge();
        drawWaveforms();
      });
    }
    if (btnFit) {
      btnFit.addEventListener('click', () => {
        waveZoom = 1.0;
        updateZoomBadge();
        drawWaveforms();
      });
    }
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        waveZoom = 1.0;
        updateZoomBadge();
        drawWaveforms();
      });
    }
  }

  // --- Event Handlers Setup ---
  function setupEventListeners() {
    const sR = document.getElementById('sliderRed');
    const sG = document.getElementById('sliderGreen');
    const sB = document.getElementById('sliderBlue');
    const inX = document.getElementById('inputCoordX');
    const inY = document.getElementById('inputCoordY');
    const chkValid = document.getElementById('chkValidIn');
    const chkRst = document.getElementById('chkRst');

    if (sR) sR.addEventListener('input', (e) => {
      state.inputs.red_in = parseInt(e.target.value, 10);
      updateUI();
    });
    if (sG) sG.addEventListener('input', (e) => {
      state.inputs.green_in = parseInt(e.target.value, 10);
      updateUI();
    });
    if (sB) sB.addEventListener('input', (e) => {
      state.inputs.blue_in = parseInt(e.target.value, 10);
      updateUI();
    });
    if (inX) inX.addEventListener('input', (e) => {
      state.inputs.pixel_x_in = Math.min(1023, Math.max(0, parseInt(e.target.value, 10) || 0));
      updateUI();
    });
    if (inY) inY.addEventListener('input', (e) => {
      state.inputs.pixel_y_in = Math.min(1023, Math.max(0, parseInt(e.target.value, 10) || 0));
      updateUI();
    });
    if (chkValid) chkValid.addEventListener('change', (e) => {
      state.inputs.pixel_valid_in = e.target.checked ? 1 : 0;
      updateUI();
    });
    if (chkRst) chkRst.addEventListener('change', (e) => {
      state.inputs.rst = e.target.checked ? 1 : 0;
      updateUI();
    });

    // Preset Buttons
    document.querySelectorAll('[data-preset-r]').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = parseInt(btn.getAttribute('data-preset-r'), 10);
        const g = parseInt(btn.getAttribute('data-preset-g'), 10);
        const b = parseInt(btn.getAttribute('data-preset-b'), 10);
        state.inputs.red_in = r;
        state.inputs.green_in = g;
        state.inputs.blue_in = b;
        if (sR) sR.value = r;
        if (sG) sG.value = g;
        if (sB) sB.value = b;
        updateUI();
      });
    });

    // Clock Simulation Buttons
    const btnStep = document.getElementById('btnStepClock');
    if (btnStep) btnStep.addEventListener('click', stepClockCycle);

    const btnQuickStep = document.getElementById('btnQuickStep');
    if (btnQuickStep) btnQuickStep.addEventListener('click', stepClockCycle);

    function toggleAutoClock() {
      state.running = !state.running;
      const text = state.running ? '⏸ Pause Simulation' : '▶ Auto-Clock';
      const b1 = document.getElementById('btnRunAuto');
      const b2 = document.getElementById('btnQuickAuto');
      if (b1) b1.innerHTML = text;
      if (b2) b2.innerHTML = text;
      if (state.running) {
        state.timer = setInterval(stepClockCycle, 600);
      } else if (state.timer) {
        clearInterval(state.timer);
        state.timer = null;
      }
    }

    const btnRunAuto = document.getElementById('btnRunAuto');
    if (btnRunAuto) btnRunAuto.addEventListener('click', toggleAutoClock);

    const btnQuickAuto = document.getElementById('btnQuickAuto');
    if (btnQuickAuto) btnQuickAuto.addEventListener('click', toggleAutoClock);

    const btnResetSim = document.getElementById('btnResetSim');
    if (btnResetSim) btnResetSim.addEventListener('click', resetExperiment);

    // Copy & Download RTL buttons
    const btnCopy = document.getElementById('btnCopyRtl');
    if (btnCopy) {
      btnCopy.addEventListener('click', () => {
        navigator.clipboard.writeText(RTL_SOURCE).then(() => {
          const orig = btnCopy.innerHTML;
          btnCopy.innerHTML = '✓ Copied!';
          setTimeout(() => { btnCopy.innerHTML = orig; }, 2000);
        });
      });
    }

    const btnDownloadRtl = document.getElementById('btnDownloadRtl');
    if (btnDownloadRtl) {
      btnDownloadRtl.addEventListener('click', () => {
        const blob = new Blob([RTL_SOURCE], { type: 'text/x-verilog;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'pixel_generator.v';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
      });
    }

    const btnDownloadTb = document.getElementById('btnDownloadTb');
    if (btnDownloadTb) {
      btnDownloadTb.addEventListener('click', () => {
        const blob = new Blob([TB_SOURCE], { type: 'text/x-verilog;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'pixel_generator_tb.v';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
      });
    }

    // Remote Icarus Verilog Execution
    const btnRunIcarus = document.getElementById('btnRunIcarus');
    const consoleBox = document.getElementById('simConsoleOutput');
    if (btnRunIcarus && consoleBox) {
      btnRunIcarus.addEventListener('click', async () => {
        btnRunIcarus.disabled = true;
        btnRunIcarus.innerHTML = '⏳ Compiling with Icarus Verilog...';
        consoleBox.textContent = '==> Connecting to remote Icarus Verilog compiler...\n==> Submitting pixel_generator.v & pixel_generator_tb.v...';

        try {
          const combined = RTL_SOURCE + '\n\n' + TB_SOURCE;
          const resp = await fetch('https://ecrionix-ecrionix-verilog.hf.space/run', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: combined, top: 'pixel_generator_tb' })
          });
          const data = await resp.json();
          let output = '';
          if (data.stdout) output += data.stdout;
          if (data.stderr) output += '\n[STDERR]:\n' + data.stderr;
          consoleBox.textContent = output || 'Simulation finished with no console output.';
        } catch (err) {
          consoleBox.textContent = `[Simulation Service Notice]:\nOffline or network blocked: ${err.message}\n\nYou can run this exact testbench locally via:\n$ iverilog -g2012 -o pixel_sim.vvp pixel_generator_tb.v pixel_generator.v\n$ vvp pixel_sim.vvp`;
        } finally {
          btnRunIcarus.disabled = false;
          btnRunIcarus.innerHTML = '🚀 Run Genuine Icarus Verilog Engine';
        }
      });
    }

    setupWaveformInteraction();
  }

  // Initialization
  window.addEventListener('DOMContentLoaded', () => {
    const codeEl = document.getElementById('verilogCodeDisplay');
    if (codeEl) codeEl.textContent = RTL_SOURCE;

    setupEventListeners();
    resetExperiment();

    window.addEventListener('resize', drawWaveforms);
    window.addEventListener('ecx-theme-change', drawWaveforms);
  });

})();
