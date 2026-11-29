# ECRIONIX 17 LEARNING TRACKS CURRICULUM BLUEPRINT
**Document ID:** `ECRIONIX-TRACKS-BLUEPRINT-2026-11`  
**Target:** Educational Hierarchy for Pillar 1 (LEARN) on https://ecrionix.org  
**Status:** Comprehensive Curriculum Blueprint  
**Date:** November 2026  

---

## 1. Educational Architecture Standards

Every discipline under **Pillar 1: LEARN** follows a standard hierarchical taxonomy modeled after EcrioniX's gold-standard Static Timing Analysis (`/sta/`) course:

```
Discipline Landing Page (/discipline/)
└── Module N: Module Title
    └── Lesson N.M: Lesson Title
        ├── 1. Technical Concept & Hardware Derivation
        ├── 2. Synthesizable Verilog / SystemVerilog Code Example
        ├── 3. Hardware Waveform / Circuit Schematic Diagram
        ├── 4. Common Design Pitfalls & Synthesis Latch Warnings
        ├── 5. Interactive Practice (Linked Problem / Simulator)
        └── 6. Previous & Next Lesson Navigation
```

---

## 2. Blueprint for the 17 Master Disciplines

### 1. Digital Electronics Fundamentals (`/digital-electronics/`)
- **Target Audience:** Absolute beginners, 1st/2nd year engineering students.
- **Modules:**
  - *Module 1:* Number Systems, Binary Codes, Two's Complement & Signed Representation.
  - *Module 2:* Boolean Algebra, De Morgan's Theorems, Canonical POS/SOP, and K-Maps.
  - *Module 3:* Combinational Logic (Adders, Subtractors, Lookahead Generators, Multipliers).
  - *Module 4:* Encoders, Priority Encoders, Decoders, Multiplexers, and Demultiplexers.
  - *Module 5:* Latches and Flip-Flops (SR, D, JK, T, Master-Slave, Metastability physics).
  - *Module 6:* Synchronous and Asynchronous Sequential Counters (Ring, Johnson, BCD).
  - *Module 7:* Finite State Machines (Moore vs Mealy state models, glitch hazards).
- **Integrated Labs:** Logic Gates Playground, Adder/Subtractor Visualizer.
- **Related Problems:** `wire-passthrough`, `half-adder`, `mux-2to1`, `d-flip-flop`.

---

### 2. Verilog HDL (`/verilog/`)
- **Target Audience:** RTL engineers, digital hardware designers.
- **Modules:**
  - *Module 1:* Hardware Description vs Software Programming (Concurrent Execution).
  - *Module 2:* Lexical Tokens, Data Types (`wire`, `reg`, vectors, signed numbers).
  - *Module 3:* Continuous Assignments, Operators (Bitwise, Logical, Reduction, Concatenation).
  - *Module 4:* Procedural Blocks (`always @(*)`, `always @(posedge clk)`).
  - *Module 5:* Blocking (`=`) vs Non-Blocking (`<=`) Assignments & Delta Cycles.
  - *Module 6:* Conditional Statements (`if-else`, `case`, `casex`, `casez`, Latch avoidance).
  - *Module 7:* Hierarchy, Module Instantiation, Port Mapping (Positional vs Named).
  - *Module 8:* Parameterization (`parameter`, `localparam`, `generate` loops).
  - *Module 9:* Testbench Writing (`$display`, `$monitor`, clock generation, `$finish`).
  - *Module 10:* Synthesizable Subset & Coding Guidelines for Clean ASIC Netlists.
- **Integrated Labs:** Problem Judge Sandbox.
- **Related Problems:** 245 problems mapped sequentially from Module 1 to 10.

---

### 3. SystemVerilog for Design & Verification (`/systemverilog/`)
- **Modules:**
  - *Module 1:* SV Design Enhancements (`logic`, `always_comb`, `always_ff`, `always_latch`).
  - *Module 2:* User-Defined Types (`typedef`, `enum`, `struct`, packed vs unpacked arrays).
  - *Module 3:* Interfaces, Modports, and Clocking Blocks.
  - *Module 4:* Object-Oriented Programming (Classes, Polymorphism, Virtual Methods).
  - *Module 5:* Constrained Random Verification (`rand`, `randc`, `constraint`, `solve...before`).
  - *Module 6:* Functional Coverage (`covergroup`, `coverpoint`, `cross`, bin analysis).
  - *Module 7:* SystemVerilog Assertions (Immediate vs Concurrent SVA, `|->`, `|=>`).
