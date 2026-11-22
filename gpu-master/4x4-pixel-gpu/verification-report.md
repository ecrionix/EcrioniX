# EcrioniX GPU Master – Experiment 03 Verification Report
## 4×4 Pixel GPU Grid (16 Pixels) — Sequential Rasterizer & Coordinate Bit Slicing

**Platform:** EcrioniX Open Hardware Education  
**Route:** `/gpu-master/4x4-pixel-gpu/`  
**Hub:** `/gpu-master/`  
**Status:** ✅ Fully Verified & Live  
**Date:** November 22, 2026  
**Language:** Synthesizable IEEE 1364-2001 Verilog RTL  

---

### 1. Executive Summary

Experiment 03 transitions the GPU Master curriculum from rudimentary pixel demonstration to a 16-pixel 2D graphics rasterizer matrix. It demonstrates the **power-of-2 coordinate bit-slicing principle**: because $W = 4 = 2^2$, extracting column ($X$) and row ($Y$) coordinates from a linear 4-bit raster counter requires **zero arithmetic logic gates** ($X = \text{index}[1:0]$ and $Y = \text{index}[3:2]$). 

All RTL hardware logic, automated self-checking testbenches, interactive browser simulations, dynamic high-DPI waveforms, student challenge evaluators, and PNG export engines have been verified with 100% test pass rates and zero console errors.

---

### 2. Hardware Architecture & Specifications

| Parameter | Specification | Details |
|---|---|---|
| **Resolution** | $4 \times 4$ pixels | 16 discrete addressable Truecolor pixels |
| **Color Depth** | 24-bit Truecolor | 8-bit Red, 8-bit Green, 8-bit Blue (`RGB888`) |
| **Coordinate Space** | 2-bit $X$, 2-bit $Y$ | $X \in [0..3]$, $Y \in [0..3]$, origin $(0,0)$ at Top-Left |
| **Addressing Formula** | $\text{Index} = (Y \ll 2) \mid X$ | Zero-gate wiring: $X = \text{cnt}[1:0]$, $Y = \text{cnt}[3:2]$ |
| **Raster Order** | Progressive Scanline | Row 0 ($P_0\dots P_3$) $\to$ Row 1 ($P_4\dots P_7$) $\to$ Row 2 ($P_8\dots P_{11}$) $\to$ Row 3 ($P_{12}\dots P_{15}$) |
| **FSM States** | 3 States (2 bits) | `STATE_IDLE` (`2'b00`), `STATE_GEN` (`2'b01`), `STATE_DONE` (`2'b10`) |
| **Clock Budget** | 16 cycles / frame | 1 pixel per clock cycle + 1 handshake done cycle |
| **Throughput @ 10 MHz** | 625,000 frames/sec | $10\text{ MHz} / 16\text{ cycles} = 625\text{ kfps}$ (ignoring blanking) |
| **Storage Register Bus** | 384 bits | 16 pixels $\times$ 24 bits Truecolor parallel input bus |
| **Multiplexer** | 16-to-1 Truecolor MUX | Three 16:1 MUX slices ($16 \times 8$-bit for R, G, B) |

---

### 3. Verification & Testbench Results

The self-checking Verilog testbench (`tb/pixel_generator_4x4_tb.v`) was compiled and executed via remote Icarus Verilog:

```
==========================================================
   STARTING TESTBENCH: 4x4 PIXEL GPU SEQUENTIAL RASTERIZER
==========================================================
[PASS] TEST 1: Synchronous reset initializes all control lines to 0.
[PASS] TEST 2: Unique 16-Pixel Palette - Pixel 0 (X=0, Y=0) RGB=(10,0,0)
[PASS] TEST 2: Unique 16-Pixel Palette - Pixel 1 (X=1, Y=0) RGB=(20,1,0)
...
[PASS] TEST 2: Unique 16-Pixel Palette - Pixel 15 (X=3, Y=3) RGB=(160,15,0)
[PASS] TEST 2: Unique 16-Pixel Palette - Frame Done asserted (done=1, busy=0, valid=0)
[PASS] TEST 2: Unique 16-Pixel Palette - Return to IDLE cleanly
[PASS] TEST 3: Checkerboard Pattern - Pixel 0 through 15 alternating B/W verified
[PASS] TEST 4: Reset override during active rasterization cleanly aborts to IDLE.
[PASS] TEST 5: Restart After Abort - Frame generation verified cleanly.
==========================================================
   TEST SUMMARY: 56 PASSED, 0 FAILED
==========================================================
ALL 4x4 PIXEL GPU TESTS PASSED CLEANLY!
```

---

### 4. Interactive Frontend Implementation

1. **4×4 Grid Canvas (`#canvasGrid4x4`):**
   - 16 interactive cells (`#cellP0` to `#cellP15`) with coordinate badges, pixel IDs, and hex labels.
   - Real-time cell selection, hover effects, and active raster scanline outline animation (`.active-raster`).