- **Integrated Labs:** SystemVerilog Syntax Sandbox.
- **Related Projects:** AXI-Stream Protocol Checker, Dual-Port RAM Verification Suite.

---

### 4. RTL Design & Datapath Micro-Architecture (`/rtl-design/`)
- **Modules:**
  - *Module 1:* Synchronous Design Principles & Clock Discipline.
  - *Module 2:* Robust FSM Design (One-hot, Binary, Gray encoding, Safe FSM recovery).
  - *Module 3:* Datapath Pipelining (Throughput, Latency, Balancing Pipeline Stages).
  - *Module 4:* Pipeline Hazards, Stalls, Bubbles, and Forwarding Units.
  - *Module 5:* Flow Control: Credit-Based, Ready/Valid Handshake, and Skid Buffers.
  - *Module 6:* Memory Interfaces (Synchronous RAM, Register Files, Multi-Banking).
  - *Module 7:* Low-Power RTL Design (Clock Gating Cell insertion, Power UPF intent).
- **Integrated Labs:** Pipelined ALU Lab, Protocol FSM Simulator, Skid Buffer Playground.
- **Related Projects:** 5-Stage RISC-V RV32I Core, AXI4-to-APB Bridge.

---

### 5. Static Timing Analysis (STA) (`/sta/`)
- **Reference Model:** 10 Modules, 24 Lessons (Active Production Course).
- **Curriculum:**
  - *Module 1:* Foundations of Timing Analysis.
  - *Module 2:* Standard Cell Libraries & Delay Modeling.
  - *Module 3:* Clocks, Uncertainty, and Skew.
  - *Module 4:* Setup and Hold Timing Analysis.
  - *Module 5:* Timing Paths & Exceptions.
  - *Module 6:* Asynchronous & Recovery/Removal Checks.
  - *Module 7:* Signal Integrity & Crosstalk Analysis.
  - *Module 8:* On-Chip Variations (AOCV & POCV/LVF).
  - *Module 9:* SDC Timing Constraints Authoring.
  - *Module 10:* Timing Closure & Signoff Reports.
- **Integrated Labs:** STA Calculator, Slack Graph Visualizer.

---

### 6. Clock Domain Crossing (CDC) (`/clock-domain-crossing/`)
- **Modules:**
  - *Module 1:* Metastability Physics & Mean Time Between Failures (MTBF).
  - *Module 2:* Single-Bit Synchronization (2-FF, 3-Edge Rule, Toggle Pulse Synchronizers).
  - *Module 3:* Multi-Bit CDC Dangers & Signal Consolidation.
  - *Module 4:* Level-Based & Pulse Handshake Synchronizers (4-Phase vs 2-Phase).
  - *Module 5:* Asynchronous Dual-Clock FIFO Design (Gray Code Pointers, 2-Register Depth).
  - *Module 6:* Reconvergence Analysis, Quasi-Static Signals, and Formal CDC Rules.
- **Integrated Labs:** FIFO Visualizer Online, CDC Handshake Simulator.

---

### 7. Physical Design & Backend Flow (`/physical-design/`)
- **Modules:**
  - *Module 1:* Floorplanning (Core/Die Area, Aspect Ratio, Pin Placement, Power Grid).
  - *Module 2:* Standard Cell Placement & Timing-Driven Congestion Optimization.
  - *Module 3:* Clock Tree Synthesis (CTS Topologies, Skew Balancing, Mesh vs Tree).
  - *Module 4:* Routing (Global & Detail Routing, DRC Fixing, Antenna Diodes).
  - *Module 5:* Physical Verification (DRC, LVS, ERC, Metal Fill Dummy Insertion).
  - *Module 6:* Power Integrity (Dynamic IR Drop, Static Drop, Electromigration).
- **Integrated Labs:** Interactive Floorplanner, 3D Semiconductor Chip Explorer.

---

### 8. Design for Testability (DFT) (`/dft/`)
- **Modules:**
  - *Module 1:* Silicon Defects, Fault Modeling (Stuck-At, Transition, At-Speed).
  - *Module 2:* Scan Chain Architecture (Muxed-D Flip-Flop, Stitching, Scan Insertion).
  - *Module 3:* Automatic Test Pattern Generation (ATPG) & Compression (EDT).
  - *Module 4:* Memory Built-In Self-Test (MBIST, March C-, March SS Algorithms).
  - *Module 5:* Boundary Scan & IEEE 1149.1 JTAG Test Access Port (TAP) Controller.