2. **Truecolor Inspector & Bit Visualizer:**
   - Real-time 24-bit binary bus split (`Red [7:0] _ Green [7:0] _ Blue [7:0]`).
   - Dynamic formula readout: $\text{Index} = (Y \times 4) + X$.
   - Three 8-bit sliders (`0..255`) and 8 quick-palette swatches.
3. **6 Pattern Presets:**
   - 16 Colors (Default Rainbow Palette)
   - Checkerboard ($(X+Y)\%2 == 0$)
   - Primary Diagonal ($X == Y$)
   - Border Frame (12 outer cells vs 4 inner cells)
   - Cross / Plus ($X \in \{1,2\} \lor Y \in \{1,2\}$)
   - Four $2\times 2$ Quadrants
4. **Hardware Architecture SVG Block Diagram:**
   - Interactive SVG displaying 16× RGB registers, 16:1 MUX, 4-bit Counter / Slicer, Output Registers, and 4×4 Frame Matrix.
   - Clickable interactive blocks updating descriptive educational tooltips.
5. **High-DPI Waveform Engine (`#waveCanvas`):**
   - 10 digital and bus signal channels (`clk`, `rst`, `start`, `busy`, `pixel_valid`, `pixel_x`, `pixel_y`, `pixel_index`, `RGB`, `done`).
   - DPR hardware scaling with `ctx.scale(dpr, dpr)` ensuring zero blurriness on Retina and 4K screens.
   - 150px left gutter with bold monospace signal names.
   - Hover crosshair with nanosecond timestamp and live signal probe tooltip.
   - Zoom controls: Zoom In, Zoom Out, Fit, Reset.
6. **Nearest-Neighbor $256\times256$ PNG Export:**
   - Enlarges 16 pixels into crisp $64\times 64$ blocks using `ctx.imageSmoothingEnabled = false`.
   - Generates and downloads `ecrionix_4x4_gpu_frame_<timestamp>.png` via standard blob URLs.
7. **6 Student Challenges Evaluator:**
   - Challenge 1: 4×4 Checkerboard Pattern (Auto-evaluated)
   - Challenge 2: Framed Outer Border (Auto-evaluated)
   - Challenge 3: Primary Diagonal Trace (Auto-evaluated)
   - Challenge 4: Four $2\times 2$ Quadrants (Auto-evaluated)
   - Challenge 5: Quiz — Zero-Gate Coordinate Bit Slicing
   - Challenge 6: Quiz — Throughput & Frame Rate @ 10 MHz
8. **Cloud Icarus Verilog Runner:**
   - Built-in runner submitting synthesizable RTL and testbench to remote HDL compiler with real-time log streaming.

---

### 5. Automated Playwright Regression Audit

The automated test script `scratch/test_exp03_qa.py` verified the entire GPU Master series:
- **Experiment 01 (1-Pixel GPU):** HTTP 200, Light Mode default verified.
- **Experiment 02 (2×2 Pixel GPU):** HTTP 200, Light Mode default, forward link to Exp 03 verified.
- **GPU Master Hub (`/gpu-master/`):** HTTP 200, Exp 03 Active Live launch button verified.
- **Experiment 03 (`/gpu-master/4x4-pixel-gpu/`):**
  - Light mode default enforced.
  - Mandatory Advertising (AdSense `ca-pub-6672302762343789`, EthicalAds `ethicalads.min.js`, `#ea-content`, `#page-content-ad`).
  - Google Analytics GA4 (`G-XXZS8C1FLY`).
  - 16 cells inspected and clicked.
  - 6 pattern presets loaded.
  - All 6 challenges solved and feedback badges updated to Solved.
  - 16-cycle clock stepping through FSM passed.
  - Waveform DPR dimensions and zoom verified.
  - $256\times 256$ PNG export downloaded and verified ($2,403$ bytes).
  - Theme toggled between Light and Dark mode.
  - **Console Errors:** `0 errors` recorded across all tests.

---

### 6. Deliverable Files

- RTL: `gpu-master/4x4-pixel-gpu/rtl/pixel_generator_4x4.v`
- Testbench: `gpu-master/4x4-pixel-gpu/tb/pixel_generator_4x4_tb.v`
- Stylesheet: `gpu-master/4x4-pixel-gpu/gpu_4x4.css`
- Frontend Engine: `gpu-master/4x4-pixel-gpu/gpu_4x4.js`
- Interactive Page: `gpu-master/4x4-pixel-gpu/index.html`
- Hub Updates: `gpu-master/index.html`
- Navigation Updates: `gpu-master/2x2-pixel-gpu/index.html`
- Verification Report: `gpu-master/4x4-pixel-gpu/verification-report.md`