- **Related Projects:** Verilog JTAG TAP Controller FSM.

---

### 9. Functional Verification & UVM (`/verification/`)
- **Modules:**
  - *Module 1:* Modern Verification Strategy & Verification Plan (vPlan).
  - *Module 2:* Testbench Architecture (Stimulus, Drivers, Monitors, Scoreboards).
  - *Module 3:* UVM Base Class Hierarchy (`uvm_object`, `uvm_component`).
  - *Module 4:* UVM Phasing Execution Order (Top-down vs Bottom-up).
  - *Module 5:* Transaction Level Modeling (TLM 1.0 & 2.0 Ports, Exports, FIFOs).
  - *Module 6:* UVM Factory Pattern, Overrides, and Configuration Database (`uvm_config_db`).
  - *Module 7:* Sequences, Sequence Items, and Virtual Sequencers.
- **Integrated Labs:** UVM Architecture Visualizer.

---

### 10. Computer Architecture (`/arm-architecture/` & `/how-riscv-works/`)
- **Modules:**
  - *Module 1:* Instruction Set Architecture (ISA) Principles: RISC vs CISC.
  - *Module 2:* The Classic 5-Stage MIPS/RISC-V Pipeline (IF, ID, EX, MEM, WB).
  - *Module 3:* Pipeline Hazard Mitigation: Forwarding, Stalls, Branch Delay Slots.
  - *Module 4:* Memory Hierarchy (Direct-Mapped, Set-Associative Caches, Write Policies).
  - *Module 5:* Dynamic Scheduling (Scoreboard, Tomasulo Algorithm, Reorder Buffer).
  - *Module 6:* Branch Prediction (2-Bit Saturating Counters, Gshare, TAGE).
  - *Module 7:* Cache Coherence & Interconnects (MESI, MOESI Protocols).
- **Integrated Labs:** MiniGPU Simulator, ARM Cortex-M3 Emulator, 8051 Simulator.

---

### 11. Semiconductor Fundamentals & Fabrication (`/semiconductors/`)
- **Modules:**
  - *Module 1:* Silicon Crystal Lattice, Doping (N-type, P-type), Carrier Mobility.
  - *Module 2:* PN Junction Diodes, Depletion Regions, and Energy Band Diagrams.
  - *Module 3:* MOSFET Physics: Accumulation, Depletion, Strong Inversion, $V_{th}$.
  - *Module 4:* Short-Channel Effects (DIBL, Channel Length Modulation, Subthreshold Swing).
  - *Module 5:* Evolution of the Transistor: Planar to 3D FinFET and GAA-FET Nanosheets.
  - *Module 6:* Modern Silicon Fabrication: TSMC Lithography, EUV, Etching, Metal Deposition.
- **Integrated Labs:** 3D MOSFET Explorer, 3D Semiconductor Chip Explorer.

---

### 12. ASIC Design Flow (`/vlsi-design-flow/`)
- Specification -> RTL Coding -> Linting/CDC -> Synthesis -> LEC -> Floorplan -> Placement -> CTS -> Route -> Extraction -> STA -> DRC/LVS -> Tapeout (GDSII).

---

### 13. Embedded Systems & Firmware (`/protocols/`)
- Memory-Mapped I/O, UART, SPI, I2C, Interrupt Latency, FreeRTOS Scheduling, DMA Controllers.

---

### 14. FPGA Design & Reconfigurable Logic (`/fpga-from-scratch/`)
- FPGA Architecture (LUTs, CLBs, BRAM, DSP slices), Synthesis, Placement, Bitstream Generation.

---

### 15. Chiplets & UCIe Interconnects (`/chiplets-ucie/`)
- Die-to-Die Adapters, Microbump Physical Layer, 2.5D Silicon Interposers, EMIB, CoWoS.

---

### 16. Compute Express Link (CXL) (`/cxl/`)
- CXL.io, CXL.cache, CXL.mem protocols, Disaggregated Memory Pooling, PCIe Gen 5/6 PHY.

---

### 17. AI Chip Architecture & Systolic Arrays (`/ai-chip-design/`)
- Matrix Multiplication Engines, TPU Systolic Arrays, INT8/FP8 Quantization, Roofline Analysis.
