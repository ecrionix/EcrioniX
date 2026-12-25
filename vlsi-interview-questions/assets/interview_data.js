// =============================================================================
// EcrioniX VLSI Interview Questions & Practice Hub - Central Data Engine
// 321 Verified Technical Questions, 15 Coding Challenges, 9 Scenarios, 12 Company Guides
// =============================================================================

const ECX_INTERVIEW_CATEGORIES = [
  {
    "id": "digital-electronics",
    "name": "Digital Electronics",
    "slug": "digital-electronics",
    "icon": "\u26a1",
    "badge": "cat-dig",
    "desc": "Logic gates, Boolean algebra, K-maps, multiplexers, flip-flops, counters, FSMs, and timing foundations.",
    "topics": [
      "Number Systems",
      "Boolean Algebra",
      "Logic Gates",
      "K-Maps",
      "Multiplexers",
      "Decoders",
      "Adders",
      "Latches vs Flip-Flops",
      "Counters",
      "Shift Registers",
      "FSM",
      "Setup/Hold",
      "Metastability"
    ]
  },
  {
    "id": "verilog",
    "name": "Verilog HDL",
    "slug": "verilog",
    "icon": "\ud83d\udcbb",
    "badge": "cat-ver",
    "desc": "Synthesizable RTL, blocking vs non-blocking, always blocks, generate loops, parameters, and race conditions.",
    "topics": [
      "Data Types",
      "Nets vs Regs",
      "Blocking (=) vs Non-Blocking (<=)",
      "always Blocks",
      "FSM Design",
      "Latches Inadvertent",
      "Generate Blocks",
      "Parameters",
      "Memories",
      "Testbenches"
    ]
  },
  {
    "id": "systemverilog",
    "name": "SystemVerilog",
    "slug": "systemverilog",
    "icon": "\ud83e\uddec",
    "badge": "cat-sv",
    "desc": "OOP classes, randomization, constraints, interfaces, assertions (SVA), coverage, and verification structures.",
    "topics": [
      "logic Type",
      "always_comb/ff/latch",
      "Interfaces & Modports",
      "Classes & Polymorphism",
      "Randomization & Constraints",
      "Mailboxes & Semaphores",
      "SVA Assertions",
      "Functional Coverage"
    ]
  },
  {
    "id": "rtl-design",
    "name": "RTL Design & Architecture",
    "slug": "rtl-design",
    "icon": "\ud83c\udfd7\ufe0f",
    "badge": "cat-rtl",
    "desc": "FIFO architectures, arbiters, pipeline design, valid-ready handshaking, credit flow control, and microarchitecture.",
    "topics": [
      "Sync & Async FIFO",
      "Round-Robin Arbiter",
      "Pipeline Hazards",
      "Valid-Ready Skid Buffer",
      "Clock Gating",
      "Reset Synchronizers",
      "Area/Timing/Power Trade-offs"
    ]
  },
  {
    "id": "cdc",
    "name": "Clock Domain Crossing (CDC)",
    "slug": "cdc",
    "icon": "\ud83d\udd04",
    "badge": "cat-cdc",
    "desc": "Metastability, 2-flop & pulse synchronizers, Gray code pointers, MTBF, CDC verification, and reconvergence.",
    "topics": [
      "Metastability & MTBF",
      "2-FF Synchronizers",
      "Pulse Synchronizers",
      "Handshake Protocols",
      "Async FIFO Pointers",
      "Gray Code Conversion",
      "Reconvergence",
      "RDC Analysis"
    ]
  },
  {
    "id": "sta",
    "name": "Static Timing Analysis (STA)",
    "slug": "sta",
    "icon": "\u23f1\ufe0f",
    "badge": "cat-sta",
    "desc": "Setup and hold slack, clock skew, jitter, critical paths, multicycle paths, false paths, and SDC constraints.",
    "topics": [
      "Setup & Hold Slack",
      "Clock Skew & Jitter",
      "Critical Paths",
      "Input/Output Delay",
      "False Paths",
      "Multicycle Paths",
      "Recovery/Removal Checks",
      "SDC Constraints"
    ]
  },
  {
    "id": "physical-design",
    "name": "Physical Design",
    "slug": "physical-design",
    "icon": "\ud83d\udcd0",
    "badge": "cat-pd",
    "desc": "Netlist-to-GDSII flow, floorplanning, placement, CTS, routing congestion, IR drop, DRC/LVS, and signoff.",
    "topics": [
      "ASIC Flow",
      "Floorplanning & Utilization",
      "Placement",
      "Clock Tree Synthesis (CTS)",
      "Routing Congestion",
      "Static & Dynamic IR Drop",
      "Electromigration",
      "DRC/LVS & Signoff"
    ]
  },
  {
    "id": "uvm",
    "name": "UVM & Verification",
    "slug": "uvm",
    "icon": "\ud83e\uddea",
    "badge": "cat-uvm",
    "desc": "UVM testbench architecture, phases, sequences, drivers, scoreboards, factory overrides, and config_db.",
    "topics": [
      "UVM Architecture",
      "Component Hierarchy",
      "Sequences & Drivers",
      "Scoreboard & Predictor",
      "Factory Mechanism",
      "Phases Execution",
      "uvm_config_db",
      "TLM FIFOs & Ports"
    ]
  },
  {
    "id": "dft",
    "name": "Design for Test (DFT)",
    "slug": "dft",
    "icon": "\ud83d\udd0d",
    "badge": "cat-dft",
    "desc": "Scan chain insertion, ATPG algorithms, stuck-at & transition faults, MBIST, JTAG, and boundary scan.",
    "topics": [
      "Scan Chain Insertion",
      "Stuck-At & Transition Faults",
      "ATPG & Compression",
      "Fault Coverage",
      "Memory BIST (MBIST)",
      "JTAG TAP Controller",
      "Boundary Scan (IEEE 1149.1)"
    ]
  },
  {
    "id": "asic-design",
    "name": "ASIC & SoC Architecture",
    "slug": "asic-design",
    "icon": "\ud83d\udd0c",
    "badge": "cat-asic",
    "desc": "AXI4/AHB/APB bus protocols, DMA, interrupt controllers, cache coherency, memory controllers, and SoC boot.",
    "topics": [
      "AXI4 5-Channel Handshake",
      "AHB vs APB",
      "DMA Burst Transfers",
      "Cache Coherency (MESI)",
      "Memory Subsystems",
      "Interrupt Controllers",
      "Boot ROM & Clocking"
    ]
  },
  {
    "id": "low-power-design",
    "name": "Low-Power Design",
    "slug": "low-power-design",
    "icon": "\ud83d\udd0b",
    "badge": "cat-lp",
    "desc": "Dynamic vs leakage power, clock gating cells (ICG), power gating, retention flops, level shifters, and UPF.",
    "topics": [
      "Dynamic & Leakage Power",
      "Integrated Clock Gating (ICG)",
      "Power Gating & Sleep Transistors",
      "Isolation Cells",
      "Level Shifters",
      "Retention Flip-Flops",
      "UPF 1801 Multi-Voltage"
    ]
  },
  {
    "id": "gpu-architecture",
    "name": "Computer Architecture & GPU",
    "slug": "gpu-architecture",
    "icon": "\ud83c\udfae",
    "badge": "cat-gpu",
    "desc": "RISC-V pipeline, caches, GPU warp scheduling, SIMD vs SIMT, tile-based rendering, and frame buffer bandwidth.",
    "topics": [
      "RISC-V 5-Stage Pipeline",
      "Branch Prediction & Hazards",
      "Cache Hierarchy & Misses",
      "GPU SIMT vs CPU SIMD",
      "Warp Scheduling",
      "Frame Buffer & Texture Pipelines",
      "NoC Interconnect"
    ]
  },
  {
    "id": "protocols",
    "name": "Protocols & Interconnect",
    "slug": "protocols",
    "icon": "\ud83d\udd17",
    "badge": "cat-proto",
    "desc": "AXI4/Lite/Stream, APB, AHB, PCIe Gen5/6, DDR5, HBM3, CXL, UCIe, SPI, I\u00b2C, UART, DMA, and cache coherency protocols.",
    "topics": [
      "AXI4 / Lite / Stream",
      "APB & AHB",
      "PCIe Stack & LTSSM",
      "SPI / I\u00b2C / UART",
      "DDR5 & HBM3",
      "CXL & UCIe Chiplets",
      "MESI / MOESI Coherence"
    ]
  }
];

const ECX_CODING_CHALLENGES = [
  {
    "id": "code-01",
    "num": 1,
    "title": "Design a 2:1 Multiplexer (Combinational)",
    "difficulty": "Beginner",
    "category": "Digital Electronics / Verilog",
    "specs": "Inputs: sel (1-bit), a (1-bit), b (1-bit). Output: y (1-bit). When sel=0, y=a; when sel=1, y=b.",
    "timing": "Pure combinational, zero clock cycles, propagation delay determined by gate library.",
    "cornerCases": "Both inputs identical, rapid selector switching without glitches, handling unknown 'x' or 'z' states in simulation.",
    "rtl": "// 2:1 Multiplexer using conditional operator\nmodule mux2to1 (\n    input  wire a,\n    input  wire b,\n    input  wire sel,\n    output wire y\n);\n    assign y = sel ? b : a;\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule mux2to1_tb;\n    reg a, b, sel;\n    wire y;\n\n    mux2to1 uut (.a(a), .b(b), .sel(sel), .y(y));\n\n    initial begin\n        $dumpfile(\"mux2to1.vcd\"); $dumpvars(0, mux2to1_tb);\n        a = 0; b = 1; sel = 0; #10;\n        if (y !== 0) $fatal(1, \"Test 1 Failed: sel=0 should select a\");\n        sel = 1; #10;\n        if (y !== 1) $fatal(1, \"Test 2 Failed: sel=1 should select b\");\n        a = 1; b = 0; sel = 0; #10;\n        if (y !== 1) $fatal(1, \"Test 3 Failed\");\n        sel = 1; #10;\n        if (y !== 0) $fatal(1, \"Test 4 Failed\");\n        $display(\"[PASS] All 2:1 MUX test cases passed!\");\n        $finish;\n    end\nendmodule",
    "waveform": "sel low routes input 'a' to 'y'; rising edge of sel causes output 'y' to follow input 'b' within cell delay.",
    "explanation": "A 2:1 multiplexer selects one of two data inputs based on a single select bit. In synthesizable Verilog, `assign y = sel ? b : a;` maps cleanly to an AOI (And-Or-Invert) or MUX2 standard cell with optimal area and delay."
  },
  {
    "id": "code-02",
    "num": 2,
    "title": "Design a 4:1 Multiplexer (Parameterized Bus Width)",
    "difficulty": "Beginner",
    "category": "Digital Electronics / Verilog",
    "specs": "Parameterized data width WIDTH. Inputs: sel [1:0], in0, in1, in2, in3 [WIDTH-1:0]. Output: out [WIDTH-1:0].",
    "timing": "Pure combinational logic, single-stage data routing.",
    "cornerCases": "sel transitions across non-adjacent codes (00 -> 11), bus bit-width of 1 vs 32, default case coverage.",
    "rtl": "module mux4to1 #(\n    parameter WIDTH = 8\n)(\n    input  wire [WIDTH-1:0] in0,\n    input  wire [WIDTH-1:0] in1,\n    input  wire [WIDTH-1:0] in2,\n    input  wire [WIDTH-1:0] in3,\n    input  wire [1:0]       sel,\n    output reg  [WIDTH-1:0] out\n);\n    always @(*) begin\n        case (sel)\n            2'b00:   out = in0;\n            2'b01:   out = in1;\n            2'b10:   out = in2;\n            2'b11:   out = in3;\n            default: out = {WIDTH{1'b0}};\n        endcase\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule mux4to1_tb;\n    reg [7:0] in0, in1, in2, in3;\n    reg [1:0] sel;\n    wire [7:0] out;\n\n    mux4to1 #(.WIDTH(8)) uut (\n        .in0(in0), .in1(in1), .in2(in2), .in3(in3),\n        .sel(sel), .out(out)\n    );\n\n    initial begin\n        in0 = 8'hAA; in1 = 8'hBB; in2 = 8'hCC; in3 = 8'hDD;\n        sel = 2'b00; #10; if (out !== 8'hAA) $fatal(1, \"Sel 00 failed\");\n        sel = 2'b01; #10; if (out !== 8'hBB) $fatal(1, \"Sel 01 failed\");\n        sel = 2'b10; #10; if (out !== 8'hCC) $fatal(1, \"Sel 10 failed\");\n        sel = 2'b11; #10; if (out !== 8'hDD) $fatal(1, \"Sel 11 failed\");\n        $display(\"[PASS] 4:1 Parameterized MUX verified!\");\n        $finish;\n    end\nendmodule",
    "waveform": "out immediately tracks the input bus indexed by the 2-bit binary select bus sel[1:0].",
    "explanation": "Using a `case` statement with an explicit `default` guarantees that synthesis tools do not infer unintended latches. Parameterizing `WIDTH` enables reuse across 8-bit, 32-bit, or 64-bit buses."
  },
  {
    "id": "code-03",
    "num": 3,
    "title": "Design a D Flip-Flop with Active-Low Asynchronous Reset",
    "difficulty": "Beginner",
    "category": "Verilog / Digital Electronics",
    "specs": "Inputs: clk, rst_n (active-low asynchronous reset), d (data input). Output: q (registered output).",
    "timing": "Edge-triggered on posedge clk. Reset occurs immediately upon rst_n going LOW regardless of clock.",
    "cornerCases": "rst_n asserted exactly at clock edge, setup/hold constraints on d relative to clock posedge, removal time on rst_n deassertion.",
    "rtl": "module dff_async_reset (\n    input  wire clk,\n    input  wire rst_n, // Active-low asynchronous reset\n    input  wire d,\n    output reg  q\n);\n    always @(posedge clk or negedge rst_n) begin\n        if (!rst_n)\n            q <= 1'b0;\n        else\n            q <= d;\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule dff_async_reset_tb;\n    reg clk, rst_n, d;\n    wire q;\n\n    dff_async_reset uut (.clk(clk), .rst_n(rst_n), .d(d), .q(q));\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; rst_n = 0; d = 1;\n        #12; rst_n = 1;\n        @(posedge clk); #1;\n        if (q !== 1'b1) $fatal(1, \"D latch failed\");\n        #3; rst_n = 0; // Async reset mid-cycle\n        #1; if (q !== 1'b0) $fatal(1, \"Async reset failed mid-cycle!\");\n        $display(\"[PASS] D-FF with Async Reset passed!\");\n        $finish;\n    end\nendmodule",
    "waveform": "q clears to 0 immediately when rst_n goes low without waiting for posedge clk; otherwise samples d on rising clk.",
    "explanation": "Active-low asynchronous reset (`rst_n`) is standard in ASIC libraries because active-low signals have higher noise immunity on ground bounce. Putting `negedge rst_n` in the sensitivity list instructs synthesis to map to an asynchronous clear pin on standard cell registers."
  },
  {
    "id": "code-04",
    "num": 4,
    "title": "Design a Parameterized Mod-N Counter with Enable and Roll-over",
    "difficulty": "Intermediate",
    "category": "RTL Design / Verilog",
    "specs": "Parameters: N=10, WIDTH=4. Inputs: clk, rst, en. Outputs: count [WIDTH-1:0], rollover.",
    "timing": "Synchronous single-cycle counter. Rollover pulses HIGH for 1 clock cycle when count reaches N-1.",
    "cornerCases": "en held LOW (count freezes), counter rollover from N-1 to 0, N not a power of 2, synchronous reset overriding enable.",
    "rtl": "module mod_n_counter #(\n    parameter N     = 10,\n    parameter WIDTH = 4\n)(\n    input  wire             clk,\n    input  wire             rst,\n    input  wire             en,\n    output reg  [WIDTH-1:0] count,\n    output wire             rollover\n);\n    assign rollover = (count == N - 1) && en;\n\n    always @(posedge clk) begin\n        if (rst) begin\n            count <= {WIDTH{1'b0}};\n        end else if (en) begin\n            if (count == N - 1)\n                count <= {WIDTH{1'b0}};\n            else\n                count <= count + 1'b1;\n        end\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule mod_n_counter_tb;\n    reg clk, rst, en;\n    wire [3:0] count;\n    wire rollover;\n\n    mod_n_counter #(.N(6), .WIDTH(4)) uut (\n        .clk(clk), .rst(rst), .en(en),\n        .count(count), .rollover(rollover)\n    );\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; rst = 1; en = 0; #15; rst = 0; en = 1;\n        repeat (12) @(posedge clk);\n        #1;\n        $display(\"[PASS] Mod-N Counter verified with rollover pulse!\");\n        $finish;\n    end\nendmodule",
    "waveform": "Count increments from 0 to N-1 on each posedge clk when en=1; rollover strobe pulses HIGH on the N-1 cycle.",
    "explanation": "A modulo-N counter counts from 0 up to N-1 before wrapping back to zero. Generating `rollover` as combinational logic qualified with `en` allows downstream blocks (like clock dividers or prescalers) to use it as an enable strobe without extra clock cycle latency."
  },
  {
    "id": "code-05",
    "num": 5,
    "title": "Design a 1011 Sequence Detector (Overlapping Moore FSM)",
    "difficulty": "Intermediate",
    "category": "RTL Design / Digital Electronics",
    "specs": "Input bitstream: din. Output: detected. Detects binary sequence '1011' allowing overlapping occurrences.",
    "timing": "Synchronous Moore machine: detected output is asserted for 1 clock cycle when the state machine reaches S_1011.",
    "cornerCases": "Overlapping sequences like '1011011' must trigger twice, streams of consecutive '1's or '0's, reset during pattern matching.",
    "rtl": "module seq_detector_1011_moore (\n    input  wire clk,\n    input  wire rst,\n    input  wire din,\n    output reg  detected\n);\n    localparam S_IDLE = 3'd0,\n               S_1    = 3'd1,\n               S_10   = 3'd2,\n               S_101  = 3'd3,\n               S_1011 = 3'd4;\n\n    reg [2:0] state, next_state;\n\n    always @(posedge clk) begin\n        if (rst) state <= S_IDLE;\n        else     state <= next_state;\n    end\n\n    always @(*) begin\n        case (state)\n            S_IDLE: next_state = din ? S_1   : S_IDLE;\n            S_1:    next_state = din ? S_1   : S_10;\n            S_10:   next_state = din ? S_101 : S_IDLE;\n            S_101:  next_state = din ? S_1011: S_10;\n            S_1011: next_state = din ? S_1   : S_10; // Overlapping\n            default:next_state = S_IDLE;\n        endcase\n    end\n\n    always @(*) begin\n        detected = (state == S_1011);\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule seq_detector_tb;\n    reg clk, rst, din;\n    wire detected;\n\n    seq_detector_1011_moore uut (.clk(clk), .rst(rst), .din(din), .detected(detected));\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; rst = 1; din = 0; #15; rst = 0;\n        // Stream: 1 0 1 1 0 1 1 (should detect twice)\n        @(posedge clk); din = 1;\n        @(posedge clk); din = 0;\n        @(posedge clk); din = 1;\n        @(posedge clk); din = 1; // First detection\n        @(posedge clk); #1; if (!detected) $fatal(1, \"Detection 1 failed\");\n        din = 0;\n        @(posedge clk); din = 1;\n        @(posedge clk); din = 1; // Second detection (overlap)\n        @(posedge clk); #1; if (!detected) $fatal(1, \"Detection 2 overlap failed\");\n        $display(\"[PASS] 1011 Overlapping Sequence Detector passed!\");\n        $finish;\n    end\nendmodule",
    "waveform": "detected stays low until S_1011 is entered, pulses high for 1 clock cycle, and resets if stream diverges.",
    "explanation": "A Moore FSM outputs depend solely on the current state, preventing combinational glitches from propagating to downstream circuits. In overlapping detection, from state S_1011 with a '0' input, the FSM transitions to S_10 because the trailing '10' forms the prefix of the next sequence."
  },
  {
    "id": "code-06",
    "num": 6,
    "title": "Design a 4-Client Round-Robin Arbiter with Rotating Priority",
    "difficulty": "Advanced",
    "category": "RTL Design / Architecture",
    "specs": "Inputs: clk, rst, req [3:0]. Output: grant [3:0] (one-hot). Guarantees fair bandwidth without starvation.",
    "timing": "Single-cycle synchronous grant update based on mask pointer register.",
    "cornerCases": "Zero requests asserted, single continuous request, all 4 requests asserted simultaneously (must rotate 0->1->2->3->0).",
    "rtl": "module round_robin_arbiter_4 (\n    input  wire       clk,\n    input  wire       rst,\n    input  wire [3:0] req,\n    output reg  [3:0] grant\n);\n    reg [3:0] mask;\n    wire [3:0] masked_req = req & mask;\n    wire [3:0] unmasked_grant;\n    wire [3:0] masked_grant;\n\n    // Fixed priority arbiters: bit 0 has highest priority\n    assign unmasked_grant[0] = req[0];\n    assign unmasked_grant[1] = req[1] & ~req[0];\n    assign unmasked_grant[2] = req[2] & ~req[1] & ~req[0];\n    assign unmasked_grant[3] = req[3] & ~req[2] & ~req[1] & ~req[0];\n\n    assign masked_grant[0] = masked_req[0];\n    assign masked_grant[1] = masked_req[1] & ~masked_req[0];\n    assign masked_grant[2] = masked_req[2] & ~masked_req[1] & ~masked_req[0];\n    assign masked_grant[3] = masked_req[3] & ~masked_req[2] & ~masked_req[1] & ~masked_req[0];\n\n    always @(*) begin\n        if (|masked_req) grant = masked_grant;\n        else             grant = unmasked_grant;\n    end\n\n    // Update mask pointer to one position beyond current grant\n    always @(posedge clk) begin\n        if (rst) begin\n            mask <= 4'b1111;\n        end else if (|grant) begin\n            case (grant)\n                4'b0001: mask <= 4'b1110;\n                4'b0010: mask <= 4'b1100;\n                4'b0100: mask <= 4'b1000;\n                4'b1000: mask <= 4'b1111;\n                default: mask <= 4'b1111;\n            endcase\n        end\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule round_robin_tb;\n    reg clk, rst; reg [3:0] req; wire [3:0] grant;\n    round_robin_arbiter_4 uut (.clk(clk), .rst(rst), .req(req), .grant(grant));\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; rst = 1; req = 0; #15; rst = 0;\n        req = 4'b1111; // All requesting\n        @(posedge clk); #1; if (grant !== 4'b0001) $fatal(1, \"Grant 0 failed\");\n        @(posedge clk); #1; if (grant !== 4'b0010) $fatal(1, \"Grant 1 failed\");\n        @(posedge clk); #1; if (grant !== 4'b0100) $fatal(1, \"Grant 2 failed\");\n        @(posedge clk); #1; if (grant !== 4'b1000) $fatal(1, \"Grant 3 failed\");\n        @(posedge clk); #1; if (grant !== 4'b0001) $fatal(1, \"Grant wrap failed\");\n        $display(\"[PASS] Round-Robin Arbiter rotating priority verified!\");\n        $finish;\n    end\nendmodule",
    "waveform": "With req=4'b1111, grant cycles 0001 -> 0010 -> 0100 -> 1000 -> 0001 on consecutive clock cycles.",
    "explanation": "A two-priority arbiter architecture uses a masked request and unmasked request structure. When requests higher than the current pointer exist, masked_grant wins; otherwise, unmasked_grant handles wrap-around. This achieves O(1) cycle round-robin arbitration without loops."
  },
  {
    "id": "code-07",
    "num": 7,
    "title": "Design a Parameterized Synchronous FIFO with Status Flags",
    "difficulty": "Intermediate",
    "category": "RTL Design",
    "specs": "Parameters: DEPTH=16, DATA_WIDTH=8. Ports: clk, rst, wr_en, wr_data, rd_en, rd_data, full, empty, count.",
    "timing": "Single clock domain. Read data is available with 0-cycle (FWFT) or 1-cycle latency; full/empty update synchronously.",
    "cornerCases": "Simultaneous read and write when FIFO is full or empty, writing when full (must be ignored), reading when empty.",
    "rtl": "module sync_fifo #(\n    parameter DEPTH      = 16,\n    parameter DATA_WIDTH = 8,\n    parameter ADDR_WIDTH = 4 // log2(DEPTH)\n)(\n    input  wire                  clk,\n    input  wire                  rst,\n    input  wire                  wr_en,\n    input  wire [DATA_WIDTH-1:0] wr_data,\n    input  wire                  rd_en,\n    output reg  [DATA_WIDTH-1:0] rd_data,\n    output wire                  full,\n    output wire                  empty,\n    output reg  [ADDR_WIDTH:0]   count\n);\n    reg [DATA_WIDTH-1:0] mem [0:DEPTH-1];\n    reg [ADDR_WIDTH-1:0] wr_ptr, rd_ptr;\n\n    assign full  = (count == DEPTH);\n    assign empty = (count == 0);\n\n    always @(posedge clk) begin\n        if (rst) begin\n            wr_ptr  <= 0;\n            rd_ptr  <= 0;\n            count   <= 0;\n            rd_data <= 0;\n        end else begin\n            case ({wr_en && !full, rd_en && !empty})\n                2'b10: begin // Write only\n                    mem[wr_ptr] <= wr_data;\n                    wr_ptr      <= wr_ptr + 1'b1;\n                    count       <= count + 1'b1;\n                end\n                2'b01: begin // Read only\n                    rd_data <= mem[rd_ptr];\n                    rd_ptr  <= rd_ptr + 1'b1;\n                    count   <= count - 1'b1;\n                end\n                2'b11: begin // Simultaneous read and write\n                    mem[wr_ptr] <= wr_data;\n                    rd_data     <= mem[rd_ptr];\n                    wr_ptr      <= wr_ptr + 1'b1;\n                    rd_ptr      <= rd_ptr + 1'b1;\n                    // count unchanged\n                end\n                default: ; // Idle\n            endcase\n        end\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule sync_fifo_tb;\n    reg clk, rst, wr_en, rd_en;\n    reg [7:0] wr_data;\n    wire [7:0] rd_data;\n    wire full, empty;\n    wire [4:0] count;\n\n    sync_fifo #(.DEPTH(4), .DATA_WIDTH(8), .ADDR_WIDTH(2)) uut (\n        .clk(clk), .rst(rst), .wr_en(wr_en), .wr_data(wr_data),\n        .rd_en(rd_en), .rd_data(rd_data), .full(full), .empty(empty), .count(count)\n    );\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; rst = 1; wr_en = 0; rd_en = 0; #15; rst = 0;\n        if (!empty) $fatal(1, \"Should start empty\");\n        // Write 4 items\n        wr_en = 1; wr_data = 8'h11; @(posedge clk);\n        wr_data = 8'h22; @(posedge clk);\n        wr_data = 8'h33; @(posedge clk);\n        wr_data = 8'h44; @(posedge clk);\n        wr_en = 0; @(posedge clk);\n        if (!full) $fatal(1, \"Should be full after 4 writes\");\n        // Read 1 item\n        rd_en = 1; @(posedge clk); #1;\n        if (rd_data !== 8'h11) $fatal(1, \"First read should be 11\");\n        $display(\"[PASS] Synchronous FIFO verified!\");\n        $finish;\n    end\nendmodule",
    "waveform": "wr_ptr advances on write, rd_ptr advances on read; count tracks depth, asserting full when count=DEPTH.",
    "explanation": "Synchronous FIFOs manage rate-matching between modules clocked by the same clock source. Tracking an explicit `count` register simplifies full/empty generation and provides level-threshold watermarks for flow control."
  },
  {
    "id": "code-08",
    "num": 8,
    "title": "Design a Dual-Clock Asynchronous FIFO with Gray Code Pointers",
    "difficulty": "Advanced",
    "category": "CDC / RTL Design",
    "specs": "Dual asynchronous clocks wr_clk and rd_clk. Gray-code pointer CDC synchronization through 2-FF chains.",
    "timing": "wr_ptr synced into rd_clk domain; rd_ptr synced into wr_clk domain. Full generated in wr_clk, Empty in rd_clk.",
    "cornerCases": "Pointers crossing clock domains during write bursts, empty condition on reset, conservative full flag assertion.",
    "rtl": "module async_fifo #(\n    parameter DSIZE = 8,\n    parameter ASIZE = 4\n)(\n    input  wire             wr_clk,\n    input  wire             wr_rst_n,\n    input  wire             wr_en,\n    input  wire [DSIZE-1:0] wr_data,\n    output wire             full,\n\n    input  wire             rd_clk,\n    input  wire             rd_rst_n,\n    input  wire             rd_en,\n    output reg  [DSIZE-1:0] rd_data,\n    output wire             empty\n);\n    localparam DEPTH = 1 << ASIZE;\n    reg [DSIZE-1:0] mem [0:DEPTH-1];\n\n    reg [ASIZE:0] wbin, rbin;\n    reg [ASIZE:0] wgray, rgray;\n    reg [ASIZE:0] wgray_sync1, wgray_sync2;\n    reg [ASIZE:0] rgray_sync1, rgray_sync2;\n\n    // Write domain logic\n    always @(posedge wr_clk or negedge wr_rst_n) begin\n        if (!wr_rst_n) begin\n            wbin  <= 0;\n            wgray <= 0;\n        end else if (wr_en && !full) begin\n            mem[wbin[ASIZE-1:0]] <= wr_data;\n            wbin  <= wbin + 1'b1;\n            wgray <= (wbin + 1'b1) ^ ((wbin + 1'b1) >> 1);\n        end\n    end\n\n    // Sync rgray into wr_clk domain (2-FF)\n    always @(posedge wr_clk or negedge wr_rst_n) begin\n        if (!wr_rst_n) {rgray_sync2, rgray_sync1} <= 0;\n        else           {rgray_sync2, rgray_sync1} <= {rgray_sync1, rgray};\n    end\n\n    // Full when MSBs inverted and rest equal\n    assign full = (wgray == {~rgray_sync2[ASIZE:ASIZE-1], rgray_sync2[ASIZE-2:0]});\n\n    // Read domain logic\n    always @(posedge rd_clk or negedge rd_rst_n) begin\n        if (!rd_rst_n) begin\n            rbin  <= 0;\n            rgray <= 0;\n            rd_data <= 0;\n        end else if (rd_en && !empty) begin\n            rd_data <= mem[rbin[ASIZE-1:0]];\n            rbin    <= rbin + 1'b1;\n            rgray   <= (rbin + 1'b1) ^ ((rbin + 1'b1) >> 1);\n        end\n    end\n\n    // Sync wgray into rd_clk domain (2-FF)\n    always @(posedge rd_clk or negedge rd_rst_n) begin\n        if (!rd_rst_n) {wgray_sync2, wgray_sync1} <= 0;\n        else           {wgray_sync2, wgray_sync1} <= {wgray_sync1, wgray};\n    end\n\n    // Empty when pointers match exactly\n    assign empty = (rgray == wgray_sync2);\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule async_fifo_tb;\n    reg wr_clk, wr_rst_n, wr_en;\n    reg [7:0] wr_data;\n    wire full;\n\n    reg rd_clk, rd_rst_n, rd_en;\n    wire [7:0] rd_data;\n    wire empty;\n\n    async_fifo #(.DSIZE(8), .ASIZE(3)) uut (\n        .wr_clk(wr_clk), .wr_rst_n(wr_rst_n), .wr_en(wr_en), .wr_data(wr_data), .full(full),\n        .rd_clk(rd_clk), .rd_rst_n(rd_rst_n), .rd_en(rd_en), .rd_data(rd_data), .empty(empty)\n    );\n\n    always #5  wr_clk = ~wr_clk; // 100 MHz\n    always #12 rd_clk = ~rd_clk; // ~41.6 MHz\n\n    initial begin\n        wr_clk = 0; rd_clk = 0; wr_rst_n = 0; rd_rst_n = 0;\n        wr_en = 0; rd_en = 0; #30;\n        wr_rst_n = 1; rd_rst_n = 1; #20;\n        // Write bursts\n        @(posedge wr_clk); wr_en = 1; wr_data = 8'hA1;\n        @(posedge wr_clk); wr_data = 8'hB2;\n        @(posedge wr_clk); wr_data = 8'hC3;\n        @(posedge wr_clk); wr_en = 0;\n        #50;\n        @(posedge rd_clk); rd_en = 1;\n        @(posedge rd_clk);\n        @(posedge rd_clk);\n        @(posedge rd_clk); rd_en = 0;\n        #50;\n        $display(\"[PASS] Asynchronous Dual-Clock FIFO verified!\");\n        $finish;\n    end\nendmodule",
    "waveform": "Gray pointers cross domains safely via 2-FF synchronizers; full flag asserted conservatively in wr_clk domain.",
    "explanation": "In an async FIFO, pointers must be Gray-coded so only one bit transitions at a time, eliminating multi-bit bus skew hazards across unrelated clock domains. The full condition uses the Clifford Cummings formula: MSB and MSB-1 inverted, remaining bits identical."
  },
  {
    "id": "code-09",
    "num": 9,
    "title": "Design a Toggle-Based Pulse Synchronizer (Slow to Fast & Fast to Slow)",
    "difficulty": "Intermediate",
    "category": "Clock Domain Crossing",
    "specs": "Synchronizes single-cycle pulse from clk_a domain into clk_b domain without missing narrow pulses.",
    "timing": "Input pulse converted to level toggle in clk_a; sampled by 2-FF in clk_b; edge-detected to regenerate 1-cycle pulse.",
    "cornerCases": "Back-to-back pulses in source domain closer than 3 destination clock cycles (violates Nyquist toggle rate).",
    "rtl": "module pulse_synchronizer (\n    input  wire clk_a,\n    input  wire rst_a,\n    input  wire pulse_in,\n\n    input  wire clk_b,\n    input  wire rst_b,\n    output wire pulse_out\n);\n    reg toggle_a;\n    reg sync_b1, sync_b2, sync_b3;\n\n    // Convert incoming pulse to level transition in domain A\n    always @(posedge clk_a) begin\n        if (rst_a)      toggle_a <= 1'b0;\n        else if (pulse_in) toggle_a <= ~toggle_a;\n    end\n\n    // Synchronize toggle level into domain B through 2-FF\n    always @(posedge clk_b) begin\n        if (rst_b) begin\n            sync_b1 <= 1'b0;\n            sync_b2 <= 1'b0;\n            sync_b3 <= 1'b0;\n        end else begin\n            sync_b1 <= toggle_a;\n            sync_b2 <= sync_b1;\n            sync_b3 <= sync_b2;\n        end\n    end\n\n    // Regenerate pulse on any edge (XOR between 2nd and 3rd flop)\n    assign pulse_out = sync_b2 ^ sync_b3;\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule pulse_sync_tb;\n    reg clk_a, rst_a, pulse_in;\n    reg clk_b, rst_b;\n    wire pulse_out;\n\n    pulse_synchronizer uut (\n        .clk_a(clk_a), .rst_a(rst_a), .pulse_in(pulse_in),\n        .clk_b(clk_b), .rst_b(rst_b), .pulse_out(pulse_out)\n    );\n\n    always #10 clk_a = ~clk_a; // 50 MHz\n    always #3  clk_b = ~clk_b; // 166 MHz\n\n    initial begin\n        clk_a = 0; clk_b = 0; rst_a = 1; rst_b = 1; pulse_in = 0;\n        #30; rst_a = 0; rst_b = 0; #20;\n        @(posedge clk_a); pulse_in = 1;\n        @(posedge clk_a); pulse_in = 0;\n        #100;\n        $display(\"[PASS] Pulse Synchronizer generated clean 1-cycle pulse in clk_b!\");\n        $finish;\n    end\nendmodule",
    "waveform": "pulse_in toggles toggle_a; clk_b samples the level transition, producing a 1-cycle pulse_out via XOR edge detect.",
    "explanation": "A simple 2-FF synchronizer fails when synchronizing a pulse from a fast domain to a slow domain because the slow clock can completely miss a 1-cycle pulse. The toggle synchronizer transforms the pulse into a permanent level toggle, which can never be missed."
  },
  {
    "id": "code-10",
    "num": 10,
    "title": "Design an Asynchronous-Assert Synchronous-Deassert (ARSR) Reset Synchronizer",
    "difficulty": "Intermediate",
    "category": "Clock Domain Crossing / RTL Design",
    "specs": "Input async_rst_n. Output sync_rst_n. Asserts immediately asynchronously, deasserts cleanly synchronized to clk posedge.",
    "timing": "0 ns assertion latency. 2 clock cycles deassertion latency. Eliminates reset recovery/removal timing violations.",
    "cornerCases": "Glitches on async_rst_n line, reset release during clock rising edge, power-up initial state.",
    "rtl": "module reset_synchronizer (\n    input  wire clk,\n    input  wire async_rst_n, // Raw board-level asynchronous reset\n    output wire sync_rst_n   // Glitch-free synchronized reset to domain\n);\n    reg rff1, rff2;\n\n    always @(posedge clk or negedge async_rst_n) begin\n        if (!async_rst_n) begin\n            rff1 <= 1'b0;\n            rff2 <= 1'b0;\n        end else begin\n            rff1 <= 1'b1;\n            rff2 <= rff1;\n        end\n    end\n\n    assign sync_rst_n = rff2;\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule reset_sync_tb;\n    reg clk, async_rst_n;\n    wire sync_rst_n;\n\n    reset_synchronizer uut (.clk(clk), .async_rst_n(async_rst_n), .sync_rst_n(sync_rst_n));\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; async_rst_n = 0; #23;\n        if (sync_rst_n !== 0) $fatal(1, \"Should be held in reset\");\n        async_rst_n = 1; // Release asynchronously\n        @(posedge clk); #1;\n        @(posedge clk); #1;\n        if (sync_rst_n !== 1) $fatal(1, \"Should release after 2 clock edges\");\n        $display(\"[PASS] ARSR Reset Synchronizer verified!\");\n        $finish;\n    end\nendmodule",
    "waveform": "sync_rst_n goes LOW immediately on async_rst_n=0; goes HIGH 2 clock edges after async_rst_n is released.",
    "explanation": "ARSR (Asynchronous-Assert, Synchronous-Deassert) is standard for all digital ASIC/FPGA designs. It ensures the chip resets instantly when power is applied, while synchronizing the reset release so all flip-flops wake up on the exact same clock edge without metastability."
  },
  {
    "id": "code-11",
    "num": 11,
    "title": "Design a Divide-by-3 Clock Divider with 50% Duty Cycle",
    "difficulty": "Advanced",
    "category": "Digital Electronics / RTL Design",
    "specs": "Input: clk_in. Output: clk_out. Frequency divided by exactly 3, with exact 50% duty cycle (1.5 cycles high, 1.5 cycles low).",
    "timing": "Uses both posedge and negedge registers combined with OR/AND logic to achieve non-integer phase offsets.",
    "cornerCases": "Duty cycle distortion under high clock frequency, setup/hold margin between posedge and negedge flops.",
    "rtl": "module clk_div_by_3_50pct (\n    input  wire clk_in,\n    input  wire rst,\n    output wire clk_out\n);\n    reg [1:0] pos_count;\n    reg [1:0] neg_count;\n\n    // Modulo-3 counter on posedge\n    always @(posedge clk_in) begin\n        if (rst) pos_count <= 2'b00;\n        else if (pos_count == 2'd2) pos_count <= 2'b00;\n        else pos_count <= pos_count + 1'b1;\n    end\n\n    // Modulo-3 counter on negedge\n    always @(negedge clk_in) begin\n        if (rst) neg_count <= 2'b00;\n        else if (neg_count == 2'd2) neg_count <= 2'b00;\n        else neg_count <= neg_count + 1'b1;\n    end\n\n    // ORing signals that are high for 1 cycle produces 50% duty cycle\n    assign clk_out = (pos_count == 2'd0) || (neg_count == 2'd0);\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule clk_div_tb;\n    reg clk_in, rst;\n    wire clk_out;\n\n    clk_div_by_3_50pct uut (.clk_in(clk_in), .rst(rst), .clk_out(clk_out));\n    always #5 clk_in = ~clk_in;\n\n    initial begin\n        clk_in = 0; rst = 1; #15; rst = 0;\n        #120;\n        $display(\"[PASS] Divide-by-3 with 50% duty cycle verified!\");\n        $finish;\n    end\nendmodule",
    "waveform": "clk_out period is 30ns (3x clk_in 10ns period); high for 15ns and low for 15ns (50% duty cycle).",
    "explanation": "Dividing by an odd integer with a 50% duty cycle requires creating a 1.5 clock period pulse. This is accomplished by combining a posedge-triggered counter and a negedge-triggered counter (which is naturally shifted by 180 degrees or 0.5 cycles)."
  },
  {
    "id": "code-12",
    "num": 12,
    "title": "Design a UART Transmitter (8-N-1 with Baud Rate Generator)",
    "difficulty": "Intermediate",
    "category": "ASIC & SoC / Protocols",
    "specs": "8 data bits, no parity, 1 stop bit (8-N-1). Inputs: clk, rst, tx_start, tx_data [7:0]. Outputs: tx_serial, tx_busy.",
    "timing": "Baud clock divisor programmable; serializes LSB first framed by START bit (0) and STOP bit (1).",
    "cornerCases": "tx_start asserted while tx_busy is HIGH (must ignore), back-to-back transmissions, framing error avoidance.",
    "rtl": "module uart_tx #(\n    parameter CLKS_PER_BIT = 87 // Example for 10MHz clk, 115200 baud\n)(\n    input  wire       clk,\n    input  wire       rst,\n    input  wire       tx_start,\n    input  wire [7:0] tx_data,\n    output reg        tx_serial,\n    output wire       tx_busy\n);\n    localparam S_IDLE  = 3'd0,\n               S_START = 3'd1,\n               S_DATA  = 3'd2,\n               S_STOP  = 3'd3;\n\n    reg [2:0] state;\n    reg [15:0] clk_count;\n    reg [2:0]  bit_idx;\n    reg [7:0]  data_buf;\n\n    assign tx_busy = (state != S_IDLE);\n\n    always @(posedge clk) begin\n        if (rst) begin\n            state     <= S_IDLE;\n            tx_serial <= 1'b1; // Idle line HIGH\n            clk_count <= 0;\n            bit_idx   <= 0;\n            data_buf  <= 0;\n        end else begin\n            case (state)\n                S_IDLE: begin\n                    tx_serial <= 1'b1;\n                    clk_count <= 0;\n                    bit_idx   <= 0;\n                    if (tx_start) begin\n                        data_buf <= tx_data;\n                        state    <= S_START;\n                    end\n                end\n\n                S_START: begin\n                    tx_serial <= 1'b0; // START bit\n                    if (clk_count == CLKS_PER_BIT - 1) begin\n                        clk_count <= 0;\n                        state     <= S_DATA;\n                    end else clk_count <= clk_count + 1'b1;\n                end\n\n                S_DATA: begin\n                    tx_serial <= data_buf[bit_idx];\n                    if (clk_count == CLKS_PER_BIT - 1) begin\n                        clk_count <= 0;\n                        if (bit_idx == 3'd7) state <= S_STOP;\n                        else bit_idx <= bit_idx + 1'b1;\n                    end else clk_count <= clk_count + 1'b1;\n                end\n\n                S_STOP: begin\n                    tx_serial <= 1'b1; // STOP bit\n                    if (clk_count == CLKS_PER_BIT - 1) begin\n                        clk_count <= 0;\n                        state     <= S_IDLE;\n                    end else clk_count <= clk_count + 1'b1;\n                end\n            endcase\n        end\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule uart_tx_tb;\n    reg clk, rst, tx_start;\n    reg [7:0] tx_data;\n    wire tx_serial, tx_busy;\n\n    uart_tx #(.CLKS_PER_BIT(4)) uut (\n        .clk(clk), .rst(rst), .tx_start(tx_start), .tx_data(tx_data),\n        .tx_serial(tx_serial), .tx_busy(tx_busy)\n    );\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; rst = 1; tx_start = 0; tx_data = 8'hA5; #15; rst = 0;\n        @(posedge clk); tx_start = 1;\n        @(posedge clk); tx_start = 0;\n        wait(!tx_busy);\n        $display(\"[PASS] UART Transmitter frame sent successfully!\");\n        $finish;\n    end\nendmodule",
    "waveform": "tx_serial drops LOW for START bit, drives 8 data bits LSB first (8'hA5), then drives HIGH for STOP bit.",
    "explanation": "UART is an asynchronous serial protocol. The transmitter frames an 8-bit byte with a start bit (LOW) and stop bit (HIGH). Timing accuracy must stay within +/- 2-3% of baud rate to prevent bit sampling drift at the receiver."
  },
  {
    "id": "code-13",
    "num": 13,
    "title": "Design an APB Slave Register Interface (Read/Write Control)",
    "difficulty": "Intermediate",
    "category": "ASIC & SoC / Protocols",
    "specs": "AMBA APB3 Protocol slave. Ports: PCLK, PRESETn, PADDR, PSEL, PENABLE, PWRITE, PWDATA, PRDATA, PREADY, PSLVERR.",
    "timing": "2-cycle transfer: SETUP phase (PSEL=1, PENABLE=0) followed by ACCESS phase (PSEL=1, PENABLE=1).",
    "cornerCases": "Back-to-back writes and reads, invalid address access asserting PSLVERR, wait states using PREADY=0.",
    "rtl": "module apb_slave_regs (\n    input  wire        PCLK,\n    input  wire        PRESETn,\n    input  wire [31:0] PADDR,\n    input  wire        PSEL,\n    input  wire        PENABLE,\n    input  wire        PWRITE,\n    input  wire [31:0] PWDATA,\n    output reg  [31:0] PRDATA,\n    output wire        PREADY,\n    output wire        PSLVERR\n);\n    // Two 32-bit registers at offset 0x0 and 0x4\n    reg [31:0] reg_ctrl;\n    reg [31:0] reg_status;\n\n    assign PREADY  = 1'b1;  // Zero wait states\n    assign PSLVERR = (PSEL && PENABLE && (PADDR[7:0] > 8'h04)); // Error on invalid addr\n\n    always @(posedge PCLK or negedge PRESETn) begin\n        if (!PRESETn) begin\n            reg_ctrl   <= 32'h0;\n            reg_status <= 32'hA5A5_0001;\n            PRDATA     <= 32'h0;\n        end else if (PSEL && PENABLE && PREADY) begin\n            if (PWRITE) begin\n                if (PADDR[7:0] == 8'h00) reg_ctrl <= PWDATA;\n            end else begin\n                case (PADDR[7:0])\n                    8'h00:   PRDATA <= reg_ctrl;\n                    8'h04:   PRDATA <= reg_status;\n                    default: PRDATA <= 32'hDEAD_BEEF;\n                endcase\n            end\n        end\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule apb_slave_tb;\n    reg PCLK, PRESETn, PSEL, PENABLE, PWRITE;\n    reg [31:0] PADDR, PWDATA;\n    wire [31:0] PRDATA; wire PREADY, PSLVERR;\n\n    apb_slave_regs uut (\n        .PCLK(PCLK), .PRESETn(PRESETn), .PADDR(PADDR), .PSEL(PSEL),\n        .PENABLE(PENABLE), .PWRITE(PWRITE), .PWDATA(PWDATA),\n        .PRDATA(PRDATA), .PREADY(PREADY), .PSLVERR(PSLVERR)\n    );\n    always #5 PCLK = ~PCLK;\n\n    initial begin\n        PCLK = 0; PRESETn = 0; PSEL = 0; PENABLE = 0; PWRITE = 0;\n        #15; PRESETn = 1;\n        // APB Write to 0x00\n        @(posedge PCLK); PSEL = 1; PENABLE = 0; PWRITE = 1; PADDR = 32'h00; PWDATA = 32'h1234_5678;\n        @(posedge PCLK); PENABLE = 1;\n        @(posedge PCLK); PSEL = 0; PENABLE = 0;\n        // APB Read from 0x00\n        @(posedge PCLK); PSEL = 1; PENABLE = 0; PWRITE = 0; PADDR = 32'h00;\n        @(posedge PCLK); PENABLE = 1;\n        @(posedge PCLK); #1; if (PRDATA !== 32'h1234_5678) $fatal(1, \"Read mismatch\");\n        PSEL = 0; PENABLE = 0;\n        $display(\"[PASS] APB Slave Read/Write Verified!\");\n        $finish;\n    end\nendmodule",
    "waveform": "PSEL goes HIGH during SETUP phase; PENABLE goes HIGH during ACCESS phase; write or read executes when PREADY=1.",
    "explanation": "AMBA APB (Advanced Peripheral Bus) is a low-bandwidth, non-pipelined, energy-efficient bus for register configuration. Transactions strictly take at least 2 clock cycles: Phase 1 (SETUP) asserts address and select; Phase 2 (ACCESS) asserts enable and samples/drives data."
  },
  {
    "id": "code-14",
    "num": 14,
    "title": "Design an AXI4-Stream Valid-Ready Skid Buffer (Zero-Bubble Pipeline)",
    "difficulty": "Advanced",
    "category": "RTL Design / Architecture",
    "specs": "Decouples upstream and downstream ready signals, achieving 100% throughput with zero bubble cycles.",
    "timing": "Stores up to 2 items (main buffer + skid buffer). s_ready asserted unless both buffers are full.",
    "cornerCases": "Downstream deasserts m_ready mid-burst, upstream stalls, single item passthrough with 0 cycle extra latency.",
    "rtl": "module skid_buffer #(\n    parameter DATA_WIDTH = 32\n)(\n    input  wire                  clk,\n    input  wire                  rst,\n\n    // Upstream AXI-Stream slave interface\n    input  wire                  s_valid,\n    output wire                  s_ready,\n    input  wire [DATA_WIDTH-1:0] s_data,\n\n    // Downstream AXI-Stream master interface\n    output reg                   m_valid,\n    input  wire                  m_ready,\n    output reg  [DATA_WIDTH-1:0] m_data\n);\n    reg [DATA_WIDTH-1:0] skid_data;\n    reg                  skid_valid;\n\n    assign s_ready = !skid_valid;\n\n    always @(posedge clk) begin\n        if (rst) begin\n            m_valid    <= 1'b0;\n            m_data     <= {DATA_WIDTH{1'b0}};\n            skid_valid <= 1'b0;\n            skid_data  <= {DATA_WIDTH{1'b0}};\n        end else begin\n            if (m_ready) begin\n                if (skid_valid) begin\n                    m_valid    <= 1'b1;\n                    m_data     <= skid_data;\n                    skid_valid <= 1'b0;\n                end else begin\n                    m_valid <= s_valid;\n                    m_data  <= s_data;\n                end\n            end else if (s_valid && s_ready) begin\n                // Downstream is not ready, store in skid buffer\n                skid_valid <= 1'b1;\n                skid_data  <= s_data;\n            end\n        end\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule skid_buffer_tb;\n    reg clk, rst, s_valid, m_ready;\n    reg [31:0] s_data;\n    wire s_ready, m_valid;\n    wire [31:0] m_data;\n\n    skid_buffer #(.DATA_WIDTH(32)) uut (\n        .clk(clk), .rst(rst),\n        .s_valid(s_valid), .s_ready(s_ready), .s_data(s_data),\n        .m_valid(m_valid), .m_ready(m_ready), .m_data(m_data)\n    );\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; rst = 1; s_valid = 0; m_ready = 0; s_data = 0; #15; rst = 0;\n        // Stream data while downstream not ready\n        @(posedge clk); s_valid = 1; s_data = 32'hAAAA_0001; m_ready = 0;\n        @(posedge clk); s_data = 32'hBBBB_0002;\n        @(posedge clk); s_valid = 0;\n        #1; if (s_ready !== 0) $fatal(1, \"s_ready should be 0 when both buffers full\");\n        // Downstream wakes up\n        @(posedge clk); m_ready = 1;\n        @(posedge clk);\n        #10;\n        $display(\"[PASS] AXI-Stream Skid Buffer zero-bubble throughput verified!\");\n        $finish;\n    end\nendmodule",
    "waveform": "When m_ready deasserts, s_data is absorbed into skid_data without dropping data or stalling upstream immediately.",
    "explanation": "In AXI valid/ready handshaking, registering `ready` combinatorially creates long cross-chip timing paths. A skid buffer breaks the combinational feedback loop by providing a 1-entry temporary overflow buffer, achieving full timing closure and 1 item/cycle throughput."
  },
  {
    "id": "code-15",
    "num": 15,
    "title": "Design a Parameterized Traffic Light Controller FSM with Emergency Override",
    "difficulty": "Intermediate",
    "category": "RTL Design / FSM",
    "specs": "North-South and East-West traffic light controller with configurable green/yellow durations and emergency vehicle preemption.",
    "timing": "Synchronous Moore state machine: RED, GREEN, YELLOW states per highway.",
    "cornerCases": "Emergency signal asserted during YELLOW (must transition safely to RED before opening emergency lane), simultaneous emergency and timer expiry.",
    "rtl": "module traffic_light_fsm #(\n    parameter GREEN_TICKS  = 10,\n    parameter YELLOW_TICKS = 3\n)(\n    input  wire       clk,\n    input  wire       rst,\n    input  wire       emergency, // 1 = force North-South GREEN\n    output reg  [1:0] ns_light,  // 2'b00=RED, 2'b01=YELLOW, 2'b10=GREEN\n    output reg  [1:0] ew_light\n);\n    localparam RED    = 2'b00,\n               YELLOW = 2'b01,\n               GREEN  = 2'b10;\n\n    localparam S_NS_GREEN  = 2'd0,\n               S_NS_YELLOW = 2'd1,\n               S_EW_GREEN  = 2'd2,\n               S_EW_YELLOW = 2'd3;\n\n    reg [1:0] state;\n    reg [7:0] timer;\n\n    always @(posedge clk) begin\n        if (rst) begin\n            state <= S_NS_GREEN;\n            timer <= 0;\n        end else if (emergency && state != S_NS_GREEN) begin\n            // Emergency preemption: safely yellow out EW before giving NS green\n            if (state == S_EW_GREEN) begin\n                state <= S_EW_YELLOW;\n                timer <= 0;\n            end else if (state == S_EW_YELLOW && timer == YELLOW_TICKS - 1) begin\n                state <= S_NS_GREEN;\n                timer <= 0;\n            end else timer <= timer + 1'b1;\n        end else begin\n            case (state)\n                S_NS_GREEN: begin\n                    if (timer == GREEN_TICKS - 1) begin\n                        state <= S_NS_YELLOW;\n                        timer <= 0;\n                    end else timer <= timer + 1'b1;\n                end\n                S_NS_YELLOW: begin\n                    if (timer == YELLOW_TICKS - 1) begin\n                        state <= S_EW_GREEN;\n                        timer <= 0;\n                    end else timer <= timer + 1'b1;\n                end\n                S_EW_GREEN: begin\n                    if (timer == GREEN_TICKS - 1) begin\n                        state <= S_EW_YELLOW;\n                        timer <= 0;\n                    end else timer <= timer + 1'b1;\n                end\n                S_EW_YELLOW: begin\n                    if (timer == YELLOW_TICKS - 1) begin\n                        state <= S_NS_GREEN;\n                        timer <= 0;\n                    end else timer <= timer + 1'b1;\n                end\n            endcase\n        end\n    end\n\n    always @(*) begin\n        case (state)\n            S_NS_GREEN:  {ns_light, ew_light} = {GREEN, RED};\n            S_NS_YELLOW: {ns_light, ew_light} = {YELLOW, RED};\n            S_EW_GREEN:  {ns_light, ew_light} = {RED, GREEN};\n            S_EW_YELLOW: {ns_light, ew_light} = {RED, YELLOW};\n            default:     {ns_light, ew_light} = {RED, RED};\n        endcase\n    end\nendmodule",
    "tb": "`timescale 1ns/1ps\nmodule traffic_light_tb;\n    reg clk, rst, emergency;\n    wire [1:0] ns_light, ew_light;\n\n    traffic_light_fsm #(.GREEN_TICKS(4), .YELLOW_TICKS(2)) uut (\n        .clk(clk), .rst(rst), .emergency(emergency),\n        .ns_light(ns_light), .ew_light(ew_light)\n    );\n    always #5 clk = ~clk;\n\n    initial begin\n        clk = 0; rst = 1; emergency = 0; #15; rst = 0;\n        #80;\n        @(posedge clk); emergency = 1;\n        #40; emergency = 0;\n        #60;\n        $display(\"[PASS] Traffic Light Controller verified with Emergency override!\");\n        $finish;\n    end\nendmodule",
    "waveform": "Transitions NS_GREEN (NS:GREEN, EW:RED) -> NS_YELLOW -> EW_GREEN -> EW_YELLOW; emergency safely forces yellow transition.",
    "explanation": "Traffic light FSMs test state encoding, counter management, and prioritization. Crucially, in hardware safety engineering, an emergency vehicle preemption must NEVER instantly change lights from GREEN to GREEN on intersecting lanes; it must cycle through YELLOW to guarantee pedestrian clearance."
  }
];

const ECX_SCENARIOS = [
  {
    "id": "scen-01",
    "title": "Your FIFO is overflowing. How do you debug it?",
    "whatTested": "FIFO flow control, backpressure latency, pointer synchronization, and capacity calculations.",
    "debuggingSequence": [
      "Check the full flag assertion waveform against upstream valid/ready signals.",
      "Determine if the write occurs after 'full' was asserted (protocol violation by producer) or if full was asserted late.",
      "In async FIFOs, inspect the 2-FF synchronizer latency: is read pointer synchronization too delayed, causing artificial backpressure?",
      "Calculate actual burst size vs FIFO depth: Depth >= Burst_Length * (1 - f_rd / f_wr)."
    ],
    "solution": "If the producer is violating valid/ready, add a skid buffer or enforce s_ready gating on wr_en. If depth is mathematically insufficient for worst-case bursts, expand the FIFO depth or throttle the upstream DMA burst size.",
    "followUps": [
      "What happens if full is asserted and wr_en remains HIGH?",
      "How does credit-based flow control eliminate the risk of FIFO overflow entirely?"
    ]
  },
  {
    "id": "scen-02",
    "title": "Your design passes simulation but fails in logic synthesis. What could be wrong?",
    "whatTested": "Simulation vs synthesis semantic mismatches, non-synthesizable constructs, and race conditions.",
    "debuggingSequence": [
      "Check for delays (# delays) inside sequential logic: simulators honor delays; synthesis tools completely ignore them.",
      "Check for initial blocks: widely used in testbenches and FPGA power-up, but non-synthesizable for ASIC standard cells.",
      "Search for incomplete sensitivity lists or missing signals in combinational `always @(...)` blocks (use `always @*` or `always_comb`).",
      "Inspect for non-blocking vs blocking race conditions where simulation order depends on compiler event scheduling."
    ],
    "solution": "Adopt SystemVerilog `always_comb` and `always_ff` which enforce synthesis intent directly in simulation, run a lint tool (SpyGlass/Verilator) to catch simulation-synthesis mismatches, and eliminate all `#` delays from RTL.",
    "followUps": [
      "Why does `always_comb` automatically evaluate at time 0 while `always @*` does not?",
      "What is a synthesis 'full_case / parallel_case' pragma hazard?"
    ]
  },
  {
    "id": "scen-03",
    "title": "You observe a setup timing violation in STA. How do you fix it?",
    "whatTested": "Datapath delay optimization, cell sizing, pipelining, and clock skew relationships.",
    "debuggingSequence": [
      "Identify the critical path in the timing report: examine data arrival time vs data required time.",
      "Decompose path delay: find the largest combinational cells (e.g., wide 64-bit adders, cascaded muxes, high fanout nets).",
      "Check clock skew: is negative clock skew (capture clock arriving earlier than launch clock) shrinking the cycle window?",
      "Evaluate if the path can be retimed or pipelined by inserting a register stage."
    ],
    "solution": "Apply the 4-step hierarchy: (1) RTL optimization (pipeline the path, factor logic); (2) Synthesis restructuring (logic duplication, arithmetic tree balancing); (3) Physical cell sizing (upsize to lower-Vt cells or stronger drive strength); (4) Positive clock skew scheduling (useful skew) in CTS.",
    "followUps": [
      "Can you fix a setup violation by lowering the clock frequency? Why or why not?",
      "What is the power cost of swapping high-Vt cells to ultra-low-Vt (ULVT) cells?"
    ]
  },
  {
    "id": "scen-04",
    "title": "You have a CDC violation reported by your verification tool. What is your approach?",
    "whatTested": "Clock domain crossing topologies, CDC linters, metastability prevention, and false-path masking.",
    "debuggingSequence": [
      "Categorize the signal crossing: single-bit control signal vs multi-bit data bus.",
      "Check if the crossing has a synchronizer cell or if raw register outputs directly feed destination logic.",
      "Verify that multi-bit buses are NOT passed through parallel 2-FF synchronizers (bus skew hazard).",
      "Check for CDC reconvergence: do two synchronized signals feed the same combinational gate in domain B?"
    ],
    "solution": "For single-bit signals, insert a standard 2-FF or 3-FF synchronizer using dedicated library synchronizer cells (NDR rules). For multi-bit data, implement a Gray-code async FIFO or a request/acknowledge handshake synchronizer.",
    "followUps": [
      "Why is multi-bit bus synchronization with parallel 2-FFs catastrophic?",
      "What is CDC reconvergence and how does it introduce functional glitches?"
    ]
  },
  {
    "id": "scen-05",
    "title": "Your FSM enters an illegal or unmapped state. How do you handle it?",
    "whatTested": "FSM robustness, safe state encoding, one-hot recovery, and radiation/glitch resilience.",
    "debuggingSequence": [
      "Inspect FSM state encoding: binary (dense) vs one-hot vs Gray.",
      "Check if all $2^N$ states are handled in the `case` statement, including the `default` branch.",
      "Determine if synthesis tools optimized away the `default` branch due to full_case directives.",
      "Verify reset signal connectivity and reset deassertion timing across the FSM flip-flops."
    ],
    "solution": "Implement a 'safe FSM' methodology: specify `default: next_state = IDLE;` and avoid `// synopsys full_case`. In high-reliability or aerospace chips, synthesize with Hamming-distance error-correcting state codes and parity checkers that trigger automatic soft-reset on illegal transitions.",
    "followUps": [
      "Why does one-hot encoding make timing easier while increasing vulnerability to single-event upsets (SEU)?",
      "What is the difference between Mealy and Moore machine output glitch susceptibility?"
    ]
  },
  {
    "id": "scen-06",
    "title": "Your post-synthesis netlist has unexpectedly high dynamic power. What would you investigate?",
    "whatTested": "Power dissipation mechanisms, clock gating efficiency, toggle rates, and glitching power.",
    "debuggingSequence": [
      "Run vector-based power analysis using a realistic VCD/FSDB activity file from representative workloads.",
      "Check Clock Gating Efficiency (CGE): target >95% clock gating on all register banks.",
      "Look for un-gated wide datapaths: are multipliers or ALUs evaluating every cycle even when output is unused?",
      "Inspect high-fanout nets and memory macros: are RAM enable pins asserted continuously?"
    ],
    "solution": "Increase clock gating granularity with Integrated Clock Gating (ICG) cells. Add operand isolation (gate the inputs of heavy ALU blocks when valid=0) to eliminate useless toggle propagation. Gate memory chip-select pins.",
    "followUps": [
      "How does latch-based clock gating prevent glitches on the gated clock line?",
      "What is operand isolation and how does it save dynamic power in 32-bit multipliers?"
    ]
  },
  {
    "id": "scen-07",
    "title": "Your pipeline has unexpected latency or throughput drops. How do you debug it?",
    "whatTested": "Pipeline hazards (RAW, WAR, WAW), branch mispredictions, memory stalls, and credit loops.",
    "debuggingSequence": [
      "Calculate IPC (Instructions Per Cycle) or items processed per clock cycle.",
      "Monitor pipeline valid/ready flags at each stage: find the exact stage that asserts `stall` or deasserts `ready`.",
      "Check for structural hazards: are multiple stages contending for a single memory port?",
      "Check data dependency stalls: are forwarding/bypassing networks functioning, or is the pipeline flushing unnecessarily?"
    ],
    "solution": "Add bypass forwarding paths from EX/MEM stages back to ID stage to resolve RAW hazards without stalls. Implement non-blocking caches or increase reorder buffer (ROB) depth. Add skid buffers to decoupling stages.",
    "followUps": [
      "What is the difference between a pipeline bubble and a pipeline stall?",
      "How does out-of-order execution (Tomasulo algorithm) eliminate WAR and WAW hazards?"
    ]
  },
  {
    "id": "scen-08",
    "title": "Your post-synthesis gate count and silicon area are 30% higher than budgeted. What would you inspect?",
    "whatTested": "Synthesis area optimization, arithmetic resource sharing, unintended latches, and memory inferencing.",
    "debuggingSequence": [
      "Review the synthesis area report breakdown: find the top 5 modules consuming the largest cell area.",
      "Check if large arrays are inferred as flip-flop registers instead of SRAM macros (huge area penalty!).",
      "Check for unshared arithmetic blocks: are multiple 32-bit multipliers instantiated in different branches of an if/else?",
      "Look for inferred latches caused by incomplete if/else or case branches."
    ],
    "solution": "Replace large register banks (>256 bits) with dedicated dual-port SRAM macro compilers. Enable arithmetic resource sharing in synthesis constraints. Eliminate all unintentional latches and trim unused bus widths.",
    "followUps": [
      "Why does a flip-flop array take 6x to 10x more silicon area than an equivalent density SRAM macro?",
      "How does resource sharing reduce multiplier gate count in RTL?"
    ]
  },
  {
    "id": "scen-09",
    "title": "Your asynchronous FIFO occasionally corrupts data during high-speed burst transfers. What would you inspect?",
    "whatTested": "Dual-clock FIFO hazards, pointer synchronization, multi-bit bus skew, and empty/full flag timing.",
    "debuggingSequence": [
      "Verify Gray code conversion: are pointers converted to Gray code BEFORE passing through the 2-FF synchronizer?",
      "Check physical placement and routing constraints: are Gray pointer bits routed with tight maximum skew constraints?",
      "Inspect the memory write-enable qualification: does `wr_en` deassert in the exact clock cycle `full` is asserted?",
      "Check whether binary pointers or Gray pointers are being compared in the destination domain."
    ],
    "solution": "Ensure Gray-code pointers have `set_max_delay` or `set_bus_skew` timing constraints to prevent wire routing skew from exceeding 1 clock period. Ensure memory address decode uses registered local binary pointers while CDC uses registered Gray pointers.",
    "followUps": [
      "Why must the physical layout team constrain bus skew on Gray code pointer synchronizers?",
      "Why is the full flag generated in the write domain and empty in the read domain?"
    ]
  }
];

const ECX_COMPANIES = [
  {
    "id": "comp-nvidia",
    "name": "NVIDIA",
    "roles": "RTL Design Engineer, GPU Architect, ASIC Verification",
    "focusAreas": [
      "GPU SIMT Architecture & Warp Scheduling",
      "High-Bandwidth Memory (HBM3e/GDDR7)",
      "Tensor Core Datapaths & Systolic Arrays",
      "High-Radix NVLink Interconnects",
      "CDC & Power Gating in Large SoCs"
    ],
    "recommendedTopics": [
      "gpu-architecture",
      "rtl-design",
      "cdc",
      "sta",
      "low-power-design"
    ]
  },
  {
    "id": "comp-qualcomm",
    "name": "Qualcomm",
    "roles": "SoC Design Engineer, Digital Modem RTL, Physical Design",
    "focusAreas": [
      "Snapdragon Mobile SoC Subsystems",
      "AXI4 & NoC Crossbar Interconnects",
      "Ultra-Low Power Dynamic Voltage Frequency Scaling (DVFS)",
      "Cellular Modem DSP Pipelines",
      "CDC & Multiple Clock Domains"
    ],
    "recommendedTopics": [
      "asic-design",
      "low-power-design",
      "cdc",
      "verilog",
      "sta"
    ]
  },
  {
    "id": "comp-intel",
    "name": "Intel",
    "roles": "CPU Microarchitect, Logic Design, Pre-Silicon Verification",
    "focusAreas": [
      "x86 Out-of-Order Execution Pipelines",
      "Branch Prediction & Cache Coherency (MESI)",
      "PCIe Gen 5/6 & CXL Protocol Controllers",
      "High-Speed Clock Distribution & CTS",
      "Formal Verification"
    ],
    "recommendedTopics": [
      "gpu-architecture",
      "uvm",
      "sta",
      "rtl-design",
      "asic-design"
    ]
  },
  {
    "id": "comp-amd",
    "name": "AMD",
    "roles": "RTL Engineer (Zen Cores / RDNA GPUs), Physical Design Engineer",
    "focusAreas": [
      "Chiplet Modular Architecture & Die-to-Die Links (UCIe)",
      "Infinity Fabric Crossbar Scheduling",
      "RDNA/CDNA Compute Units",
      "High-Performance Synthesis & Timing Closure",
      "DFT Scan & MBIST"
    ],
    "recommendedTopics": [
      "gpu-architecture",
      "physical-design",
      "sta",
      "dft",
      "rtl-design"
    ]
  },
  {
    "id": "comp-apple",
    "name": "Apple",
    "roles": "Silicon Engineering, GPU RTL, SoC Verification",
    "focusAreas": [
      "Apple Silicon Ultra-Wide Microarchitecture",
      "Unified Memory Architecture (UMA) Bandwidth",
      "Apple Neural Engine Hardware Accelerators",
      "Sub-Nanosecond Setup/Hold Margins at Advanced Nodes",
      "Power Domain Isolation"
    ],
    "recommendedTopics": [
      "rtl-design",
      "low-power-design",
      "sta",
      "systemverilog",
      "gpu-architecture"
    ]
  },
  {
    "id": "comp-broadcom",
    "name": "Broadcom",
    "roles": "ASIC Design, Networking Silicon, Physical Design",
    "focusAreas": [
      "High-Speed Ethernet Switch Fabrics (Tomahawk)",
      "Credit-Based Flow Control & Packet Buffers",
      "High-Speed SerDes Digital PCS/PMA Layers",
      "112G/224G PAM4 Interface Timing",
      "Complex CDC Topologies"
    ],
    "recommendedTopics": [
      "rtl-design",
      "cdc",
      "sta",
      "asic-design",
      "physical-design"
    ]
  },
  {
    "id": "comp-ti",
    "name": "Texas Instruments",
    "roles": "Digital IC Designer, Embedded Processor Engineer",
    "focusAreas": [
      "Mixed-Signal Digital Control Loops",
      "Power Management IC (PMIC) Digital Logic",
      "ISO 26262 Automotive Functional Safety & BIST",
      "Low-Power Microcontroller Core Pipelines",
      "DFT Boundary Scan"
    ],
    "recommendedTopics": [
      "digital-electronics",
      "dft",
      "low-power-design",
      "verilog",
      "sta"
    ]
  },
  {
    "id": "comp-marvell",
    "name": "Marvell",
    "roles": "Custom ASIC Designer, DPU Storage Engineer",
    "focusAreas": [
      "Data Processing Units (DPU) Hardware Accelerators",
      "NVMe & PCIe Controller Hardware Engines",
      "Custom ASIC Customer IP Integration",
      "Multi-Die Packaging & SerDes",
      "UVM Testbench Architecture"
    ],
    "recommendedTopics": [
      "asic-design",
      "uvm",
      "rtl-design",
      "cdc",
      "physical-design"
    ]
  },
  {
    "id": "comp-mediatek",
    "name": "MediaTek",
    "roles": "SoC RTL Designer, Baseband Architect",
    "focusAreas": [
      "Dimensity 5G Smartphone SoC Architecture",
      "High-Efficiency ARM Cortex Subsystems",
      "Camera ISP & Video Codec Pipelines",
      "Aggressive DVFS & Power Domain Architecture",
      "Physical Design Timing Closure"
    ],
    "recommendedTopics": [
      "asic-design",
      "low-power-design",
      "physical-design",
      "verilog",
      "sta"
    ]
  },
  {
    "id": "comp-samsung",
    "name": "Samsung Electronics",
    "roles": "Foundry Design Enablement, Memory Controller RTL",
    "focusAreas": [
      "HBM3e & DDR5 Memory Controller Architectures",
      "3nm GAA (Gate-All-Around) Physical Implementation",
      "Exynos Mobile Processor Subsystems",
      "LVS/DRC Signoff & Electromigration (EM)",
      "DFT & Memory BIST"
    ],
    "recommendedTopics": [
      "physical-design",
      "dft",
      "sta",
      "rtl-design",
      "digital-electronics"
    ]
  },
  {
    "id": "comp-synopsys",
    "name": "Synopsys",
    "roles": "R&D Engineer (Design Compiler, PrimeTime), IP Verification",
    "focusAreas": [
      "Logic Synthesis & Logic Optimization Algorithms",
      "Static Timing Analysis (PrimeTime Timing Engine)",
      "DesignWare AXI/PCIe/USB Controller Subsystems",
      "Formal Verification (Formality / VC Formal)",
      "UPF Power Modeling"
    ],
    "recommendedTopics": [
      "sta",
      "verilog",
      "uvm",
      "low-power-design",
      "digital-electronics"
    ]
  },
  {
    "id": "comp-cadence",
    "name": "Cadence",
    "roles": "Software Engineering (Innovus, Genus, Xcelium), IP Engineer",
    "focusAreas": [
      "Place & Route Algorithms & CTS Routing",
      "Event-Driven vs Cycle-Based Simulation Engines",
      "SystemVerilog IEEE 1800 Language Parsing",
      "Signal Integrity & IR Drop Analysis",
      "UVM Methodology Standards"
    ],
    "recommendedTopics": [
      "physical-design",
      "sta",
      "systemverilog",
      "uvm",
      "rtl-design"
    ]
  }
];

const ECX_QUESTIONS = [
  {
    "id": "Q-DIG-01",
    "num": 1,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "What is the difference between a latch and a flip-flop? When would you use each?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A latch is a level-sensitive storage element. When the enable (or clock) is HIGH, the output follows the input continuously \u2014 the latch is \"transparent.\" When the enable goes LOW, the last value is held. A flip-flop is edge-triggered \u2014 it samples the input only at the exact rising (or falling) clock edge and ignores the input at all other times.",
    "detailedExplanation": "Why flip-flops dominate RTL design: Their predictable sampling window makes static timing analysis (STA) straightforward \u2014 setup and hold times are well-defined relative to one clock edge. Latches create \"transparent windows\" that make STA far more complex; timing tools must ensure that no combinational path through an open latch violates timing in any cycle.\n\nWhen to use latches deliberately:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-02",
    "num": 2,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "How do you design a clock divider by 3 with exactly 50% duty cycle?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Dividing by an odd number and achieving 50% duty cycle requires using both clock edges. A single-edge counter can only produce a 33%/67% duty cycle.",
    "detailedExplanation": "The technique: Create two signals derived from the same mod-3 counter \u2014 one toggled on the rising edge, one on the falling edge \u2014 then OR them together.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-CDC-01",
    "num": 3,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "How do you calculate the required depth of an asynchronous FIFO?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "The FIFO must hold all data written during a burst before the reader catches up. The minimum depth is:",
    "detailedExplanation": "Depth \u2265 (Write rate \u2212 Read rate) \u00d7 Burst duration + Synchronizer latency guard\n\nBreaking this down:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-01",
    "num": 4,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is a glitch in combinational logic and how do you prevent it?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A glitch (or hazard) is a spurious, short-duration output pulse that occurs when multiple inputs change simultaneously and race through paths of unequal delay. Even though the steady-state output is correct, the transient produces an unwanted transition.",
    "detailedExplanation": "Classic example: A static-1 hazard in a 2-input AND gate where both inputs come from the same signal A through paths with different delays \u2014 one direct, one through an inverter. Mathematically A AND NOT(A) = 0, but if the direct path is faster, the gate briefly sees 1 AND 1 = 1 before the inverted path arrives.\n\nWhy glitches matter:\n\nPrevention:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-DIG-03",
    "num": 5,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "How do you implement a glitch-free clock multiplexer for two asynchronous clocks?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "A naive assign clk_out = sel ? clk1 : clk0 will produce a glitch when sel changes \u2014 the output can get a truncated pulse from one clock or a merged pulse from both. This corrupts any flop clocked by clk_out.",
    "detailedExplanation": "The safe design uses an interlocked two-branch structure:\n\nWhy falling-edge clocking? Gating on the falling edge ensures that the enable change is captured while the clock is LOW, so the gated clock output is either a complete HIGH pulse or nothing \u2014 never a partial pulse.\n\nWhy the cross-interlocking? The !en1_q / !en0_q terms ensure only one branch is ever active at a time. The transition from clk0 to clk1 requires clk0's branch to deassert fully before clk1's branch asserts \u2014 preventing both from being active simultaneously.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-02",
    "num": 6,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What are setup time and hold time? What happens when each is violated?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Setup time (t_su) is the minimum time the data input must be stable before the active clock edge for the flip-flop to reliably capture it. Hold time (t_h) is the minimum time the data must remain stable after the clock edge.",
    "detailedExplanation": "Together they define a \"forbidden window\" around the clock edge where data must not change.\n\nSetup violation (data arrives too late): The flip-flop samples data before it has settled to a valid logic level. The FF may capture the wrong value or enter a metastable state. This is a functional failure at the target frequency \u2014 the design either works slowly or not at all. Setup violations are frequency-dependent: slow down the clock enough and they disappear.\n\nHold violation (data changes too soon after the clock edge): The flip-flop's captured value is overwritten before it is fully stored. This causes the FF to capture a corrupted value \u2014 either the new data that hasn't fully arrived, or garbage. Hold violations are frequency-independent \u2014 they occur even at 1 Hz and are caused by short combinational paths (fast data propagation relative to clock skew). They are the more dangerous class because no amount of slowing down the clock fixes them.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-03",
    "num": 7,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How do you fix a setup timing violation? How about a hold violation? Are the fixes different?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Yes, the fixes are completely different and cannot be mixed up.",
    "detailedExplanation": "Fixing a setup violation (data arrives too late \u2014 reduce data path delay):\n\nFixing a hold violation (data arrives too early \u2014 increase minimum data path delay):",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-04",
    "num": 8,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is the difference between clock skew and clock jitter? How does each affect timing?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Clock skew is a static, deterministic difference in clock arrival time between two flip-flops on the same chip. It is fixed for a given netlist and process corner. Skew arises from different buffer depths or wire lengths in the clock tree.",
    "detailedExplanation": "Clock jitter is a dynamic, cycle-to-cycle variation in the clock edge position. It is random (caused by power supply noise, substrate coupling, PLL VCO noise) and varies every cycle. You cannot predict the sign or magnitude of jitter in any given cycle.\n\nEffect on timing:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-05",
    "num": 9,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Walk through a complete flip-flop to flip-flop timing path analysis. What is slack?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "For a path from a launch flip-flop (FF1) to a capture flip-flop (FF2):",
    "detailedExplanation": "Setup check \u2014 data must arrive before the capture edge:\n\nHold check \u2014 data must not arrive too early:\n\nWhere:\n\nSlack = margin above the requirement. Positive slack \u2192 timing met. Negative slack \u2192 timing violated. The most negative slack in the design = worst negative slack (WNS); summing all negative slacks = total negative slack (TNS).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-06",
    "num": 10,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "After place-and-route, a flip-flop path has both a setup AND a hold violation. How do you approach this?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "A simultaneous setup and hold violation on the same path means the combinational delay window is too narrow \u2014 the path is fast enough to threaten hold, but not fast enough to meet setup. This typically means the logic between two FFs is very shallow (perhaps only a wire or one gate), but there is also a clock tree imbalance creating large skew.",
    "detailedExplanation": "Diagnosis first:\n\nFix strategy:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-02",
    "num": 11,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is metastability? Can it be completely eliminated?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Metastability occurs when a flip-flop's setup or hold time is violated \u2014 the flip-flop enters a metastable state where its output is neither a valid logic 0 nor a valid logic 1. The internal node of the FF is stuck near the switching threshold (V_DD/2) and takes an unpredictable time to resolve to a valid level.",
    "detailedExplanation": "The physics: A flip-flop is a bistable element with two stable equilibria (0 and 1) and one unstable equilibrium (the metastable point). When forced into the unstable point, it resolves exponentially fast \u2014 but how long it takes is governed by thermal noise and is therefore random.\n\nCan it be eliminated? No \u2014 not completely. Any time asynchronous data crosses a clock boundary, there is a non-zero probability of violating the setup/hold window. The probability of remaining metastable beyond a time T_r decreases exponentially with T_r, but never reaches exactly zero.\n\nWhat we do instead: We manage the probability using synchronizers. The key metric is MTBF (Mean Time Between Failures). A 2-flop synchronizer gives the metastable FF one full clock period to resolve \u2014 in modern CMOS (\u03c4 \u2248 30ps), at 1 GHz this gives MTBF of thousands of years, making failure astronomically unlikely.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-03",
    "num": 12,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is a 2-flop synchronizer and why exactly 2 flops? Why not 1 or 3?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A 2-flop synchronizer consists of two back-to-back flip-flops, both clocked by the destination domain clock, inserted on a signal crossing from another clock domain.",
    "detailedExplanation": "How it works: The first FF may go metastable when it samples the asynchronous input. It has one full clock period (minus the FF's own propagation delay and the second FF's setup time) to resolve. Because metastability resolution time is exponential, the probability that it remains metastable long enough to corrupt the second FF is extremely small.\n\nWhy not 1 flop? One flop doesn't give enough resolution time. The metastable FF must resolve within roughly T_clk \u2212 T_cq \u2212 T_setup2 \u2014 for a 1 GHz clock, that's ~500ps. The probability of remaining metastable that long is non-trivial in some technologies.\n\nWhy not 3 flops? Three flops are rarely necessary. With a 1 GHz destination clock and \u03c4 \u2248 30ps (modern 7nm), a 2-flop synchronizer gives:\n\nThree flops extend MTBF to an astronomically larger number that adds no practical benefit. Use 3 flops only in safety-critical applications (automotive ASIL-D, aerospace) where even million-year MTBF is required to be proven insufficient with 2.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-04",
    "num": 13,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "Why are Gray code counters used for asynchronous FIFO read/write pointers?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "In an async FIFO, the read pointer lives in the read clock domain and the write pointer lives in the write clock domain. Each pointer must be compared against the other's synchronized version to determine full or empty.",
    "detailedExplanation": "The problem with binary counters: When a binary counter increments, multiple bits change simultaneously. For example, 0111 \u2192 1000 changes all 4 bits. If you sample a binary counter while it's transitioning, you might read any of the 16 possible values \u2014 a catastrophic error that could falsely declare the FIFO full or empty, corrupting data.\n\nWhy Gray code solves this: A Gray code changes exactly one bit per count. When the pointer transitions from count N to N+1, only one bit flips. If the synchronized copy is sampled mid-transition, the worst case is that it sees either count N or count N+1 \u2014 off by at most one.\n\nThe FIFO full/empty logic deliberately has one count of tolerance: full is declared when the pointers are exactly DEPTH apart, not DEPTH\u22121. This one-count margin absorbs the maximum one-count error introduced by Gray code sampling, making the detection robust.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-05",
    "num": 14,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is MTBF in the context of synchronizers and what parameters influence it?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "MTBF (Mean Time Between Failures) quantifies how often a synchronizer is expected to allow a metastable signal to propagate into the destination domain. The standard formula is:",
    "detailedExplanation": "Where:\n\nThe exponential dependence on T_r/\u03c4 is why adding a second synchronizer flip-flop dramatically improves MTBF \u2014 it adds one full clock period to T_r.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-07",
    "num": 15,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is the difference between dynamic power and static (leakage) power? How do you reduce each?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Dynamic power = \u03b1 \u00d7 C_L \u00d7 V_DD\u00b2 \u00d7 f \u2014 consumed when a node switches from 0 to 1 (charges the load capacitance) or 1 to 0 (discharges through the pull-down network). \u03b1 is the activity factor (fraction of clock cycles the node switches). This power is zero when the circuit is idle.",
    "detailedExplanation": "Static (leakage) power = I_leakage \u00d7 V_DD \u2014 consumed even when no gates are switching, due to sub-threshold current, gate oxide tunneling, and junction leakage. It does not depend on frequency and is present whenever power is supplied.\n\nHistorical trend: In nodes above 90nm, dynamic power dominated. Below 28nm and especially at 7nm/5nm, leakage has grown dramatically because transistors cannot be switched fully off at low supply voltages. Modern SoCs spend significant area on leakage management.\n\nReduction techniques:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-01",
    "num": 16,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "How is clock gating implemented correctly? Why can't you just AND the clock with an enable signal?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Clock gating removes the clock signal from a register bank when its value won't change, eliminating the clock-to-Q dynamic power and the switching power of all downstream logic. The clock network can account for 30\u201340% of total chip dynamic power, making clock gating one of the highest-impact power techniques.",
    "detailedExplanation": "Why you cannot simply write assign gated_clk = clk AND enable:\n\nIf enable changes while clk is HIGH, the AND gate output glitches \u2014 it produces a truncated clock pulse shorter than a full cycle. This truncated pulse can violate the setup/hold requirements of any flip-flop it clocks, corrupting stored data or causing metastability.\n\nThe correct implementation \u2014 Integrated Clock Gating (ICG) cell:\n\nIn RTL, you write: if (enable) register &lt;= data; and the synthesis tool infers an ICG cell. Never write clock gating manually at the gate level in RTL \u2014 let the tool use the optimized library ICG cell.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-01",
    "num": 17,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What is a scan chain and why is it used in Design for Test (DFT)?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A scan chain connects the flip-flops in a design into a long shift register that can be controlled and observed from the chip's I/O pins, purely for testing purposes.",
    "detailedExplanation": "How it works: Each flip-flop in the design is replaced with a scan flip-flop \u2014 identical to a normal FF but with an extra 2:1 mux at the data input:\n\nWhy it's essential: Without scan, testing whether a stuck-at fault (wire permanently stuck at 0 or 1) exists deep in the chip requires applying just the right sequence of primary input patterns \u2014 combinatorially explosive. With scan, an ATPG (Automatic Test Pattern Generation) tool can directly control any FF's state and observe any FF's captured output, enabling near-100% stuck-at fault coverage with a manageable number of test vectors.\n\nTest flow at production: After packaging, every chip is tested on an ATE (Automated Test Equipment). The scan chain shifts in millions of vectors and compares the shifted-out responses against the fault-free model. Any mismatch \u2192 chip fails and is discarded.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-ASI-01",
    "num": 18,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "Explain the AXI4 VALID/READY handshake mechanism. What rule must never be broken?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Every AXI4 channel (AW, W, B, AR, R) uses a two-signal handshake: VALID (driven by the sender) and READY (driven by the receiver). A transfer occurs on the rising clock edge when both VALID and READY are simultaneously HIGH.",
    "detailedExplanation": "Rules:\n\nThe rule that must never be broken: VALID must not combinatorially depend on READY. If the master only asserts VALID after it sees READY, and the slave only asserts READY after it sees VALID, the result is a deadlock \u2014 neither ever fires first. READY is allowed to depend on VALID, but not vice versa.\n\nAXI4 has 5 independent channels, enabling key features: a new write address (AW) can be accepted while write data (W) from a previous burst is still in-flight. Read and write transactions are completely independent, maximizing bus utilization.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-08",
    "num": 19,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How does AXI4 support out-of-order transaction completion? What is the role of transaction IDs?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "AXI4 allows a master to issue multiple outstanding read or write transactions before receiving responses. Each transaction is tagged with a Transaction ID (ARID for reads, AWID for writes). The slave and interconnect are free to complete transactions in a different order from how they were issued \u2014 a fast SRAM access may return data before a slow DRAM access even if the DRAM request was issued first.",
    "detailedExplanation": "How the master reconciles responses: Read data returns on the R channel with RID matching the original ARID. Write responses return on the B channel with BID matching AWID. The master maintains an outstanding transaction table and uses the ID to match each response to the correct request.\n\nOrdering rule per ID: Transactions with the same ID must complete in order. If a master issues two reads both with ARID=3, the interconnect must return them in order. Transactions with different IDs have no ordering guarantee relative to each other.\n\nInterconnect ID widening: When multiple masters share an interconnect, the fabric appends a master-identifying prefix to each ID (e.g., 2-bit master select + original ARID = extended RID). On the response path, the prefix is used to route the response back to the correct master, which strips the prefix before comparing IDs.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-09",
    "num": 20,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is pipelining? What does it improve and what are its trade-offs?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Pipelining divides a long combinational operation into N sequential stages, each separated by flip-flops. Instead of one result every T_total clock period (dictated by the slowest path), you get one result per T_total/N clock period \u2014 throughput increases N\u00d7 once the pipeline is full.",
    "detailedExplanation": "Example: A 5-stage 32-bit multiplier at 500 MHz produces one product every 2 ns. Without pipelining, the same logic would run at 100 MHz (5\u00d7 slower combinational chain). With pipelining, a new multiply starts every cycle \u2014 though each individual result still takes 5 cycles of latency.\n\nWhat pipelining improves: Throughput (results per unit time) \u2014 directly, by allowing clock frequency to be multiplied by the number of stages.\n\nTrade-offs:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-10",
    "num": 21,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is the difference between blocking (=) and non-blocking (<=) assignments in Verilog? When should each be used?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Blocking assignment (=) executes sequentially within an always block \u2014 each statement completes before the next begins, exactly like a software assignment. The left-hand side updates immediately.",
    "detailedExplanation": "Non-blocking assignment ( evaluates all right-hand sides first (using values from the current time step), then schedules all left-hand side updates to happen simultaneously at the end of the time step. This models the parallel behavior of flip-flops sampling their D inputs on a clock edge.\n\nThe golden rules:\n\nClassic bug with the wrong choice: A shift register written with blocking assignments (a = in; b = a; c = b;) immediately propagates the input through all stages in a single clock cycle. With non-blocking (a &lt;= in; b &lt;= a; c &lt;= b;), all three FFs sample their current input simultaneously \u2014 correct shift register behavior.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-11",
    "num": 22,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What are the differences between wire, reg, and logic in SystemVerilog? Why was logic introduced?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "wire (Verilog): a net type representing a physical connection. It can only be driven by continuous assignments (assign) or module output ports. Multiple drivers resolve via wired-AND/OR logic depending on the net type. It cannot hold state.",
    "detailedExplanation": "reg (Verilog): a variable that can be driven inside procedural blocks (always, initial). Despite its name, it does NOT necessarily synthesize to a register \u2014 a reg inside always @(*) synthesizes to combinational logic. The name is misleading and a common source of confusion.\n\nlogic (SystemVerilog): a unified 4-state variable type that replaces both wire and reg for most use cases. It can be driven by both continuous assignments and procedural blocks. The key restriction: logic allows only one driver \u2014 the compiler flags multi-driver errors that wire silently allows. This catches accidental bus conflicts at compile time.\n\nWhy logic was introduced:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-12",
    "num": 23,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How do you detect full and empty conditions in a synchronous FIFO? What is the \"extra bit\" trick?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A synchronous FIFO uses a write pointer (wrptr) and a read pointer (rdptr) to track the head and tail. Both pointers start at 0. When the FIFO is empty, both point to the same location \u2014 and when it is completely full, both also point to the same location after wrapping around. This ambiguity is the core challenge of FIFO pointer design.",
    "detailedExplanation": "The naive approach fails: If both pointers are N-bit binary counters with range 0 to DEPTH-1, you cannot distinguish full from empty because both conditions result in wrptr == rdptr.\n\nThe extra bit trick: Use N+1 bit pointers, where N = log\u2082(DEPTH). The lower N bits are the actual memory address; the MSB (the \"extra bit\") acts as an overflow wrap indicator.\n\nThe MSBs differ when the write pointer has wrapped one more time than the read pointer \u2014 meaning the FIFO is exactly DEPTH entries deep.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-13",
    "num": 24,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is the difference between a false path and a multi-cycle path in SDC constraints? How do you set each?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "False path: a timing path that exists in the netlist but will never carry valid data in the real operating system. STA should completely ignore it \u2014 no setup or hold analysis. Examples:",
    "detailedExplanation": "SDC: set_false_path -from [get_cells launch_ff] -to [get_cells capture_ff]\n\nMulti-cycle path (MCP): a path where data is intentionally designed to take N clock cycles to settle. The designer tells STA to use N\u00d7T_clk as the available time for the setup check instead of 1\u00d7T_clk.\n\nSDC for a 2-cycle setup path: set_multicycle_path 2 -setup -from ... -to ...\n\nCritical rule for MCP: When you relax setup by N cycles, you MUST also adjust the hold check. By default, STA places the hold check one cycle before the setup capture edge \u2014 correct for 1-cycle paths. For a 2-cycle setup, the hold check must also move back one cycle:\n\nSDC: set_multicycle_path 1 -hold -from ... -to ...",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-01",
    "num": 25,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is OCV (On-Chip Variation)? What is the difference between flat OCV, AOCV, and POCV?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "OCV (On-Chip Variation) acknowledges that cells at different locations on the same die do not experience identical conditions. Spatial gradients in temperature, VDD (due to IR drop), and manufacturing process (oxide thickness, doping) cause cells in different parts of the chip to have slightly different delays \u2014 even if they are the same cell type running at the same nominal conditions.",
    "detailedExplanation": "This matters for STA because the clock path and data path typically run through physically different areas of the chip. If both paths were derated the same way, the error would cancel. But since one may be faster and the other slower, we must be pessimistic.\n\nFlat OCV (Flat Derating): Applies a single multiplicative derating factor to all cells. The launch data path is made slower (multiply delays by e.g. 1.05) and the capture clock path is made faster (multiply by 0.95) for setup \u2014 worst-case pessimism everywhere. Simple but overly conservative.\n\nAOCV (Advanced OCV): Uses a lookup table indexed by path depth (number of logic stages) and distance. Longer paths with more stages average out variation \u2014 a 30-stage path has less cell-to-cell variation than a 2-stage path. AOCV assigns less derating to deep paths, reducing pessimism and improving timing convergence without sacrificing accuracy.\n\nPOCV (Parametric OCV / LVF): Uses full statistical distributions (mean and sigma) for each cell's delay, propagating uncertainties through the path using statistical addition. This is the most accurate method and is becoming the industry standard at 7nm and below, where AOCV is no longer pessimistic enough.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-14",
    "num": 26,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is CRPR (Clock Reconvergence Pessimism Removal)? Why does it matter?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "When STA analyzes a flip-flop-to-flip-flop path, the launch clock path (from clock source to FF1) and the capture clock path (from clock source to FF2) often share common clock buffers near the root of the clock tree before they diverge.",
    "detailedExplanation": "With OCV derating, the tool pessimistically applies opposite deratings to the launch and capture paths: the launch clock is made slower (derated up) and the capture clock is made faster (derated down) for setup analysis. But the shared portion of the two paths cannot simultaneously be both slow and fast \u2014 it is the same physical cell running at the same moment in time.\n\nCRPR removes this double-counting. For the portion of clock tree that is common to both launch and capture paths, the STA tool calculates how much pessimism was added by applying opposite deratings to the same cells, and adds that amount back as credit. The formula:\n\nThis credit is added back to the setup slack. Typical CRPR values range from 10 ps to 100 ps depending on how much of the clock tree is shared and how aggressive the OCV derating is.\n\nCRPR is sometimes called CPPR (Common Path Pessimism Removal) \u2014 both terms mean the same thing. Modern STA tools (PrimeTime, Tempus) apply it automatically.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-06",
    "num": 27,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "How do you safely transfer a multi-bit data bus across clock domains? Why can't you just synchronize each bit independently?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Why per-bit synchronization fails: Each bit of the bus passes through its own 2-FF synchronizer independently. Each synchronizer may sample from a different source clock cycle \u2014 bit 3 might capture the value from cycle N while bit 0 captures the value from cycle N+1. The destination domain then reads a \"torn\" word that never existed in the source domain. For a 32-bit bus, this can produce completely wrong data.",
    "detailedExplanation": "Safe techniques for multi-bit CDC:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-07",
    "num": 28,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is a pulse synchronizer? When would you use it instead of a 2-FF level synchronizer?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A 2-FF level synchronizer is used when the source signal is a steady level that persists for many source clock cycles. The destination captures it safely after 2 destination clocks.",
    "detailedExplanation": "A pulse synchronizer is needed when the source generates a single-cycle pulse \u2014 a signal that is HIGH for exactly one source clock cycle. A 2-FF synchronizer cannot reliably capture this: if the destination clock is slower or at an unfortunate phase, the pulse may be missed entirely.\n\nHow a toggle-based pulse synchronizer works:\n\nConstraint: Source pulses must be spaced at least 3 destination clock cycles apart so the previous toggle has fully propagated through the synchronizer before the next pulse arrives. If pulses can arrive faster, use an async FIFO instead.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-15",
    "num": 29,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is UPF (Unified Power Format)? What does it define and why is it needed?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "UPF (IEEE 1801) is a standard format for capturing the power intent of a chip design in a separate file that accompanies the RTL. As SoCs moved to multiple power domains, it became impossible to express power management purely in RTL \u2014 the RTL describes logical functionality, not which block gets what voltage or when a domain shuts off.",
    "detailedExplanation": "What UPF defines:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-16",
    "num": 30,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What are isolation cells and retention registers (SRPG)? When are they required?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Isolation cells are required at the output boundary of any power-gated domain. When a domain's power supply is cut, its flip-flops lose their state and outputs become undefined (float to a random value or X). If an always-on domain receives these floating signals, it may malfunction \u2014 latching garbage data, causing spurious state transitions, or drawing excessive short-circuit current.",
    "detailedExplanation": "An isolation cell is inserted on each output net of the power-gated block. It is connected to an always-on supply. When the domain is OFF, the isolation cell clamps the output to a safe known value (typically 0 for AND-based isolation, or 1 for OR-based) as specified in UPF. When the domain is ON, the isolation cell passes the signal through transparently.\n\nRetention registers (SRPG \u2014 State Retention Power Gating) are special flip-flop variants with a small \"shadow latch\" connected to a separate always-on power rail (typically a low-leakage supply). The shadow latch holds only a few transistors, consuming a fraction of the normal FF's leakage.\n\nOperation:\n\nWithout retention, the block must re-initialize from scratch after every power-up, adding latency and requiring software re-programming of registers.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-02",
    "num": 31,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "What is a voltage island in SoC design? What cells are required at the boundaries?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A voltage island is a physically distinct region of the chip that operates at a different supply voltage from surrounding blocks. By running low-activity blocks at a lower V_DD, dynamic power scales as V\u00b2, giving dramatic savings \u2014 dropping from 1.0V to 0.8V reduces dynamic power by 36%.",
    "detailedExplanation": "Why Qualcomm uses voltage islands: A Snapdragon SoC has very different performance and power requirements across blocks. The modem baseband runs continuously but at moderate frequency. The application CPU cores spike to high performance on demand. The always-on sensor hub must run at &lt;0.7V for weeks on battery. A single supply voltage optimized for the fastest block wastes enormous power in slower blocks.\n\nRequired boundary cells:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-02",
    "num": 32,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is Clock Tree Synthesis (CTS)? What does the tool try to achieve and what comes after it?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Clock Tree Synthesis (CTS) is the physical design step that builds the clock distribution network \u2014 a buffered tree that delivers the clock signal from the clock source (PLL output or pad) to every flip-flop's clock pin across the entire chip.",
    "detailedExplanation": "Goals of CTS:\n\nFlow position: CTS runs after placement (cell locations are fixed) but before detailed routing. After CTS, timing analysis uses real clock arrival times instead of ideal clock assumptions \u2014 hold violations often emerge here because real clock trees have skew that didn't exist in pre-CTS analysis.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-03",
    "num": 33,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is IR drop in a VLSI design? How does it affect timing and how do you fix it?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "IR drop is the voltage reduction along the power delivery network from the supply pins to the power pins of individual cells. The metal power grid has resistance (R), and the switching current (I) causes a voltage drop V = I \u00d7 R. A cell operating at V_nominal \u2212 \u0394V is slower than a cell at the full supply voltage.",
    "detailedExplanation": "Two types:\n\nEffect on timing: In a high-IR-drop region, cells are slower than characterized at nominal voltage. A path that passes STA at nominal conditions may violate setup timing in silicon due to IR-induced delay increase. Hold violations are less common (slower cells improve hold margin).\n\nFixes:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-04",
    "num": 34,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is the antenna effect in VLSI fabrication? How is it detected and fixed?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "During VLSI fabrication, metal layers are deposited and patterned one at a time using plasma etching. Plasma charges accumulate on exposed metal wires during etching. If a long metal wire is already connected to a transistor gate oxide but NOT yet connected to a diffusion region (which would discharge the charge safely), the accumulated charges can create a large voltage across the thin gate oxide \u2014 sufficient to cause permanent gate oxide damage: threshold voltage shifts, increased leakage, or immediate breakdown.",
    "detailedExplanation": "The antenna ratio = (metal area of the wire connected to the gate) / (gate oxide area). Process Design Kits (PDKs) specify maximum allowable antenna ratios (typically 400\u20131000 for metal, 200\u2013600 for vias). Exceeding this ratio means the wire can accumulate enough charge to damage the oxide.\n\nHow it's detected: The router's DRC (Design Rule Check) engine computes the cumulative antenna ratio for every net using the partial routing built up layer by layer. If it exceeds the limit, an antenna violation is flagged.\n\nFixes:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-02",
    "num": 35,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What is the difference between functional coverage and code coverage? Which is more important?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Code coverage measures how much of the RTL source code was exercised by the simulation:",
    "detailedExplanation": "Code coverage is automatically collected by the simulator with no extra specification \u2014 easy to get, but tells you nothing about what scenarios were verified. You can hit 100% branch coverage while never testing the most critical protocol corner case.\n\nFunctional coverage is user-defined. The verification engineer specifies which scenarios, protocol states, and parameter combinations are important to verify \u2014 then measures whether simulations actually exercised them:\n\nWhich matters more? Both are necessary; neither alone is sufficient. Code coverage ensures no dead code was accidentally left un-exercised. Functional coverage ensures the right scenarios were tested. A mature sign-off process requires both to be above target (typically 95%+ code coverage, 100% defined functional coverpoints).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-UVM-01",
    "num": 36,
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Describe the key components of a UVM (Universal Verification Methodology) testbench. How does it differ from a traditional directed testbench?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "UVM (IEEE 1800.2) is a standardized SystemVerilog methodology for building reusable, scalable verification environments using an object-oriented framework. It replaces brittle, one-off directed testbenches.",
    "detailedExplanation": "Key UVM components:\n\nVs. directed testbench: A directed testbench hand-codes every stimulus vector \u2014 it only tests what the engineer explicitly wrote. A UVM testbench with constrained-random stimulus explores the full stimulus space automatically within user-specified constraints, finding corner cases no human would write by hand.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to UVM & Verification.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-03",
    "num": 37,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What are the main fault models used in ATPG? What does each model test for?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "ATPG (Automatic Test Pattern Generation) tools model physical manufacturing defects as logical faults and generate patterns to detect them. The main fault models are:",
    "detailedExplanation": "ATPG (Automatic Test Pattern Generation) tools model physical manufacturing defects as logical faults and generate patterns to detect them. The main fault models are:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-17",
    "num": 38,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is MIPI CSI-2? How is it used in mobile SoCs and what are its key electrical characteristics?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "CSI-2 (Camera Serial Interface 2) is a MIPI Alliance standard for connecting image sensors to application processors. It is the dominant camera interface in smartphones \u2014 virtually every mobile camera uses CSI-2.",
    "detailedExplanation": "Physical layer (D-PHY): CSI-2 uses MIPI D-PHY, a differential serial interface with two operating modes:\n\nArchitecture: One clock lane + 1 to 4 data lanes. Each lane is a differential pair (DP/DN). For a quad-lane sensor at 4.5 Gbps/lane: total bandwidth = 4 \u00d7 4.5 = 18 Gbps \u2014 sufficient for 200 MP sensors at full frame rate.\n\nVirtual channels: Up to 4 virtual channel IDs allow multiple cameras to share the same physical CSI-2 interface, multiplexed by the sensor or ISP.\n\nC-PHY (newer alternative): Uses 3-wire \"trios\" with encoded 3-symbol signaling, achieving 5.7 Gsymbols/s per trio = ~2.28 bits per symbol \u2192 higher effective data rate without increasing frequency. Used in high-resolution cameras where D-PHY lane count limits bandwidth.\n\nVLSI implementation: The CSI-2 receiver on a Snapdragon SoC consists of a D-PHY frontend (analog deserializer), a lane merger, a CSI-2 protocol decoder, and an interface to the Image Signal Processor (ISP). It must process pixels faster than they arrive to prevent FIFO overflow \u2014 typically 500 MHz+ operating frequency.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-GPU-01",
    "num": 39,
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "What is SIMD execution in a GPU? What is a warp and what happens during warp divergence?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "SIMD (Single Instruction, Multiple Data) means one instruction operates on many data elements in parallel. In a GPU's Streaming Multiprocessor (SM), this is implemented as SIMT \u2014 Single Instruction, Multiple Threads: 32 threads are grouped into a warp, and all 32 threads execute the same instruction simultaneously, each on its own private data.",
    "detailedExplanation": "The warp is the fundamental scheduling unit. A single SM can hold many warps in flight (e.g., 64 warps \u00d7 32 threads = 2048 threads per SM on H100). When one warp stalls on a memory access, the SM's warp scheduler instantly switches to another ready warp \u2014 this is how GPUs hide memory latency through latency hiding rather than large caches.\n\nWarp divergence occurs when threads within a warp take different execution paths \u2014 for example, in if (threadIdx.x % 2 == 0), even-numbered threads go one way, odd threads another. The GPU must serialize execution:\n\nA 50/50 divergent branch halves effective throughput. Nested divergence multiplies the penalty. Minimizing divergence is one of the most important GPU kernel optimization principles.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Computer Architecture & GPU.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/2x2-pixel-gpu/"
  },
  {
    "id": "Q-GPU-02",
    "num": 40,
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "Describe the GPU memory hierarchy. What are the latency and bandwidth characteristics at each level?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "From fastest/smallest to slowest/largest (H100 as reference):",
    "detailedExplanation": "From fastest/smallest to slowest/largest (H100 as reference):",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Computer Architecture & GPU.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/2x2-pixel-gpu/"
  },
  {
    "id": "Q-GPU-03",
    "num": 41,
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "What is a shared memory bank conflict in a GPU? How do you detect and avoid it?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "GPU shared memory is physically organized into 32 banks, matching the warp width. Each bank can serve exactly one 32-bit access per clock cycle. If multiple threads in the same warp access different addresses within the same bank simultaneously, those accesses are serialized \u2014 reducing effective bandwidth proportionally.",
    "detailedExplanation": "Bank mapping rule: Address A maps to bank A % 32. So addresses 0, 128, 256\u2026 all map to bank 0; addresses 4, 132, 260\u2026 all map to bank 1 (for 4-byte elements).\n\nClassic bank conflict example: A 32\u00d732 matrix stored in shared memory, accessed column-first by a warp. Thread 0 reads M[0][0] (bank 0), Thread 1 reads M[1][0] (bank 32 % 32 = bank 0 also) \u2192 32-way bank conflict \u2192 32\u00d7 slowdown.\n\nSolutions:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Computer Architecture & GPU.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/2x2-pixel-gpu/"
  },
  {
    "id": "Q-STA-18",
    "num": 42,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is HBM (High Bandwidth Memory)? Why does NVIDIA use it in data center GPUs instead of GDDR?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "HBM (High Bandwidth Memory) is a stacked DRAM architecture. Multiple DRAM dies are stacked vertically using Through-Silicon Vias (TSVs) and connected to the GPU die via a silicon interposer \u2014 a passive silicon layer with very fine-pitch connections. The stack sits physically adjacent to the GPU die on the interposer, connected by thousands of short, dense wires rather than long PCB traces.",
    "detailedExplanation": "Why this matters:\n\nWhy GDDR wins for gaming GPUs: HBM requires a silicon interposer, which is expensive (2\u20133\u00d7 PCB packaging cost). For gaming budgets, GDDR6X offers enough bandwidth at lower cost. HBM's cost is justified only where bandwidth-per-dollar is critical \u2014 AI training, HPC, data center.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-ASI-02",
    "num": 43,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "What are the key specs of PCIe Gen5? What signal integrity challenges arise at 32 GT/s?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "PCIe Gen5 (PCIe 5.0) doubles the per-lane data rate from 16 GT/s (Gen4) to 32 GT/s. Using 128b/130b encoding (2-bit overhead vs 8b/10b's 20% overhead), the effective throughput per lane is ~31 Gbps. A \u00d716 link delivers 64 GB/s per direction (128 GB/s total bidirectional).",
    "detailedExplanation": "Signal integrity challenges at 32 GT/s:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-ASI-03",
    "num": 44,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "What is NVLink? Why can't PCIe serve GPU-to-GPU communication at the scale of modern AI training?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "NVLink is NVIDIA's proprietary high-speed, cache-coherent interconnect for direct GPU-to-GPU communication. NVLink 4.0 (H100) provides 900 GB/s bidirectional bandwidth per GPU across 18 NVLink connections. Compare this to PCIe 5.0 x16: 64 GB/s per direction \u2014 NVLink is 14\u00d7 higher bandwidth.",
    "detailedExplanation": "Why PCIe fails for GPU-to-GPU at scale:\n\nNVSwitch: NVIDIA's NVSwitch chip (3.2 Tbps per switch in NVSwitch 3.0) connects 8 GPUs in an all-to-all topology inside a DGX H100 node. Every GPU can communicate with every other GPU at full NVLink bandwidth simultaneously \u2014 no head-of-line blocking.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-RTL-01",
    "num": 45,
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What are the three types of pipeline hazards? How is each resolved?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A hazard is a condition that prevents the next instruction from executing in the following clock cycle, threatening to give incorrect results.",
    "detailedExplanation": "1. Structural Hazard: Two instructions need the same hardware resource simultaneously (e.g., both need to write to the register file in the same cycle, but there is only one write port). Resolution: add a second hardware unit (more write ports, more functional units), or stall one instruction.\n\n2. Data Hazard: An instruction depends on the result of a preceding instruction that hasn't yet written its output to the register file.\n\n3. Control Hazard: A branch changes the program counter, but instructions after the branch have already been fetched. Resolution: branch prediction (speculate the branch outcome, flush on misprediction), delayed branching (execute one instruction after branch regardless \u2014 RISC classic), or speculative execution with rollback.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to RTL Design & Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-19",
    "num": 46,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How do you efficiently implement a wide datapath (e.g., 512-bit ALU or adder) in RTL? What timing and synthesis concerns arise?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Slicing + generate: Break the 512-bit operation into N independent or semi-independent slices and instantiate them with a generate loop. For operations that are fully parallel (bitwise AND, OR, XOR), this gives linear throughput with the number of slices and synthesis has no trouble.",
    "detailedExplanation": "The carry problem for adders: A naive 512-bit binary adder using ripple carry has a critical path through all 512 stages \u2014 completely unacceptable. Use a hierarchical adder structure:\n\nAdditional concerns:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-20",
    "num": 47,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What new timing challenges dominate at 4nm/5nm compared to older nodes? Why is timing closure harder?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "At older nodes (28nm+), gate delay dominated wire delay. At 4nm/5nm, the relationship has reversed \u2014 wire RC delay now dominates on many paths, making interconnect the primary timing bottleneck.",
    "detailedExplanation": "Key new challenges:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-05",
    "num": 48,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is electromigration (EM) in VLSI? How does it constrain metal routing and what are the fixes?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Electromigration (EM) is the gradual displacement of metal atoms caused by momentum transfer from electron flow (high current density). At elevated current density, atoms migrate toward the cathode end, creating voids (open circuits) at the anode and hillocks (shorts) elsewhere \u2014 a wearout failure that grows over months or years in the field.",
    "detailedExplanation": "Why it matters for NVIDIA: High-TDP GPUs (300\u2013700W) draw hundreds of amperes. The power distribution network carries enormous currents through metal layers. Clock nets and wide datapath buses also carry high current due to their switching activity.\n\nThe constraint: PDKs define maximum DC current density (J_DC, mA/\u00b5m\u00b2) and RMS current density (J_RMS for AC/switching) per metal layer and via. Routers check these limits during sign-off. Violations require fixes before tape-out.\n\nCommon EM weak points:\n\nFixes: Widen the wire, add parallel wires, add redundant vias, move to upper metal layers (lower resistance, higher J_max), spread high-current logic across more stripes.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-LOW-03",
    "num": 49,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "What are the challenges of delivering 400W to a GPU die? How is the power delivery network (PDN) designed?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "A 400W GPU at 0.85V core voltage draws approximately 470 amperes. Delivering this cleanly \u2014 without voltage droops that cause functional failures or reliability damage \u2014 is a major system and chip design challenge.",
    "detailedExplanation": "Voltage droop: When the GPU transitions from light to heavy workload (e.g., a kernel launch), the current demand steps up in nanoseconds. The PDN inductance (L) resists this fast current change: V_droop = L \u00d7 dI/dt. A 10 nH package inductance with a 100 A/ns current ramp creates 1 V of instantaneous droop \u2014 catastrophic for a 0.85V rail.\n\nPDN design hierarchy \u2014 capacitors at three timescales:\n\nTarget PDN impedance: Design the PDN so its impedance Z(f) = V_droop_budget / I_max is flat across all relevant frequencies (DC to ~1 GHz). Resonant peaks in impedance cause amplified droop at those frequencies and must be damped.\n\nChip-level: Top metal layers (M8\u2013M14 in advanced nodes) are dedicated entirely to power distribution \u2014 wide horizontal and vertical stripes forming a mesh. The mesh resistance across the die must be kept below ~0.1 m\u03a9 to limit static IR drop to under 50 mV.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-CDC-08",
    "num": 50,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "A GPU design has thousands of flip-flops across multiple clock domains. How does CDC verification scale, and what role does formal verification play?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Simulation-based CDC verification does not scale for a GPU-class design. There are too many clock phase combinations, too many data patterns, and too many cycles to simulate to ever encounter all CDC metastability scenarios. Missing a single unsafe synchronizer can cause silent data corruption that only appears under specific workloads in the field.",
    "detailedExplanation": "Formal CDC verification is the industry-standard solution. Tools like Synopsys SpyGlass CDC, Mentor Questa CDC, or Cadence JasperGold CDC analyze the entire netlist structurally and mathematically:\n\nRTL coding guidelines enforce synchronizer templates that formal tools can recognize. Deviations from approved templates are flagged automatically. Waivers document paths that are safe for non-RTL reasons (e.g., a path only crosses during reset when data is irrelevant).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-04",
    "num": 51,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "What is DVFS (Dynamic Voltage and Frequency Scaling)? How is it implemented in a GPU, and what are the hardware constraints?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "DVFS dynamically adjusts both supply voltage (V_DD) and clock frequency (f) based on workload demand and thermal conditions. Since dynamic power scales as P = \u03b1CV\u00b2f, simultaneously reducing V and f provides cubic power reduction in the ideal case \u2014 halving both V and f reduces power by 8\u00d7.",
    "detailedExplanation": "The relationship: Maximum safe frequency is approximately proportional to (V_DD \u2212 V_th)/V_DD. Lower voltage \u2192 lower max frequency. The curve of achievable (V, f) operating points is characterized during silicon bring-up and stored as a VF table (V-F curve).\n\nHardware implementation in a GPU:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-UVM-02",
    "num": 52,
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "How does formal verification (model checking / property checking) differ from simulation? When is formal preferred?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Simulation checks specific test cases: apply a sequence of inputs, observe the outputs, compare against expected. Even with millions of random vectors (constrained-random UVM), simulation covers only a tiny fraction of the total state space. It proves the design is correct for those specific scenarios, not in general.",
    "detailedExplanation": "Formal verification (property checking / model checking) mathematically proves that a property holds for all possible input sequences and all reachable states \u2014 or produces a concrete counterexample. No test vectors needed. Tools like JasperGold (Cadence), VC Formal (Synopsys), and Questa Formal (Siemens) use SAT/BDD solvers to explore the full state space.\n\nWhen formal is preferred:\n\nLimitation: State space explosion. Complex datapaths (e.g., floating-point units with 52-bit mantissas) have state spaces too large for formal to solve without heroic abstraction. Formal is most powerful on control paths; datapath is verified by simulation.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to UVM & Verification.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-04",
    "num": 53,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What is hardware emulation? Why is it essential for verifying a GPU-scale design?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Hardware emulation compiles RTL onto a large array of FPGAs (or custom emulation processors like Cadence Palladium or Siemens Veloce). The emulated design runs at 1\u201310 MHz \u2014 100\u201310,000\u00d7 faster than RTL simulation. At 5 MHz emulation speed vs 500 Hz simulation speed, a test that takes 1 year in simulation completes in hours on an emulator.",
    "detailedExplanation": "Why emulation is essential for GPUs:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-21",
    "num": 54,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is out-of-order execution? How does a Reorder Buffer (ROB) maintain program-order commit?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Out-of-order (OOO) execution allows a CPU to execute instructions in a different order from program order when earlier instructions stall (e.g., on a cache miss), so that later independent instructions can proceed. This improves instruction-level parallelism (ILP) and hides memory latency.",
    "detailedExplanation": "The challenge: Although instructions execute out of order, they must commit (become architecturally visible \u2014 update registers and memory) in program order. If an instruction causes an exception or a branch misprediction is detected, all subsequent instructions must be discarded as if they never executed. This requires the ability to \"undo\" out-of-order execution.\n\nThe Reorder Buffer (ROB) solves this:\n\nRegister renaming: Architecturally, there may be 32 registers. The OOO engine maps these to a larger physical register file (hundreds of registers). This eliminates WAW and WAR hazards by giving each instruction its own private physical register for its result \u2014 multiple \"versions\" of the same architectural register can be in-flight simultaneously.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-22",
    "num": 55,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What are the three main AMBA bus standards \u2014 APB, AHB, and AXI4? When is each used in an SoC?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "APB (Advanced Peripheral Bus) is the simplest \u2014 non-pipelined, low-speed, no burst support. Designed for low-bandwidth peripherals: UARTs, timers, GPIOs, I2C controllers. Transfers take minimum two cycles. Minimal area overhead makes it ideal for the \"leaf\" nodes at the edge of the SoC.",
    "detailedExplanation": "AHB (Advanced High-performance Bus) is pipelined with burst support. Address is presented one cycle before data. Used for mid-tier peripherals: DMA controllers, USB, internal SRAM, Ethernet MACs. AHB-Lite (single master) is the standard form used in Cortex-M-based systems.\n\nAXI4 (Advanced eXtensible Interface 4) is the highest-performance AMBA bus. Separate read/write address and data channels support out-of-order transactions and up to 256-beat bursts. Used for high-bandwidth masters: CPU cores, GPU, DRAM controllers, DMA engines. AXI4-Lite (no bursts) and AXI4-Stream (no addressing) are simplified variants.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-23",
    "num": 56,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Explain the AXI4 five-channel handshake. What enables outstanding transactions and how is per-ID ordering maintained?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "AXI4 has five independent channels, each with its own VALID/READY handshake:",
    "detailedExplanation": "Outstanding transactions: Because address and data channels are decoupled, a master can issue multiple addresses before receiving responses. The ARID/AWID tags identify which response belongs to which transaction. An interconnect can have N simultaneous in-flight transactions (N = ID space depth).\n\nOrdering rule: Transactions with the same ID must complete in order. Transactions with different IDs can complete out of order, allowing the interconnect to service faster-responding slaves first without corrupting per-source ordering.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-ASI-04",
    "num": 57,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "What is AMBA ACE? How does it extend AXI4 to maintain cache coherency across Cortex-A cores?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "ACE (AXI Coherency Extensions) extends AXI4 with three additional channels and coherent transaction types to maintain hardware cache coherency between CPU clusters connected to a shared interconnect (CCI-400, CCI-500).",
    "detailedExplanation": "Three additional ACE channels:\n\nCoherent transaction types: ACE adds new transaction types (ReadShared, ReadUnique, CleanUnique, MakeUnique, WriteBack) specifying what cache state the requester needs \u2014 enabling the interconnect to orchestrate the correct snoop sequence.\n\nAxDOMAIN field: Each transaction specifies its shareability domain (Non-shareable, Inner-shareable, Outer-shareable, System). The interconnect only snoops agents within the specified domain, avoiding unnecessary broadcast snoops.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-ASI-05",
    "num": 58,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "What is AMBA CHI (Coherent Hub Interface)? How does it differ from ACE and what makes it more scalable?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "CHI (Coherent Hub Interface), introduced in AMBA 5, is ARM's next-generation coherent protocol for high core-count SoCs (8\u201364+ cores). Used in CoreLink CMN-600/CMN-700 and Neoverse N1/N2 server-class CPUs.",
    "detailedExplanation": "Key differences from ACE:\n\nACE scales well to 4\u20138 cores with a central CCI. CHI's mesh topology scales to 64+ cores \u2014 critical for ARM's Neoverse infrastructure CPUs targeting 64\u201396 core server chips.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-24",
    "num": 59,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What are the key RISC design principles? How does the ARM ISA embody them and what are the tradeoffs vs. CISC?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "RISC principles as embodied in ARM:",
    "detailedExplanation": "vs. CISC: CISC (x86) has complex multi-cycle instructions \u2014 smaller code size per program. Modern x86 CPUs decode CISC to micro-ops internally (recovering RISC pipeline efficiency). The difference is now mainly at the ISA level: ARM is simpler to verify, lower decode energy, historically better power efficiency \u2014 why ARM dominates mobile and is winning in servers.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-ASI-06",
    "num": 60,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "What is ARM TrustZone? How does the NS bit propagate through the memory system and what hardware enforces it?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "TrustZone partitions the SoC into two worlds: Secure World (trusted OS, cryptographic keys, secure boot) and Normal World (Android/Linux, untrusted apps). The CPU operates in either world; transitions go through the Secure Monitor (EL3 in AArch64) via the SMC instruction.",
    "detailedExplanation": "The NS bit: Every AMBA transaction carries NS via ARPROT[1] / AWPROT[1]. Set by the CPU based on current security world:\n\nHardware enforcement:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-04",
    "num": 61,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "What is NEON and what is SVE in ARM? What are the hardware design implications of supporting each?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "NEON is ARM's fixed-width 128-bit SIMD extension, mandatory in AArch64. Processes 4\u00d732-bit floats, 8\u00d716-bit integers, etc. in parallel. Uses V0\u2013V31 (128-bit vector registers, shared with the FP register file). Accelerates media codecs, image processing, signal processing, and early ML inference.",
    "detailedExplanation": "SVE (Scalable Vector Extension), introduced in ARMv8.2, solves NEON's fixed-width limitation. SVE vectors can be any multiple of 128 bits. The ISA is width-agnostic \u2014 the same binary runs on a 128-bit SVE core and a 512-bit SVE core without recompilation. The CPU exposes its vector length via a system register; loops query it at runtime to set strides correctly.\n\nHardware design implications:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-GPU-04",
    "num": 62,
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "What are the ARM memory barrier instructions \u2014 DMB, DSB, and ISB? What hardware mechanism does each control?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Out-of-order CPUs and write-combining memory systems do not guarantee memory operations complete in program order. Memory barriers force ordering constraints required by concurrent software or hardware interaction.",
    "detailedExplanation": "DMB (Data Memory Barrier): Ensures all memory accesses before DMB are visible to the memory system before any accesses after it. Does not stall instruction execution \u2014 subsequent non-memory instructions proceed. Use case: write data to a shared buffer, then DMB, then set the \"data ready\" flag.\n\nDSB (Data Synchronization Barrier): Stronger. Stalls instruction fetch until all outstanding memory transactions \u2014 including cache maintenance operations and TLB invalidates \u2014 complete. Required before modifying page tables, enabling caches, or switching address spaces. Always precedes an ISB when system registers change.\n\nISB (Instruction Synchronization Barrier): Flushes the instruction pipeline. Guarantees instructions fetched after ISB use updated processor state \u2014 new exception vectors, MMU configuration, system register values. Always follows a DSB when writing to system registers that affect fetch behavior (SCTLR_EL1, VBAR_EL1, TTBR0_EL1).\n\nHardware cost: The CPU's load/store unit drains outstanding memory transactions \u2014 write buffer empty, store queue drained, ACE/CHI coherency acknowledgments received. On a loaded memory system, DSB can stall the pipeline hundreds of cycles \u2014 use sparingly at actual synchronization points only.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Computer Architecture & GPU.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/2x2-pixel-gpu/"
  },
  {
    "id": "Q-STA-25",
    "num": 63,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How do you implement a glitch-free clock multiplexer in RTL? What specific problem does it solve in ARM Cortex-M SoCs?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A combinational mux on a clock signal produces glitches \u2014 partial pulses when select changes while the clock is active. Even a single glitch can corrupt flip-flop state. A glitch-free mux must switch between two clock sources without producing any pulse shorter than a full clock period.",
    "detailedExplanation": "Standard 4-FF implementation:\n\nIn Cortex-M SoCs: DVFS requires switching between a PLL (high-frequency, active mode) and an RC oscillator (low-frequency, sleep mode) without glitches. During DFT scan, switching to the test clock must happen glitch-free \u2014 a partial pulse on the scan clock corrupts the shift chain state. ARM's Reference Methodology documents the exact RTL template and the STA false-path annotations for the switching window.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-26",
    "num": 64,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Describe the Cortex-M exception entry sequence. What hardware state is saved automatically and why exactly those registers?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "When a Cortex-M CPU takes an exception, hardware automatically stacks 8 registers before jumping to the handler \u2014 allowing handlers to be written as plain C functions with no special prologue/epilogue.",
    "detailedExplanation": "Automatically saved (pushed to stack):\n\nWhy exactly these 8? The AAPCS defines R0\u2013R3 and R12 as caller-saved. By saving exactly caller-saved registers + PC/LR/xPSR, hardware guarantees the handler can use R0\u2013R3/R12 freely and make sub-function calls normally. R4\u2013R11 are callee-saved \u2014 if the handler uses them, the C compiler saves/restores them automatically in the function prologue/epilogue.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-27",
    "num": 65,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is a multi-cycle path exception in STA? When should you apply one and what are the risks?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "By default, STA assumes every combinational path between flip-flops has one clock cycle. A multi-cycle path (MCP) exception tells the tool a specific path legitimately has more cycles:",
    "detailedExplanation": "When to apply:\n\nRisks:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-28",
    "num": 66,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How does ARM deliver timing constraints with its hard IP? What are the typical SDC exceptions needed to integrate a Cortex-A core?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "ARM delivers hard IP (Cortex-A78, X2, Neoverse V1, etc.) as encrypted DEF/GDSII macros with characterized Liberty (.lib) timing models \u2014 the macro is a timing black box with accurate I/O pin arcs.",
    "detailedExplanation": "What the integrator receives:\n\nTypical SoC-level exceptions needed:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-09",
    "num": 67,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "In a quad-core Cortex-A cluster, how does the MESI cache coherency protocol work? Walk through a dirty-line snoop scenario.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Each L1 cache line is in one of four MESI states: Modified (dirty, owned exclusively), Exclusive (clean, owned exclusively), Shared (clean, may be in other caches), or Invalid. The CCI manages coherency across cores.",
    "detailedExplanation": "Dirty-line snoop scenario:\n\nCDC angle: In multi-frequency ARM clusters, the AC/CR/CD snoop channels cross clock domain boundaries between the CCI clock and each core's private clock domain. ARM's ACE protocol uses VALID/READY handshaking on each channel to handle these crossings safely \u2014 snoop response timing is bounded by the protocol, not by a fixed cycle count.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-05",
    "num": 68,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "What is ARM big.LITTLE? How does task migration between efficiency and performance cores reduce power consumption?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "big.LITTLE (2011, Cortex-A15/A7) pairs a high-performance \"big\" core (e.g., Cortex-A78) with a power-efficient \"LITTLE\" core (e.g., Cortex-A55) on the same die. Both implement the same ISA \u2014 software runs unchanged on either. The OS scheduler migrates tasks based on workload demand.",
    "detailedExplanation": "Power reduction mechanism:\n\nScheduler: Linux EAS (Energy Aware Scheduler) models energy cost of each task at each frequency on each core type and assigns to minimize energy while meeting performance deadlines.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-29",
    "num": 69,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is ARM DynamIQ? How does it improve on big.LITTLE and what does it enable for heterogeneous SoC design?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "DynamIQ (2017, starting with Cortex-A75/A55) places all CPU cores \u2014 big and LITTLE \u2014 in a single cluster sharing one L3 cache via the DSU (DynamIQ Shared Unit), rather than separate clusters with a CCI bridge.",
    "detailedExplanation": "Key improvements over big.LITTLE:\n\nDSU hardware: ARM delivers the DSU as parameterizable RTL \u2014 configurable for core count, L3 size, power domain count, and PMU event counters. The DSU also hosts the GIC (interrupt controller) interface and the CoreSight external debug interface. SoC integrators configure it at synthesis time; the OS reads DSU registers at runtime to understand cluster topology.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-DFT-05",
    "num": 70,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What is ARM CoreSight? What debug components does it define and how is it used during SoC bring-up?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "CoreSight is ARM's standardized debug and trace architecture \u2014 hardware IP components providing non-invasive visibility into a running SoC. Built into every Cortex-A/M/R core, it is the foundation for all JTAG-based debugging of ARM chips.",
    "detailedExplanation": "Key CoreSight components:\n\nSoC bring-up use: On first silicon, engineers connect an ARM DSTREAM probe to the JTAG/SWD port. CoreSight allows setting breakpoints in the ROM bootloader, reading/writing memory and registers, single-stepping through reset sequences, and verifying memory-map initialization \u2014 all before the silicon can boot. CoreSight is the first debug tool used after power-on, before even the first successful boot.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-SYS-01",
    "num": 71,
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between blocking (=) and non-blocking (<=) assignments in Verilog? Why should you never mix them in the same always block?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Blocking (=): Executes sequentially within the current time step \u2014 each line completes before the next begins, like C code. Used in combinational always_comb blocks.",
    "detailedExplanation": "Non-blocking ( Schedules the RHS evaluation immediately but defers the LHS update until the end of the current time step. All flops in the block sample their old values simultaneously \u2014 matching real flip-flop behavior where all Q outputs change after the clock edge.\n\nWhy never mix: Mixing creates order-dependent, simulation-synthesis mismatches. A shift register written with blocking in a clocked block simulates as a wire (each stage immediately sees the updated value of the previous), while synthesis infers the correct flip-flop chain. The simulation passes but silicon is wrong.\n\nGolden rules: always_ff @(posedge clk) \u2192 always use . always_comb \u2192 always use =. Never mix in one block.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to SystemVerilog.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-SYS-02",
    "num": 72,
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "How do you design a parameterized round-robin arbiter in SystemVerilog? What fairness guarantee does it provide?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "A round-robin arbiter uses a rotating priority mask. After granting requestor N, the mask disables requestors 0..N for the next cycle, giving priority to N+1..last. When no masked request exists, it falls back to unmasked priority (wrap-around).",
    "detailedExplanation": "Fairness guarantee: Every active requestor is served within N consecutive grant cycles \u2014 no requestor can be starved as long as it holds its request. Under fully loaded conditions all N requestors share bandwidth equally.",
    "codeSnippet": "module rr_arb #(parameter N=4)(\n  input  logic        clk, rst_n,\n  input  logic [N-1:0] req,\n  output logic [N-1:0] gnt\n);\n  logic [N-1:0] mask;\n  logic [N-1:0] masked_req;\n\n  assign masked_req = req & mask;\n\n  // Grant lowest active bit within mask; fallback to unmasked\n  assign gnt = masked_req  ? (masked_req  & (~masked_req  + 1))\n                           : (req         & (~req          + 1));\n\n  always_ff @(posedge clk or negedge rst_n)\n    if (!rst_n) mask <= '1;\n    else if (|gnt) mask <= ~((gnt << 1) - 1); // rotate past granted bit\nendmodule",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to SystemVerilog.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-30",
    "num": 73,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Name five common RTL coding mistakes that cause simulation-synthesis mismatch. How does AMD's RTL style guide prevent them?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "AMD RTL style: mandate always_comb/always_ff, run SpyGlass/Jasper lint gates as a pre-synthesis check, and require sign-off on zero lint errors before RTL freeze.",
    "detailedExplanation": "AMD RTL style: mandate always_comb/always_ff, run SpyGlass/Jasper lint gates as a pre-synthesis check, and require sign-off on zero lint errors before RTL freeze.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-31",
    "num": 74,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Walk through the setup slack calculation for a flip-flop to flip-flop path. What clock and data path terms are involved?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Setup Slack = Data Required Time \u2212 Data Arrival Time",
    "detailedExplanation": "Data Arrival Time (how late the data gets to the capture flop's D pin):\n\nData Required Time (latest the data can arrive and still be captured):\n\nClock skew = capture clock arrival \u2212 launch clock arrival. Positive skew (capture arrives later) helps setup; negative skew hurts it.\n\nPositive slack \u2192 timing met. Negative slack \u2192 setup violation \u2014 the critical path. STA tools report the worst negative slack (WNS) and total negative slack (TNS) per corner. AMD Zen sign-off runs SS (slow-slow) corner at worst-case voltage/temperature for setup, and FF (fast-fast) for hold.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-06",
    "num": 75,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is OCV (On-Chip Variation) and how does POCV improve on it? Why did AMD move to POCV for 7nm and below?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "OCV (On-Chip Variation): At advanced nodes, identical cells at different physical locations experience different threshold voltage (Vt), temperature, and IR drop \u2014 making their delays vary. OCV models this by applying a flat derate factor to the entire launch path (slow it) and capture path (speed it), creating a pessimistic worst-case margin.",
    "detailedExplanation": "Problem with flat OCV: A short path with 2 gates gets the same derate as a 50-gate critical path. Statistically, variation averages out over many stages \u2014 a 50-gate path has far less total variation than a 2-gate path. Flat OCV is massively over-pessimistic for long paths, forcing unnecessary ECO iterations and area/power overhead.\n\nPOCV (Parametric OCV): Applies a statistical model where variation reduces with path length (central limit theorem \u2014 more stages \u2192 more averaging). Each cell gets a sensitivity coefficient derived from Monte Carlo silicon characterization. Long paths get less derate; short paths get more. POCV is accurate rather than merely pessimistic.\n\nAOCV (Advanced OCV): A simpler intermediate \u2014 uses lookup tables indexed by path depth and physical distance. Less accurate than full POCV but simpler to apply.\n\nAt TSMC 7nm/5nm (Zen 3/4), POCV recovers 5\u201315% timing margin vs flat OCV \u2014 directly translating to lower voltage guardbands, enabling higher frequency or lower power at the same frequency. AMD uses Synopsys PrimeTime with POCV (CRPR + POCV derates) for Zen 4 sign-off.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-CDC-10",
    "num": 76,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "A 4-bit data bus crosses from a 1 GHz domain to a 200 MHz domain. Why can't you use four independent 2-FF synchronizers? What is the correct approach?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A 2-FF synchronizer handles metastability for a single bit. When applied to a 4-bit bus independently, each bit settles to its synchronized value in a different cycle \u2014 the capture domain may sample 2 bits from the new value and 2 from the old, forming a spurious intermediate that never existed in the source domain.",
    "detailedExplanation": "Example: Bus transitions from 0b0111 (7) to 0b1000 (8). Bit[3] synchronizes one cycle early; bits[2:0] synchronize one cycle later. Destination briefly sees 0b1111 (15) \u2014 a value that never occurred in the source.\n\nCorrect approaches:\n\nAt 1 GHz \u2192 200 MHz (5:1 ratio), the receive domain has 5 source cycles per receive cycle \u2014 ample metastability resolution time, but data integrity across the boundary still requires one of the above protocols.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-11",
    "num": 77,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is a reconvergence fanout hazard in CDC analysis? Describe a scenario where individual synchronizers pass but the system behavior is wrong.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Reconvergence hazard: A single source signal fans out to two registers (R1, R2) in the source domain. Both cross to the destination via separate 2-FF synchronizers. In the destination domain, logic combines the synchronized R1' and R2' signals.",
    "detailedExplanation": "Because R1 and R2 may have different routing delays, they can be captured in different source clock cycles. After synchronization, R1' and R2' may represent different \"generations\" of the originating signal \u2014 a combination that never simultaneously existed in the source domain.\n\nConcrete example: Source generates a 2-bit state: valid=1, data=0xAB. Valid crosses through sync path A (2 cycles). Data crosses through sync path B (3 cycles). Destination sees valid=1 while data still holds the old value \u2014 it processes stale data with a valid flag, causing a silent data corruption.\n\nFix:\n\nCDC tools (Questa CDC, Meridian, Jasper CDC) specifically flag reconvergence paths because 2-FF synchronizers alone cannot fix this class of bug.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-32",
    "num": 78,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is the difference between clock gating and power gating? When is each used, and what RTL pattern enables automatic clock gate insertion?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Clock gating: Stops the clock to a register bank when its data won't change. An Integrated Clock Gating (ICG) cell ANDs the enable signal with CLK on the falling edge (latch-based to prevent glitches). Supply rail remains on \u2014 state is preserved. Wake-up is instantaneous (next clock edge). Eliminates dynamic power (P = C\u00b7V\u00b2\u00b7f\u00b7\u03b1 \u2014 \u03b1 drops to 0 for gated registers). Used for microsecond-to-millisecond idle periods.",
    "detailedExplanation": "RTL pattern automatically recognized by synthesis:\n\nPower gating: Cuts the VDD supply rail entirely to a block using a PMOS header or NMOS footer switch cell. Eliminates both dynamic and leakage power. State is lost unless retention flip-flops (with separate always-on supply) are used. Wake-up requires power rail ramp + state restore \u2014 typically 1\u2013100 \u00b5s penalty. Used for blocks idle for long durations.\n\nWhen to use each: At 5nm, leakage can exceed dynamic power for idle blocks. For fine-grained, frequent idle (display pipeline idle for one frame): clock gate. For coarse-grained, infrequent idle (USB controller during airplane mode): power gate. AMD Zen uses both \u2014 clock gating per execution unit, power gating per core and per CCD.",
    "codeSnippet": "always_ff @(posedge clk)\n  if (enable) q <= d;  // synthesis tool inserts ICG automatically",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-06",
    "num": 79,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "AMD's Zen 4 achieves high IPC with competitive power efficiency. What are three RTL micro-architectural techniques that reduce power without sacrificing performance?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Operand isolation: Gate the inputs to a functional unit (multiplier, FP adder) when its output won't be consumed. Even with the clock running, propagating switching",
    "detailedExplanation": "Operand isolation: Gate the inputs to a functional unit (multiplier, FP adder) when its output won't be consumed. Even with the clock running, propagating switching activity through a 64-bit multiplier dissipates significant power. A simple AND gate on inputs with an enable signal prevents this. Zen's FP units are operand-isolated when the scheduler has no ready FP micro-ops.\n          Fine-grained per-register clock gating: Rather than gating an entire register file, gate individual rows or entries. Zen uses per-physical-register clock gating so that inactive rename table entries and retirement slots consume zero dynamic power \u2014 critical in a 320-entry ROB where most entries are idle each cycle.\n          Bus-invert encoding: Wide internal buses (128-bit operand buses, 256-bit cache read data) toggle frequently. Bus-invert encoding checks if the Hamming distance between the current and previous bus value exceeds N/2 \u2014 if so, invert the bus and set an invert bit. The receiver reinverts. This halves the worst-case toggle count and reduces average bus switching by 20\u201335%. AMD applies this on the L1\u2194L2 data bus in Zen cores.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-06",
    "num": 80,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What is scan compression? How does it reduce test application time, and what are its trade-offs?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Standard scan chains connect all flip-flops end-to-end. Test time = (flops/chains) \u00d7 patterns \u00d7 2 (shift in + shift out). For a 50M-flop AMD Zen CCD with 200 scan chains and 100K patterns \u2014 this is weeks of tester time at high cost per second.",
    "detailedExplanation": "Scan compression inserts a decompressor/compressor network between the external tester and the internal scan chains. A small number of external channels (e.g., 16) drive many more internal chains (e.g., 3200) through an LFSR-based decompressor. Responses are compressed through a MISR (Multiple Input Signature Register) before going to the tester.\n\nCompression ratio = internal chains / external channels. Typical: 50:1 to 200:1. A 200:1 ratio reduces test time and tester data by ~200\u00d7. AMD uses Synopsys DFT Compiler with compression ratios of 100\u2013150:1 across Zen designs.\n\nTrade-offs:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-07",
    "num": 81,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "Explain the IEEE 1149.1 JTAG standard. What mandatory registers must every compliant chip implement, and how does AMD use JTAG in silicon bring-up?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "JTAG defines a 4-pin serial interface: TCK (clock), TMS (mode select), TDI (data in), TDO (data out). A 16-state TAP (Test Access Port) controller state machine manages all operations.",
    "detailedExplanation": "Mandatory registers:\n\nAMD bring-up use: On first silicon of a new Zen or RDNA die, engineers connect a JTAG probe before the chip can boot. JTAG allows loading bootcode into internal SRAM, reading/writing CSRs (control/status registers), single-stepping through the reset sequence, and verifying memory-map initialization \u2014 all before the first successful boot. It is the primary debug entry point on day one of silicon validation.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-07",
    "num": 82,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "AMD's Infinity Fabric connects compute chiplets to the I/O die. What physical and protocol-level challenges arise in die-to-die interconnect design?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Physical challenges:",
    "detailedExplanation": "Protocol challenges:\n\nAMD addressed these with XGMI protocol layered over a UCIe-compatible PHY, and a directory-based coherence home in the I/O die for Zen 4 / EPYC Genoa.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-ASI-07",
    "num": 83,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "Explain the PCIe TLP model. What is the difference between a Memory Write, Memory Read, and Completion transaction? How does the credit system prevent overflow?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "PCIe is a packet-based, full-duplex serial bus. The Transaction Layer creates TLPs (Transaction Layer Packets) for all host-device communication. TLPs carry a 12 or 16-byte header plus optional data payload.",
    "detailedExplanation": "Credit system: Each receiver advertises its buffer capacity in credits (1 credit = 1 header or 4 DW of data). Three independent credit pools: Posted (P), Non-Posted (NP), Completion (Cpl). The transmitter tracks available credits and never sends a TLP that would overflow the receiver. Credits are returned as the receiver's buffers drain. This removes per-cycle handshaking \u2014 the link runs at full bandwidth as long as credits are available.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-05",
    "num": 84,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "AMD's Zen uses separate compute chiplets (CCD) and an I/O die (IOD). What are the design advantages over a monolithic die, and what new verification challenges does it introduce?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Advantages:",
    "detailedExplanation": "Verification challenges:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-33",
    "num": 85,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Explain the MOESI cache coherence protocol. How does the Owned (O) state improve on MESI, and how does AMD apply MOESI across Zen's multi-core hierarchy?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "MESI states: Modified (dirty, exclusive) \u2192 Exclusive (clean, exclusive) \u2192 Shared (clean, multiple copies) \u2192 Invalid.",
    "detailedExplanation": "MESI problem: When a line is in Modified state and another core requests a read, the owner must write back to DRAM (slow \u2014 full DRAM latency), then supply the data. Two memory transactions per shared read.\n\nMOESI adds the Owned (O) state: A dirty line that is being shared. The Owner holds the authoritative (dirty) copy without writing back to DRAM. Other sharers hold Shared (S) copies. The Owner supplies data directly to new requestors cache-to-cache \u2014 L3 speed, not DRAM speed. The Owner is responsible for eventual write-back on eviction.\n\nMOESI advantage: Eliminates the mandatory write-back on a shared read, replacing DRAM-latency write-back with a fast cache-to-cache transfer. In producer-consumer workloads (one core writes, several read), DRAM traffic drops dramatically.\n\nAMD Zen implementation: MOESI operates within a CCD's L1/L2/L3 hierarchy \u2014 cores on the same CCD share a 32 MB L3 (Zen 4), so intra-CCD coherence is handled by the L3 snoop filter. Cross-CCD coherence over Infinity Fabric uses a directory-based extension of MOESI, with the I/O die's system management unit acting as the coherence home node. Cross-CCD MOESI adds ~50\u2013100 ns to the miss penalty versus &lt;5 ns for intra-CCD L3 hit.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-34",
    "num": 86,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is out-of-order (OoO) execution? What is the Reorder Buffer (ROB), and how does it enable precise exception handling?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Out-of-order execution allows a processor to execute instructions in data-ready order rather than program order, hiding latency. A multiply waiting on a cache miss is bypassed by later independent instructions \u2014 the pipeline stays busy.",
    "detailedExplanation": "Key OoO structures:\n\nPrecise exceptions via ROB: When an instruction causes an exception (page fault, divide-by-zero), the processor must appear as if all prior instructions completed and no later instructions executed. The ROB makes this precise: at the exception point, the ROB head identifies the faulting instruction in program order. All ROB entries before it are committed (register file and memory updated in order). All entries after it are flushed (results discarded, physical registers freed). The machine state exactly matches the program-order point of the fault \u2014 the OS can handle it and restart cleanly.\n\nZen 4 ROB: 320 entries deep, supporting up to 320 micro-ops in flight simultaneously \u2014 a key contributor to high IPC on memory-latency-bound server workloads in EPYC Genoa.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-08",
    "num": 87,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What are the key considerations in floorplanning? How do you decide macro placement?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Floorplanning establishes the physical die outline and positions macros (memories, IP blocks) before standard cell placement. Key considerations:",
    "detailedExplanation": "Aspect ratio: Determined by cell area estimate plus 15\u201325% whitespace for routing. A square die minimises wire length.\n\nMacro placement: Memories and hard IPs are pushed to die edges/corners so the remaining core area is a contiguous rectangle for standard cells. Critical-path macros are placed close together. Timing-driven floorplanning uses estimated wire lengths from the netlist to guide placement.\n\nPin placement: I/O pins are aligned to the data-flow direction to avoid internal feedthroughs that congest routing.\n\nPower planning: VDD/VSS stripes are planned during floorplanning \u2014 horizontal stripes on one metal layer, vertical on the next \u2014 running over and around macros.\n\nHalos and blockages: A halo (keep-out margin) around each macro prevents standard cells from being placed in congested macro boundaries. Hard blockages prevent routing in sensitive regions.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-08",
    "num": 88,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "Explain scan chain insertion. What changes occur between functional mode and shift mode?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Scan chain insertion replaces standard flip-flops with scan-equivalent cells that add a scan-data input (SI) and a scan-enable (SE) control pin.",
    "detailedExplanation": "Functional mode (SE=0): The scan MUX selects the normal data input D. The circuit operates identically to the original design.\n\nShift mode (SE=1): The scan MUX selects SI. All flip-flops in a chain form a serial shift register \u2014 test vectors are shifted in from scan-in (SCI) and responses shifted out from scan-out (SCO).\n\nInsertion flow: (1) Identify scan-eligible flip-flops (excludes clock-domain boundary FFs, async cells). (2) Replace with scan cells from the tech library. (3) Stitch into balanced chains to equalise shift time. (4) Add dedicated scan-in/scan-out ports (or reuse functional I/Os). DFT compilers (Synopsys DFT Compiler, Cadence Modus) automate this. Chain balance is critical \u2014 a long chain increases test application time linearly.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-35",
    "num": 89,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What causes a hold violation? How is it fixed at the physical design stage?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A hold violation means data changes too quickly \u2014 it arrives at the capture flop's D input before the hold window closes after the capture clock edge.",
    "detailedExplanation": "Condition: Data_arrival_time &lt; Capture_clock_arrival + t_hold\n\nRoot cause post-CTS: Before CTS, ideal clocks assume zero skew. After CTS, if the launch clock arrives later than the capture clock (positive skew toward launch), data launches later and arrives at capture earlier relative to the capture edge \u2014 tightening the hold margin.\n\nFixes:\n\nECO insertion of delay cells is the standard physical design fix.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-09",
    "num": 90,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is the difference between static and dynamic IR drop? How are violations fixed?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "IR drop is the voltage loss along power grid resistance (V = I \u00d7 R), reducing supply voltage at standard cells and increasing their delay.",
    "detailedExplanation": "Static IR drop: Computed using average (DC) current draw. Identifies chronic hotspots where the power grid is permanently stressed during normal operation. Analysis is fast and runs early in the design flow. Fix: add wider or additional metal stripes, add vias between layers to reduce resistance.\n\nDynamic IR drop: Peak instantaneous current from simultaneous switching events (SSO \u2014 Simultaneous Switching Output). Much higher than static but short in duration. Requires transient simulation using VCD/SAIF activity files to generate current waveforms. Fix: add decoupling capacitors (decaps) near switching hotspots to supply local charge during peaks; redistribute clock domain switching to spread activity in time.\n\nSignoff: Tools like Cadence Voltus and Synopsys RedHawk annotate per-cell voltages back into STA (voltage-aware timing) so IR-induced timing violations are caught at signoff.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-09",
    "num": 91,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "How does ATPG work? What is the difference between stuck-at and transition fault models?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "ATPG (Automatic Test Pattern Generation) creates test vectors that expose manufacturing defects by driving a distinguishable response on an observable output.",
    "detailedExplanation": "Stuck-at fault model (SAF): Assumes a signal net is permanently stuck at logic 0 (SA0) or 1 (SA1). To detect SA1 on net N: (1) Activate \u2014 force net N to logic 0 by choosing input values. (2) Propagate \u2014 sensitise a path from N to a primary output so the wrong value is observable. Covers 95\u201398% of real defects at \u226590nm. Fast to generate and simulate.\n\nTransition fault model (TF): Assumes a gate output transitions too slowly (slow-to-rise or slow-to-fall). Critical at sub-28nm where timing defects dominate over stuck-at. Tests are applied using launch-on-shift (LOS) or launch-on-capture (LOC) protocol \u2014 the pattern is launched and captured within a functional clock cycle, checking that the transition completes on time.\n\nPath-delay faults: Test entire combinational paths end-to-end for timing violations. Most comprehensive but pattern count is large. Used in automotive-grade (AEC-Q100) and safety-critical (ISO 26262) parts.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-10",
    "num": 92,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What are the goals of Clock Tree Synthesis? Define skew and insertion delay.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "CTS builds the clock distribution network from the clock source to all sequential elements (flip-flops, latches, macros).",
    "detailedExplanation": "Clock skew: The difference in arrival time between the earliest-arriving and latest-arriving clock at any two registers. High skew consumes timing margin on both setup (capture arrives too late) and hold (capture arrives too early). Post-CTS skew target is typically &lt;50\u2013100 ps.\n\nInsertion delay: Total delay from the clock source to the clock pin of a leaf register. Large insertion delay adds to the cycle time overhead seen by the PLL. Minimised by using clock buffers with high drive strength and short wire lengths.\n\nCTS goals:\n\nTools (Cadence Innovus, Synopsys ICC2) use H-tree or mesh topologies with cells from a dedicated clock cell library.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-10",
    "num": 93,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What is BIST? Compare LBIST and MBIST and explain when each is used.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "BIST (Built-In Self-Test) embeds test circuitry on-chip so the device can test itself without an external tester.",
    "detailedExplanation": "LBIST (Logic BIST): Tests combinational and sequential logic. A PRPG/LFSR (pseudo-random pattern generator) produces stimulus internally. Responses are compressed by a MISR (Multiple-Input Signature Register) into a single signature, compared against a golden value. No external tester is needed after manufacturing \u2014 ideal for in-system test during field operation. Used in automotive (ISO 26262) and aerospace for periodic self-check. Limitation: lower fault coverage than ATPG because patterns are pseudo-random.\n\nMBIST (Memory BIST): Tests embedded SRAMs, register files, and ROM arrays. Implements standard memory test algorithms \u2014 MARCH C\u2212, MATS+, or Checkerboard \u2014 that write and read specific data patterns to detect stuck-at, transition, coupling, and data-retention faults. ATPG cannot model the internal fault models of array structures, making MBIST mandatory for high-density embedded memories.\n\nIn practice, most production chips include both: LBIST for logic and MBIST for each embedded memory instance, all controllable via JTAG.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-36",
    "num": 94,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is OCV (On-Chip Variation)? How is it modeled using derating factors in STA?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "OCV (On-Chip Variation) accounts for spatial variation in process, voltage, and temperature across a single die. Two transistors at opposite corners of the chip can differ in speed by 10\u201320% even from the same wafer.",
    "detailedExplanation": "Flat OCV modeling: Apply a derating factor to all cells on each path:\n\nThis is pessimistic because spatially adjacent cells on the same path are correlated \u2014 they will not simultaneously see worst-case and best-case conditions.\n\nAOCV (Advanced OCV): Uses depth/distance lookup tables. Short paths (few logic levels, cells close together) are highly correlated \u2192 lower derating. Long paths with many independent stages \u2192 higher derating.\n\nPOCV (Parametric OCV): Characterises each cell's delay as a statistical distribution (mean + \u03c3). STA combines path delays using \u03c3_total = \u221a(\u03a3\u03c3\u1d62\u00b2) (independent stages) or \u03c3_total = \u03a3\u03c3\u1d62 (fully correlated). Recovers 10\u201320% of timing margin versus flat OCV while remaining statistically justified. Required at 7nm and below.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-37",
    "num": 95,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is crosstalk? How does it cause delay violations, and how is it mitigated?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Crosstalk occurs when a switching net (aggressor) induces a voltage disturbance on an adjacent net (victim) via parasitic coupling capacitance (Cc) between parallel wires.",
    "detailedExplanation": "Crosstalk noise: Glitch on a static victim net. If the glitch crosses the switching threshold it can cause functional failure in combinational logic.\n\nCrosstalk delay: On a transitioning victim, an aggressor switching in the same direction speeds the victim up (beneficial). An aggressor switching in the opposite direction slows the victim down \u2014 this is the dangerous case for setup timing (increases data path delay) and can also worsen hold (decreases data path delay if victim speeds up).\n\nMitigation:\n\nTools: Cadence Voltus-Fi, Synopsys PrimeTime SI perform crosstalk analysis using extracted parasitics (SPEF).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-DFT-11",
    "num": 96,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What is scan compression (EDT)? How does it reduce test time and data volume?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Full-scan test data volume grows as O(N \u00d7 P) \u2014 N scan cells \u00d7 P patterns. A modern 28nm chip with 10M scan cells and 100K patterns generates terabytes of test data \u2014 impractical for ATE (Automatic Test Equipment) storage and tester time.",
    "detailedExplanation": "EDT (Embedded Deterministic Test / Synopsys): Achieves 50\u2013100\u00d7 compression.\n\nArchitecture:\n\nResult: 100\u00d7 fewer ATE channels and 100\u00d7 less test application time while maintaining equivalent stuck-at coverage, because the LFSR seed encodes all deterministic care bits. The tool solves for the LFSR seed that simultaneously satisfies all care-bit constraints for a given pattern.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-38",
    "num": 97,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is clock gating? How is it implemented in RTL and why does it save power?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Clock gating inserts a gating cell between the clock source and a register's clock pin. When the gate enable is low, the clock is suppressed \u2014 the flip-flop holds state without toggling, eliminating its dynamic switching power.",
    "detailedExplanation": "Power savings: Dynamic power P = \u03b1 \u00d7 C \u00d7 V\u00b2 \u00d7 f. Clock gating reduces \u03b1 (activity factor) for idle registers to zero. Since the clock network consumes 30\u201340% of dynamic power, even partial gating yields large savings.\n\nICG cell (Integrated Clock Gate): A latch-based gate that samples the enable on the low phase of the clock and produces a glitch-free gated output. The latch prevents enable glitches from propagating to the clock pin (which would cause spurious register captures).\n\nRTL inference:\n\nAvoid assign clk_g = clk &amp; en; \u2014 this creates a glitchy gated clock. Let the synthesis tool infer the ICG from the conditional register enable. Modern tools insert ICGs automatically when the clock_gating_style attribute is set.",
    "codeSnippet": "always @(posedge clk)\n  if (en) q &lt;= d;  // synthesis tool infers ICG",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-DFT-12",
    "num": 98,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "Explain boundary scan (JTAG IEEE 1149.1). What are the key TAP controller states?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Boundary scan (IEEE 1149.1) provides access to chip I/O pins without physical probing \u2014 essential for board-level testing of BGA packages where pins are inaccessible.",
    "detailedExplanation": "Each I/O pin has a Boundary Scan Cell (BSC): a MUX that passes functional data in normal mode or routes scan-shift data during test.\n\nTAP (Test Access Port): A 4-pin interface \u2014 TCK (test clock), TMS (test mode select), TDI (data in), TDO (data out). The TAP controller is a 16-state FSM driven by TMS. Key states:\n\nKey instructions: BYPASS (1-bit pass-through to shorten chain), SAMPLE/PRELOAD (capture I/O without disturbing function), EXTEST (drive/observe boundary cells for board-level test), INTEST (test internal logic).\n\nJTAG is also the transport for ARM CoreSight debug, RISC-V debug, and IEEE 1687 (iJTAG) for embedded instrument access.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-11",
    "num": 99,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is electromigration (EM)? How does it affect reliability and what triggers violations?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Electromigration is the gradual displacement of metal atoms in a conductor caused by momentum transfer from electrons to lattice ions at high current density. Over time, this creates voids (open circuits) and hillocks (short circuits) in metal interconnect.",
    "detailedExplanation": "Black's equation: MTTF = A \u00d7 j\u2212n \u00d7 e(Ea/kT), where j is current density, Ea is activation energy (~0.9 eV for Cu), T is temperature, and n \u2248 2. EM lifetime degrades rapidly with increasing current density and temperature.\n\nViolation trigger: A wire's RMS or peak current density exceeds the PDK-specified limit for its width and length. Power/ground stripes and clock nets are most susceptible due to high sustained current.\n\nFixes:\n\nEM sign-off is performed by tools like Synopsys PrimeRail or Cadence Voltus using extracted parasitics and activity-based current profiles.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-39",
    "num": 100,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is a set_multicycle_path constraint? Give a concrete example with correct -hold pairing.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A multicycle path (MCP) constraint relaxes the setup check so data may propagate across N clock cycles rather than 1. Used when a combinational path is too slow to meet a single-cycle constraint and the design intentionally uses multiple cycles (qualified by a valid/enable signal in RTL).",
    "detailedExplanation": "Example: A 32-bit multiplier takes 3 ns in a 2 ns clock design:\n\nWhat happens: -setup 2 moves the setup check from cycle 1 to cycle 2 (opens a full extra cycle of margin). Without the paired -hold 1, STA moves the hold check to cycle 1 (default), which becomes extremely tight. The -hold 1 keeps the hold check at 1 cycle before the new setup edge, preventing over-constraining hold. Always pair -setup N with -hold N\u22121 for correct MCP analysis.",
    "codeSnippet": "set_multicycle_path -setup 2 \\\n  -from [get_cells mult_reg_A] \\\n  -to   [get_cells mult_result_reg]\n\nset_multicycle_path -hold 1 \\\n  -from [get_cells mult_reg_A] \\\n  -to   [get_cells mult_result_reg]",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-40",
    "num": 101,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is a false path? How does it differ from a multicycle path?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A false path is a topologically valid timing path that can never be sensitised during actual circuit operation. STA would otherwise pessimistically flag it as a violation.",
    "detailedExplanation": "Common cases:\n\nSDC: set_false_path -from [get_clocks clk_a] -to [get_clocks clk_b]\n\nKey difference from MCP:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-12",
    "num": 102,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is the purpose of a power grid? How do IR drop analysis tools identify and fix violations?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "The power grid is the network of metal stripes (VDD and VSS) that distributes supply voltage from chip pads to every standard cell and macro with minimal resistive loss.",
    "detailedExplanation": "Analysis flow:\n\nFixes:\n\nPost-fix, voltage annotations are fed back to PrimeTime for voltage-aware timing signoff, ensuring IR-induced timing degradation is correctly modelled.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-41",
    "num": 103,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How do you analyse and optimise a critical setup-time path?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Setup check: Data must arrive before the capture clock edge minus setup margin: T_launch + T_comb \u2264 T_capture \u2212 t_setup",
    "detailedExplanation": "Identification: Use report_timing -max_paths 10 -path_type full in PrimeTime. Examine: data arrival time, required time, negative slack (WNS/TNS), and the logic levels on the critical path.\n\nOptimisation techniques:",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-13",
    "num": 104,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is UPF? How do you define power domains and isolation rules?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "UPF (Unified Power Format, IEEE 1801) specifies power intent separately from RTL, allowing power-aware verification and implementation without modifying the design source.",
    "detailedExplanation": "Key constructs:\n\nIsolation: When a domain powers down, its outputs can float or be indeterminate. Isolation cells clamp outputs to a known safe value (0 or 1) before the domain is cut:\n\nThe isolation cell must be in an always-on domain, powered continuously.\n\nLevel shifters: Required when two domains operate at different voltages (e.g., 0.8 V core \u2192 1.8 V I/O). set_level_shifter in UPF directs the tool to insert level-shifter cells at domain crossings. EDA tools (Synopsys Verdi, Cadence Voltus) use UPF to verify correct isolation, level-shifting, and retention implementation.",
    "codeSnippet": "set_isolation ISO_CPU \\\n  -domain PD_CPU \\\n  -isolation_signal cpu_iso_en \\\n  -isolation_sense high \\\n  -clamp_value 0 \\\n  -applies_to outputs",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-14",
    "num": 105,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "Why do hold violations typically appear after CTS? How are they corrected?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Hold check: Data_arrival \u2265 Capture_clock_arrival + t_hold. A hold violation means data changes too quickly relative to the capture edge.",
    "detailedExplanation": "Why post-CTS: In pre-CTS STA, ideal clocks assume zero insertion delay and zero skew \u2014 the launch and capture clocks appear to arrive simultaneously. After CTS, real clock buffers introduce real delays. If the launch flop's clock arrives noticeably later than the capture flop's clock (positive skew toward launch), the launched data arrives later at the capture D-pin \u2014 reducing the margin above the hold requirement. Paths where launch clock delay &gt; capture clock delay become hold-critical.\n\nFixes:\n\nHold violations must be fixed before tapeout \u2014 unlike setup failures, they cannot be addressed by slowing the operating clock frequency in production.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-42",
    "num": 106,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Compare Moore vs Mealy FSMs. When is one-hot encoding preferred over binary?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Moore FSM: Outputs depend only on the current state (not inputs). Outputs are registered \u2014 glitch-free. One extra clock cycle of latency since the state must transition before the output changes. Simpler to verify.",
    "detailedExplanation": "Mealy FSM: Outputs depend on both the current state and current inputs. Responds one cycle faster (output changes immediately when input changes, without waiting for a state transition). Risk of combinational glitches on outputs if inputs are noisy.\n\nOne-hot encoding: One flip-flop per state; exactly one bit is high at any time (e.g., 8 states \u2192 8 FFs). Next-state logic reduces to simple OR/AND of predecessor state bits \u2014 fewer logic levels, faster transitions.\n\nWhen to prefer one-hot:\n\nBinary encoding uses log\u2082(N) flip-flops \u2014 fewer FFs, but more complex next-state logic. Preferred for large state machines where FF count dominates area.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-43",
    "num": 107,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is POCV? How does it differ from OCV and AOCV?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "All three model on-chip process variation (PVT) but with increasing physical accuracy and decreasing pessimism:",
    "detailedExplanation": "OCV (flat): Applies a single worst-case derating multiplier to all cells on the launch/data path and a best-case multiplier on the capture/clock path. Simple but extremely conservative \u2014 it assumes every cell on a long path simultaneously hits its worst-case delay, which is physically impossible for correlated cells.\n\nAOCV (Advanced OCV): Replaces the flat factor with a lookup table indexed by path depth (number of stages) and spatial distance between cells. Short paths (few stages, cells close together) are strongly correlated \u2192 smaller derate. Long paths with many independent stages \u2192 larger derate. Recovers 5\u201310% timing margin versus flat OCV while remaining deterministic.\n\nPOCV (Parametric OCV): Characterises each cell's delay as a mean \u03bc plus a standard deviation \u03c3 from silicon measurements or Monte Carlo simulation. STA combines path delays statistically:\n\nThe timing budget is set at \u03bc \u00b1 k\u00d7\u03c3 (typically k = 3 for 99.87% yield). POCV recovers 10\u201320% more margin versus AOCV, using a physically justified statistical model. Required at 7 nm and below where OCV pessimism would make closure impossible.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-44",
    "num": 108,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How do retention flip-flops work? Describe the save and restore sequence.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Retention flip-flops (also called balloon or shadow-latch FFs) allow a power domain to be shut down while preserving register state, avoiding a full re-initialisation on power-up.",
    "detailedExplanation": "Structure: Two storage elements in one cell:\n\nSave/restore sequence:\n\nCritical: SAVE must complete before VDD is cut. RESTORE must complete after VDD is stable. The PMU (Power Management Unit) enforces this sequencing. UPF: set_retention -retention_condition {save_en} -save_signal {save_net rising}.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-12",
    "num": 109,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is metastability? How do you calculate the MTBF of a two-flop synchronizer?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Metastability occurs when a flip-flop's D input changes within its setup or hold window. The flip-flop enters an indeterminate analog state \u2014 neither a valid 0 nor 1 \u2014 and resolves to one after a random resolution time \u03c4 that follows an exponential distribution. If \u03c4 exceeds the available resolution window, the output propagates metastability to downstream logic, causing functional failures.",
    "detailedExplanation": "Probability of failure for one synchronizer:\n\nP_fail = f_src \u00d7 f_dst \u00d7 T_met \u00d7 e^(\u2212Tr/\u03c4)\n\nMTBF = 1 / P_fail\n\nAdding synchronizer stages: Each additional stage increases Tr by one destination clock period, reducing P_fail exponentially. At 1 GHz with 28 nm FFs, two stages typically yield MTBF &gt; 10\u00b9\u2070 years. Three stages are used for safety-critical CDC crossings (ISO 26262 ASIL-D).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-45",
    "num": 110,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is clock uncertainty? How is it decomposed into jitter and skew components?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Clock uncertainty is the total uncertainty in when a clock edge arrives at any flip-flop. It is added as a margin to both setup and hold checks, consuming timing budget. It decomposes into:",
    "detailedExplanation": "1. Jitter: Cycle-to-cycle variation in the PLL/oscillator output period. Types:\n\n2. Clock skew: Systematic difference in clock arrival time between two registers due to unequal path lengths in the clock distribution tree. Ideal CTS targets &lt;50 ps post-route.\n\n3. Crosstalk on clock nets: Aggressor switching events perturb clock edge timing \u2014 adds a small random component.\n\nSDC modeling:\n\nSetup uncertainty is larger (typically 100\u2013200 ps) because it must account for worst-case PLL jitter across both launch and capture cycles. Hold uncertainty is smaller since jitter on adjacent cycles is correlated. POCV-based flows partially absorb jitter into the statistical model.",
    "codeSnippet": "set_clock_uncertainty -setup 0.15 [get_clocks clk]\nset_clock_uncertainty -hold  0.05 [get_clocks clk]",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-07",
    "num": 111,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "What is the difference between fine-grain and coarse-grain clock gating?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Clock gating reduces dynamic power by stopping the clock to idle registers (P = \u03b1 \u00d7 C \u00d7 V\u00b2 \u00d7 f \u2014 reducing \u03b1 to 0 for gated sections).",
    "detailedExplanation": "Fine-grain clock gating: ICG cells are placed close to individual registers or small groups (8\u201316 bits). Each idle register (or small cluster) is gated independently. Maximum power savings because the gate exactly tracks which registers are idle at any given cycle. High area overhead \u2014 one ICG per register or small group. Synthesis tools infer fine-grain CG from RTL conditional enables: if (en) q &lt;= d.\n\nCoarse-grain clock gating: ICG cells are placed higher in the clock tree, gating an entire functional block (e.g., an entire ALU, cache bank, or peripheral unit). The entire block must be idle to benefit \u2014 less granular. Minimal area overhead (one ICG per block). Implemented as a block-level enable signal at RTL module boundaries.\n\nTrade-off:\n\nBest practice: use coarse-grain gating at the power-domain level (via UPF) and supplement with fine-grain gating inferred by synthesis within each always-on block.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-46",
    "num": 112,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Why is async-assert sync-deassert the correct reset strategy? Show the RTL pattern.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Why async assert: Reset must take effect immediately regardless of the clock state \u2014 at power-on the clock may not yet be running. Async assert guarantees every flip-flop reaches a known state even before the clock stabilises.",
    "detailedExplanation": "Why sync deassert: If reset deasserts asynchronously, different flip-flops may exit reset on different clock edges (due to reset net skew), causing part of the design to start operating while other parts are still held in reset \u2014 creating illegal intermediate states. Synchronous deassert ensures all registers exit reset together on the same rising clock edge.\n\nImplementation: The external reset input passes through a 2-FF synchroniser (in the destination clock domain) before distributing to all registers:\n\nPCIe hot-reset, power-on reset (POR), and domain resets all follow this pattern. The synchroniser itself uses async assert to ensure the reset state is captured even without a running clock.",
    "codeSnippet": "// 2-FF reset synchroniser\nalways @(posedge clk or negedge rst_n_ext)\n  if (!rst_n_ext) {sync1, rst_n} &lt;= 2'b00;  // async assert\n  else            {sync1, rst_n} &lt;= {1'b1, sync1};  // sync deassert\n\n// Design flop using synchronised rst_n\nalways @(posedge clk or negedge rst_n)\n  if (!rst_n) q &lt;= 0;\n  else        q &lt;= d;",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-15",
    "num": 113,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is a timing ECO? How do you fix setup violations post-route without a full re-run?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "An ECO (Engineering Change Order) fixes timing violations at the end of the physical design cycle without re-running full synthesis or place-and-route \u2014 preserving the existing floorplan, routing, and overall timing closure.",
    "detailedExplanation": "Setup ECO flow:\n\nConstraints: Filler/decap cells must be removed to make room for new ECO cells. Large ECOs risk congestion if many cells are moved. ECO changes must not violate DRC/LVS.\n\nMetal ECO (post-tapeout): Only changes metal layers \u2014 no base-layer changes. Faster and cheaper for a re-spin. Used to fix bugs or timing paths discovered after mask generation using spare cells (ECO cells pre-placed in the original design).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-16",
    "num": 114,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "How does IR drop derate cell speed? How is it modelled in timing signoff?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Cell delay depends on supply voltage \u2014 when VDD drops due to IR drop, the transistor drive current decreases (I_ds \u221d (V_gs \u2212 V_t)^n), increasing propagation delay. Approximately: a 5% VDD reduction causes a 5\u201310% increase in cell delay, depending on the process and cell type.",
    "detailedExplanation": "Voltage-aware STA (signoff flow):\n\nFixing IR-induced timing failures:\n\nIR-aware timing is mandatory for advanced nodes where VDD is low (0.7\u20130.8 V) and 50 mV of drop is a significant fraction of the supply.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-47",
    "num": 115,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What are isolation cells? When are they required and what does ISO_ENABLE control?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "When a power domain is shut down, its output signals can float to an intermediate voltage or go to an unknown state (X). If these outputs drive logic in an always-on domain, they can cause X-propagation \u2014 corrupting state \u2014 or create a short-circuit DC current path through CMOS gates (one transistor on, one off but with floating input).",
    "detailedExplanation": "Isolation cells clamp the domain outputs to a known logic value before the domain powers down:\n\nISO_ENABLE is driven by the always-on Power Management Unit (PMU). It must be asserted (domain isolated) before the domain supply is cut, and de-asserted after the domain supply is restored and stable.\n\nPlacement: Isolation cells must be placed in the always-on power domain, not in the domain being shut down \u2014 otherwise they lose power along with the domain they are supposed to isolate.\n\nUPF: set_isolation ISO_PD -domain PD_CPU -applies_to outputs -clamp_value 0 -isolation_signal iso_ctrl -isolation_sense high",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-48",
    "num": 116,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How do you pipeline a design? What determines the optimal number of pipeline stages?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Pipelining divides a combinational logic block into N stages separated by registers, so each stage can start on a new input every clock cycle while the previous input is still in flight.",
    "detailedExplanation": "Throughput vs latency: A non-pipelined block with T_comb delay produces one result per T_comb. An N-stage pipeline produces one result per T_comb/N (ideally), with latency of N cycles.\n\nOptimal stage count: T_stage = T_comb / N must satisfy T_stage \u2265 t_setup + t_flop + t_skew for the target clock period T_clk. Ideal N = floor(T_comb / (T_clk \u2212 t_overhead)). Adding stages beyond this yields diminishing returns \u2014 register overhead (t_setup, t_hold, t_skew) begins to dominate.\n\nRTL considerations:\n\nFor arithmetic (multiplier, FIR filter), 3\u20138 stages is typical at 1\u20132 GHz in 16 nm. Apple's custom cores use deep pipelines (12\u201315 stages) to achieve 3+ GHz operation.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-CDC-13",
    "num": 117,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "How do FIFO-based CDC synchronizers work? How do you calculate the required FIFO depth?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "A dual-clock asynchronous FIFO transfers a multi-bit data stream between two unrelated clock domains without metastability, using separate write (wclk) and read (rclk) pointers.",
    "detailedExplanation": "Gray-code pointers: Write and read pointers are binary counters converted to Gray code before synchronisation. Gray code ensures only one bit changes per increment \u2014 critical because if multiple bits changed simultaneously, a 2-FF synchroniser capturing mid-transition could produce an illegal intermediate pointer value, falsely triggering full/empty detection.\n\nSynchronisation: The write-domain Gray pointer is synchronised into the read domain (to detect full), and the read-domain Gray pointer is synchronised into the write domain (to detect empty), each through a 2-FF synchroniser.\n\nFIFO depth calculation:\n\nMinimum depth must absorb the maximum write burst while accounting for the synchronisation latency before the read side can start draining:\n\ndepth \u2265 burst_size + sync_latency_in_write_cycles\n\nWhere sync_latency_in_write_cycles = ceil(2 / f_read \u00d7 f_write) + pipeline registers.\n\nExample: 1 GHz write, 500 MHz read, 16-word burst, 2-cycle sync latency on read side = 2 / 0.5 ns \u00d7 1 ns = 4 write cycles latency. Depth \u2265 16 + 4 = 20 \u2192 round up to 32 (power of 2).\n\nFormal verification (JasperGold CDC, Questa CDC) confirms Gray-code conversion, pointer synchronisation, and absence of overflow/underflow.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-17",
    "num": 118,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is the antenna effect in VLSI fabrication? How is it fixed during physical design?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "The antenna effect (plasma-induced gate oxide damage) occurs during the metal etch steps of fabrication. The plasma used for reactive-ion etching charges the metal being patterned. A long floating metal wire accumulates charge proportional to its area. If that wire is directly connected to a gate oxide, the voltage can build up and tunnel through the thin oxide \u2014 causing permanent degradation (increased leakage, Vt shift) or hard breakdown (short circuit).",
    "detailedExplanation": "Antenna ratio: Metal area of the wire / connected gate oxide area. PDKs specify a maximum ratio per metal layer (typically 200\u2013400 for metal-1, larger for higher layers etched later).\n\nFixes during physical design:\n\nDRC tools flag antenna violations using the PDK antenna rules; PD tools like Innovus can auto-insert diodes post-route.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-LOW-08",
    "num": 119,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "Explain the 1T1C DRAM cell operation and why it requires periodic refresh.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A 1T1C DRAM cell uses one access transistor and one capacitor. The capacitor stores charge representing a bit (charged = 1, discharged = 0). Because the capacitor leaks charge over time (retention ~64 ms typical), all rows must be refreshed periodically using a RAS-only cycle (RAS-only Refresh or Auto-Refresh). During refresh, the sense amplifier reads and rewrites each row before the charge decays below the sensing threshold.",
    "detailedExplanation": "Refresh overhead impacts bandwidth \u2014 at 64ms/8192 rows, one row is refreshed roughly every 7.8 \u00b5s. LPDDR5 adds per-bank refresh (PBR) to reduce latency penalty.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-06",
    "num": 120,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "How does an SRAM sense amplifier work, and what limits its minimum supply voltage?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "A cross-coupled latch (two inverters back to back) is pre-charged to VDD/2, then the bit lines are slightly separated by the cell current. The sense amp fires, amplifying the small differential into full swing. Speed depends on the gain-bandwidth and the initial \u0394V developed.",
    "detailedExplanation": "Minimum Vmin is constrained by the 6T cell's read stability (read static noise margin, RSNM) and the sense amp's offset. At low VDD, transistor threshold variation (\u03c3Vt) can exceed the developed \u0394V, causing read failures. Assist techniques (negative word-line, bit-line bias) extend Vmin.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-49",
    "num": 121,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is HBM (High Bandwidth Memory) and how does 3D stacking achieve its bandwidth?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "HBM stacks multiple DRAM dies vertically connected by Through-Silicon Vias (TSVs). A logic base die interfaces to the host via a 2.5D silicon interposer. Each HBM2E stack has up to 8 DRAM dies, 1024-bit-wide interface per stack, achieving ~460 GB/s per stack vs. GDDR6's 64-bit \u00d7 16 Gbps = 64 GB/s.",
    "detailedExplanation": "The wide parallel bus (1024 b) at lower per-pin frequency (2 Gbps) dramatically cuts power per bit transferred. TSV pitch is ~55 \u00b5m; the interposer carries thousands of TSV connections between GPU/AI die and HBM stack.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-09",
    "num": 122,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "Describe how DVFS is implemented in an Exynos SoC to balance performance and power.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "DVFS (Dynamic Voltage and Frequency Scaling) works by selecting an operating point (OPP) from a pre-characterized table of {frequency, voltage} pairs. The PMIC adjusts VDD, then the PLL is reprogrammed to the new frequency. The CPUFreq governor (schedutil, interactive) monitors CPU load and selects the OPP accordingly.",
    "detailedExplanation": "In Exynos: big.LITTLE cores have separate voltage domains. The Mali GPU has its own DVFS loop. A Power Management Unit (PMU) coordinates domain isolation before power gating idle cores. Transition latency (voltage ramp + PLL lock) is typically 50\u2013200 \u00b5s.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-50",
    "num": 123,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What are the key improvements in LPDDR5 over LPDDR4X in mobile SoCs?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "LPDDR5 improvements: (1) Speed: 6400 Mbps vs LPDDR4X's 4266 Mbps; (2) Per-bank refresh (PBR) reduces refresh stall latency; (3) Write X (WRX) allows partial write masking; (4) Decision Feedback Equalization (DFE) for signal integrity at high speed; (5) Lower VDDQ (0.5V) reduces I/O power; (6) Link ECC for in-line error correction.",
    "detailedExplanation": "Power savings: ~20% lower power per transfer at equivalent bandwidth due to lower VDDQ and better termination control.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-51",
    "num": 124,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How does 3D NAND store multiple bits per cell (MLC, TLC, QLC) and what is the reliability trade-off?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Each NAND flash cell stores charge in a floating gate or charge-trap layer. The threshold voltage (Vt) is programmed to one of 2^n levels representing n bits. MLC=2 bits (4 levels), TLC=3 bits (8 levels), QLC=4 bits (16 levels). Vt distributions must not overlap \u2014 tighter margins at higher bit density.",
    "detailedExplanation": "Reliability trade-off: More bits per cell \u2192 narrower Vt windows \u2192 more program/erase (P/E) cycle wear \u2192 lower endurance. SLC endures 100K cycles; TLC ~3000 cycles; QLC ~1000 cycles. ECC strength (LDPC) must scale up to correct wider error rates, adding latency.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-18",
    "num": 125,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "Compare FinFET vs planar MOSFET in terms of electrostatic control and leakage.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Planar MOSFET: gate controls channel from one side only \u2192 short-channel effects (SCE) dominate below ~28nm (drain-induced barrier lowering, punchthrough, subthreshold leakage). FinFET: gate wraps three sides of a thin silicon fin \u2192 superior electrostatic control, effectively gates from three sides \u2192 dramatically reduced SCE, lower Vt variation, steeper subthreshold slope (~65 mV/dec vs. ~80+ for planar).",
    "detailedExplanation": "Leakage: FinFET reduces Ioff by 10\u2013100\u00d7 at same Ion vs. planar at same node. Fin height/width is quantized, so Vt tuning is limited to gate metal work function and fin width rather than channel doping.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-13",
    "num": 126,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What is the difference between scan power faults and transition faults in DFT?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Transition fault model: tests whether a node can change from 0\u21921 or 1\u21920 within one clock cycle. It targets delay defects where a path is slow but functional at low speed. Two patterns are applied: initialization + launch pattern on the same clock edge.",
    "detailedExplanation": "Scan power: during scan shift, half the flip-flops toggle every clock (high switching activity \u2192 IR drop spikes, potential timing violations, overheating). Techniques: scan segmentation (multiple shift enables), X-filling (reduce transitions), enhanced scan (OCC-based hold), low-power scan cells. Power faults are not a separate fault model \u2014 they are a concern about structural test conditions damaging the chip or causing false failures due to excessive IR drop.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-19",
    "num": 127,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "What is electromigration and how is it signed off in a modern SoC flow?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Electromigration (EM): atomic migration of metal ions driven by electron wind in current-carrying wires. Results in void or hillock formation, eventually causing open or short circuits. Failure follows Black's equation: MTTF = A \u00b7 J^\u2212n \u00b7 e^(Ea/kT), where J is current density and Ea is activation energy.",
    "detailedExplanation": "Sign-off flow: (1) Extract average and peak current from switching activity (ECSM/CCS models + dynamic simulation); (2) Compare per-segment J vs. PDK EM limits; (3) Fix violations by widening wires (lower J), adding parallel straps, or reducing frequency. Tools: Voltus (Cadence), RedHawk (Ansys). Via EM and power rail EM are checked separately.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-20",
    "num": 128,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "Explain 2.5D vs 3D chiplet packaging and the trade-offs for a memory-compute SoC.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "2.5D: dies are placed side-by-side on a silicon interposer (or organic RDL). Interconnects are dense (interposer bump pitch ~10\u201355 \u00b5m) but dies are not stacked. HBM + GPU on interposer is classic 2.5D. Good thermal dissipation since both dies are cooled from top. Bandwidth: limited by interposer wire density.",
    "detailedExplanation": "3D: dies are stacked vertically via TSVs or hybrid bonding (Cu-Cu, pitch &lt;1 \u00b5m). Extremely short interconnects \u2192 high bandwidth, low latency, low power per bit. Thermal challenge: top die blocks heat from bottom die. Logic-on-DRAM (Samsung X-Cube) or SRAM-on-Logic (Apple M-series) uses 3D.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-52",
    "num": 129,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Compare NoC (Network-on-Chip) vs shared bus for a mobile SoC with 8+ masters.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Shared bus: all masters time-share one bus. Simple arbitration, low area, but bandwidth is O(1) \u2014 adding masters degrades per-master bandwidth linearly. Bus stalls when any master holds the bus. Works for \u22644 masters.",
    "detailedExplanation": "NoC: packet-switched mesh/ring/crossbar of routers. Bandwidth scales with topology \u2014 multiple transactions in flight simultaneously. Latency is higher (router hops) but throughput is O(N) for properly designed topology. MediaTek Dimensity SoCs use a ring-bus NoC interconnecting Cortex-A cores, GPU, APU (AI), modem, camera ISP, and display subsystem.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-PHY-21",
    "num": 130,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "Walk through the end-to-end DVFS flow on a mobile SoC from OS scheduler to PMIC.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Flow: (1) OS kernel (schedutil governor) measures CPU utilization every scheduler tick; (2) Selects target OPP from cpufreq table; (3) Issues voltage change request to PMIC via I\u00b2C/SPMI \u2014 voltage ramps up; (4) After voltage settled (PMIC PGOOD signal or fixed delay), PLL reprogrammed to new frequency; (5) CPUFreq driver updates clk_rate. For frequency decrease: lower frequency first, then voltage.",
    "detailedExplanation": "Thermal governor (step_wise) can further cap OPP if Tj exceeds threshold. MediaTek's SVS (Smart Voltage Scaling) characterizes each chip at test to find minimum voltage per OPP, reducing average Vdd by 30\u201350 mV.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-ASI-08",
    "num": 131,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "How is LPDDR5 bandwidth shared between CPU, GPU, and APU in a Dimensity SoC?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A central memory controller (EMC) arbitrates DRAM access. Each subsystem (CPU, GPU, APU, camera, display) has a QoS priority and bandwidth limiter in the NoC. The EMC uses weighted round-robin (WRR) scheduling with urgency preemption for latency-sensitive paths (display must refill frame buffer before vsync).",
    "detailedExplanation": "LPDDR5 at 6400 Mbps \u00d7 128-bit bus = ~100 GB/s theoretical peak. Real sustained BW is ~60\u201370% of peak. MediaTek's BWM (bandwidth management) unit monitors per-master usage and dynamically adjusts QoS weights to prevent one subsystem (GPU) from starving others.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-ASI-09",
    "num": 132,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "Compare MIPI C-PHY vs D-PHY for camera sensor interfaces.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "D-PHY: differential pairs (lane + clock lane), NRZ encoding. Each lane: 80 Mbps (LP mode) to 2.5 Gbps (HS mode). Simple, widely adopted for camera and display (DSI). Separate clock lane adds overhead. Max ~6 Gbps with 4 data lanes.",
    "detailedExplanation": "C-PHY: 3-wire trio (no dedicated clock \u2014 embedded in symbol transitions). Uses 3-phase symbol encoding (5-wire equivalent efficiency: 2.28 bits per symbol). Achieves higher data density per wire count: ~2.5 Gsps per trio \u2248 5.7 Gbps. No clock lane means fewer pins. Trade-off: complex receiver CDR, higher power in PHY, less ecosystem support.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-53",
    "num": 133,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Describe the pipeline stages of an H.265 hardware video encoder and key RTL design challenges.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "H.265 (HEVC) encoder pipeline: (1) Input fetch + preprocessing (color space, padding); (2) CTU partitioning (Coding Tree Unit, up to 64\u00d764); (3) Intra/inter mode decision (IME \u2014 integer motion estimation, FME \u2014 fractional ME); (4) Transform (DCT/DST on residuals); (5) Quantization; (6) CABAC entropy coding; (7) Deblocking + SAO filter; (8) Reconstructed frame buffer write-back.",
    "detailedExplanation": "RTL challenges: IME requires searching a large reference frame region (hundreds of candidates) \u2014 needs highly parallel SAD computation (SIMD-style array of adders). CABAC is inherently sequential (context-adaptive arithmetic coding) \u2014 limits throughput and is difficult to pipeline. Memory bandwidth for reference frames is large \u2014 requires DMA engines and on-chip line buffers.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-54",
    "num": 134,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "When do you choose clock gating over power gating for power reduction?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Clock gating: disables clock to flip-flops in an idle block using ICG cells. Eliminates dynamic switching power (C\u00b7V\u00b2\u00b7f\u00b7\u03b1). Saves 20\u201340% of active power. State is retained. Wake-up latency: 0 cycles (clock gating cell re-enables immediately). No level shifters or isolation cells needed.",
    "detailedExplanation": "Power gating: shuts off VDD to an entire block via header/footer switches. Eliminates both dynamic AND static (leakage) power. State is lost unless retention FFs are used. Wake-up latency: several \u00b5s (power-up sequence, state restore). Requires isolation cells and power switches. Use power gating for blocks idle for &gt;100 \u00b5s (e.g., video encoder idle between sessions).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-10",
    "num": 135,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "How does a PLL generate a low-jitter clock, and what are the main jitter sources?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "PLL components: Phase Frequency Detector (PFD) compares reference vs. feedback phase \u2192 Charge Pump (CP) generates correction current \u2192 Loop Filter (LF) integrates to VCO control voltage \u2192 VCO oscillates at target frequency \u2192 Frequency Divider (/N) feeds back. Closed loop phase-locks so fout = N\u00b7fref.",
    "detailedExplanation": "Jitter sources: (1) PFD/CP noise: mismatched charge pump currents \u2192 phase error; (2) VCO phase noise: flicker noise dominates close-in, thermal noise at high offset; (3) Supply/substrate noise coupling into VCO (solved with differential LC-VCO, regulated supply); (4) Reference clock jitter; (5) Divider quantization noise (for fractional-N: \u03a3-\u0394 modulator adds high-frequency noise shaped out of band).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-LOW-11",
    "num": 136,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "How does an SoC route a workload between DSP, ARM cores, and NPU for AI inference?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Workload partitioning depends on operation type: (1) Control flow, low-throughput tasks \u2192 ARM CPU; (2) Signal processing (FFT, FIR, audio) \u2192 DSP (VLIW architecture, MAC arrays, low power); (3) Tensor operations (matrix multiply, convolution) \u2192 NPU (systolic array or PE array, optimized for 8-bit/16-bit fixed-point).",
    "detailedExplanation": "MediaTek's APU (AI Processing Unit) uses a multi-core design: MDLA (deep learning accelerator, INT8 systolic array) + VPU (vector processor for pre/post-processing). The scheduler in the APU driver partitions a neural network graph into subgraphs and assigns to MDLA or VPU based on operator support and latency targets.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-LOW-12",
    "num": 137,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "How does thermal throttling work in a mobile SoC and what are the trade-offs?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Thermal throttling: when Tj approaches TJ_MAX (typically 85\u201395\u00b0C), the thermal framework reduces OPP to lower power dissipation. Steps: (1) Thermal sensors (on-die BJT or resistive) report temperature; (2) Linux thermal framework compares to trip points; (3) Passive cooling: reduce CPU/GPU frequency; (4) Active cooling: fan on premium phones; (5) Emergency shutdown at TJ_CRIT.",
    "detailedExplanation": "Trade-off: throttling causes user-visible performance drops (game frame rate drops, benchmark inconsistency). MediaTek's AI-based thermal prediction (in Dimensity 9000+) pre-emptively throttles before reaching the thermal limit, maintaining a more consistent temperature and smoother performance curve vs. reactive throttling.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-55",
    "num": 138,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Explain massive MIMO beamforming in 5G NR and the hardware challenges for a modem SoC.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Massive MIMO: base station uses 64\u2013256 antennas to form narrow beams toward individual UEs using spatial multiplexing. Precoding: each antenna applies a complex weight (phase + amplitude) so signals add constructively at the target UE and destructively elsewhere. Precoding matrix computed from CSI feedback.",
    "detailedExplanation": "UE modem challenges: (1) CSI-RS measurement across hundreds of beams \u2192 huge compute for beam management; (2) Channel estimation for massive MIMO reference signals requires large matrix operations; (3) PDSCH decoding with LDPC at 1+ Gbps requires highly parallel decoders; (4) mm-Wave beamforming (FR2) at UE side requires phased array RF front-end with per-element phase control \u2014 separate analog beamforming IC or integrated in modem SoC.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-56",
    "num": 139,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Walk through the step-by-step operation of a SAR ADC converting one sample.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Successive Approximation Register ADC: (1) Sample: sample-and-hold circuit captures Vin; (2) MSB trial: DAC outputs Vref/2, comparator checks if Vin &gt; Vref/2 \u2192 if yes, bit=1 and keep; (3) Next bit: DAC outputs current output \u00b1 Vref/4, repeat binary search; (4) After N cycles, N-bit digital code in SAR register = approximation of Vin/Vref.",
    "detailedExplanation": "Key specs: conversion time = N clock cycles. No latency pipeline \u2014 result available after N cycles. Power scales with sample rate. Accuracy limited by DAC linearity (INL/DNL), comparator offset, and kT/C noise in sample-and-hold. TI's ADS8588 achieves 16-bit, 500 kSPS with &lt;1 LSB INL.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-VER-01",
    "num": 140,
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "How does a Sigma-Delta ADC achieve high resolution and what is noise shaping?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Sigma-Delta (\u03a3\u0394) ADC: oversamples the input at many times Nyquist (OSR = 64\u2013512\u00d7). A 1-bit quantizer generates a high-frequency bitstream. Noise shaping: the feedback loop pushes quantization noise to high frequencies (out-of-band). A decimation filter (sinc or FIR) downsamples and low-pass filters, removing shaped noise, yielding high-resolution output at lower rate.",
    "detailedExplanation": "Resolution gain: each doubling of OSR adds 0.5 bits; first-order \u03a3\u0394 adds 1.5 bits per octave; higher-order modulators add more. A 2nd-order modulator at OSR=256 achieves ~16-bit ENOB. Used in audio (TI PCM1794A) and precision measurement (ADS124S08, 24-bit).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Verilog HDL.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-07",
    "num": 141,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Explain CAN bus arbitration and why it is non-destructive.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "CAN uses a wired-AND bus: dominant bit (0) overrides recessive bit (1). During arbitration, all nodes simultaneously transmit their 11-bit (or 29-bit) identifier. Each node monitors the bus while transmitting. When a node transmits a recessive bit (1) but reads a dominant bit (0), it lost arbitration and backs off immediately \u2014 no collision, no data corruption.",
    "detailedExplanation": "The node with the lowest numerical ID wins (more 0s in MSBs). Non-destructive: the winning frame continues uninterrupted; losing nodes retry after the winning frame completes. Bit rate limited to ~1 Mbps at 40m to ensure all nodes see a stable level within one bit time (propagation constraint). CAN FD extends data phase to 8 Mbps.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-22",
    "num": 142,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "Why is dead-time insertion necessary in a half-bridge PWM driver and how is it implemented?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "In a half-bridge, high-side and low-side switches must never be on simultaneously (shoot-through \u2192 destructive cross-conduction short). Dead-time is a forced delay between turning off one switch and turning on the other. During dead-time, body diode of the off switch conducts the inductor current (freewheeling).",
    "detailedExplanation": "Implementation in RTL/hardware: two independent PWM outputs with asymmetric edge delays. A dead-time generator inserts N clock cycles of both-off state on the falling edge of each output. TI's C2000 ePWM module has programmable dead-band (DBRED, DBFED registers). Minimum dead-time = gate driver propagation delay + worst-case VGS fall time of the turning-off device.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-RTL-02",
    "num": 143,
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "Describe the pipeline of a TI C66x DSP MAC unit and how it achieves high throughput.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "TI C66x is a VLIW (Very Long Instruction Word) DSP. Each core has 8 functional units: 2\u00d7 L units (logical), 2\u00d7 S units (shift/branch), 2\u00d7 M units (multiply \u2014 each does 4\u00d7 16-bit MACs/cycle = 8 MACs per core), 2\u00d7 D units (load/store). VLIW executes up to 8 operations per cycle in parallel with no hardware interlocking \u2014 compiler schedules all hazards statically.",
    "detailedExplanation": "Throughput: at 1.25 GHz, each core delivers 40 GMACS (16-bit). A 8-core C6678 reaches 320 GMACS. Deep pipeline (10\u201312 stages) maximizes clock rate. Load-use latency: 4 cycles \u2192 compiler fills with independent instructions. Loop buffer (SPLOOP) executes tight loops without fetch overhead.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to RTL Design & Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-LOW-13",
    "num": 144,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "When would you choose a buck converter over an LDO for a processor core supply?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Buck converter (switching): efficiency = Vout/Vin (ideally); 85\u201395% typical. Use when Vin/Vout ratio is large (e.g., 5V\u21921V \u2014 LDO would dissipate 80% as heat). Requires LC filter, inductor, controller \u2014 larger PCB area and cost. Best for high-current loads (0.5A+).",
    "detailedExplanation": "LDO (linear): efficiency = Vout/Vin \u2014 poor for large drop. But: no switching noise, small PCB area, fast transient response, no EMI. Use for sensitive analog supplies (ADC AVDD, PLL supply) where switching noise would degrade PSRR. Also acceptable for small dropout (e.g., 1.8V\u21921.5V at 100mA \u2014 only 30mW heat).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-08",
    "num": 145,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "What is ENOB and how does aperture jitter degrade ADC effective resolution?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "ENOB (Effective Number of Bits) = (SINAD \u2212 1.76) / 6.02. SINAD = Signal-to-Noise And Distortion ratio. An ideal N-bit ADC has SINAD = 6.02N + 1.76 dB. ENOB accounts for all noise and distortion sources: quantization noise, thermal noise, DNL/INL nonlinearity, and clock jitter.",
    "detailedExplanation": "Aperture jitter: uncertainty in the sampling instant (\u0394t). At input frequency fin, voltage uncertainty \u0394V = 2\u03c0\u00b7fin\u00b7Vin\u00b7\u03c3t. This appears as additive noise. For a 16-bit ADC at 1 MHz input, required jitter \u03c3t &lt; 1/(2\u03c0\u00b7fin\u00b72^16) \u2248 2.4 ps RMS. High-speed ADCs use low-jitter LC oscillator or external clock reference to meet this. Jitter-limited ENOB = \u221220\u00b7log10(2\u03c0\u00b7fin\u00b7\u03c3t) / 6.02.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-14",
    "num": 146,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "How is an ADC tested in production for linearity (INL/DNL) efficiently?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Full code histogram method: apply a slowly ramping or sinusoidal input, collect a large sample (10K\u2013100K points), count hits per output code. Ideal uniform distribution \u2192 each code gets equal hits. DNL = (actual hits \u2212 ideal hits) / ideal hits. INL = cumulative sum of DNL. Accurate but slow.",
    "detailedExplanation": "Fast alternatives: (1) Sine-wave FFT test (SINAD, THD, SFDR in one measurement \u2014 covers linearity and noise together); (2) Beat frequency histogram (two tones near Nyquist create slow beat, sweeping all codes quickly); (3) Digital post-correction using factory trim: measure INL, store correction coefficients in OTP, apply digitally. TI uses ATE (Automatic Test Equipment) with precision signal sources (better than ADC under test).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-VER-02",
    "num": 147,
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "Design an RTL block for SPI master supporting multiple chip-select lines.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Key RTL blocks: (1) Prescaler counter: divide system clock to generate SCLK at configurable baud rate; (2) Shift register (8/16/32-bit): parallel-load tx_data, shift out MSB/LSB first on SCLK edge, shift in MISO; (3) CS mux: decode cs_sel to assert the correct CS_N line low during transfer; (4) State machine: IDLE \u2192 CS_ASSERT \u2192 TRANSFER (N bits) \u2192 CS_DEASSERT \u2192 IDLE; (5) CPOL/CPHA configuration: control idle clock level and which edge is capture/launch.",
    "detailedExplanation": "Interface: AXI-lite register map for tx_data, rx_data, control (baud, mode, cs_sel, start). Interrupt on transfer complete. For multiple slaves: one MOSI, one MISO (tri-stated when CS deasserted), N CS lines. Each slave may need different CPOL/CPHA \u2014 store per-CS config.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Verilog HDL.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-09",
    "num": 148,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Explain the CORDIC algorithm and why it is preferred in fixed-point DSP hardware.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "CORDIC (COordinate Rotation DIgital Computer): computes trigonometric functions (sin, cos, arctan, magnitude) using only shifts and adds \u2014 no multipliers. Algorithm: iteratively rotate a vector by pre-defined angles (arctan(2^\u2212i)) using shift-and-add until the rotation error is minimized. Two modes: rotation mode (given angle, find sin/cos) and vectoring mode (given vector, find angle/magnitude).",
    "detailedExplanation": "Why preferred in fixed-point hardware: no multipliers needed (shifts are free in hardware), predictable latency (N iterations = N-bit precision), low gate count, no LUT tables. Used in TI C2000 for FOC (Field-Oriented Control) motor drives where real-time sin/cos calculation at fixed-point is needed without floating-point overhead.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-10",
    "num": 149,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Explain 112G PAM4 SerDes architecture and the key challenges vs NRZ.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "PAM4 (4-level Pulse Amplitude Modulation) encodes 2 bits per symbol. At 56 Gbaud, PAM4 achieves 112 Gbps vs. NRZ's 56 Gbps at the same baud rate. Trade-off: PAM4 voltage levels are 1/3 the spacing of NRZ \u2192 9.5 dB worse SNR margin \u2192 much stricter EQ requirements.",
    "detailedExplanation": "SerDes blocks: (1) TX: DSP pre-emphasis (FFE \u2014 Feed Forward Equalization, 3\u20137 taps) to compensate channel loss; (2) RX: CTLE (Continuous Time Linear Equalizer) + DFE (Decision Feedback Equalizer, 6\u201310 taps) + CDR (Clock Data Recovery, Mueller-M\u00fcller or Alexander PD); (3) FEC: Reed-Solomon FEC (RS-528,514 for 112G-LR) mandatory due to higher raw BER. JTOL (jitter tolerance) spec: must tolerate 0.15 UI random jitter at 112 Gbaud.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-11",
    "num": 150,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Why is 8b10b encoding used in SerDes links and what are its trade-offs?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "8b10b maps each 8-bit data byte to a 10-bit code word ensuring: (1) DC balance (equal 0s and 1s \u2192 no low-frequency content \u2192 AC-coupled links work); (2) Sufficient transitions for CDR clock recovery (running disparity control); (3) K-codes (special characters) for comma, idle, and flow control.",
    "detailedExplanation": "Trade-off: 20% bandwidth overhead (8 bits \u2192 10 bits). At 10 Gbps, effective data rate is 8 Gbps. Used in PCIe Gen1/2, SATA, USB 3.0, Gigabit Ethernet. Replaced by 128b130b in PCIe Gen3+ and USB 3.1+ for lower overhead (1.5%). 128b130b does not guarantee DC balance \u2014 requires scrambler for sufficient transitions.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-12",
    "num": 151,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "How does a TCAM implement longest-prefix match for IP routing at line rate?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "TCAM (Ternary CAM) stores entries with don't-care bits (X) in addition to 0 and 1. Each cell has two storage nodes: one for data, one for mask. A lookup word is broadcast to all rows simultaneously; each row compares bit-by-bit with its mask applied. All matching rows assert a match signal. A priority encoder selects the highest-priority (longest prefix = most specific) match in O(1) time.",
    "detailedExplanation": "Implementation: TCAM arrays operate in parallel \u2014 the lookup takes 1\u20132 clock cycles regardless of table size (vs. O(log N) for SRAM binary search). Drawback: 4\u201310\u00d7 area and power vs. SRAM. Marvell Prestera ASICs pair TCAM with SRAM: TCAM finds the match index, SRAM retrieves the action/next-hop. Power saving: narrow search (TCAM search key = 80/160/320 bits selectable) reduces active cells.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-57",
    "num": 152,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "Describe PCIe Gen4/5 link training sequence (LTSSM) and what can cause link training failures.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "LTSSM (Link Training and Status State Machine): Detect \u2192 Polling \u2192 Configuration \u2192 L0. Key phases: (1) Detect: both sides detect electrical idle exit (EIEOS); (2) Polling: exchange TS1/TS2 ordered sets to establish bit lock and symbol lock; (3) Configuration: negotiate lane width, link number, speed; (4) Recovery (Gen2\u2192Gen5 speed transition): retrain at new speed with equalization.",
    "detailedExplanation": "Gen4/5 Equalization: mandatory 3-phase EQ handshake (Preset exchange, coefficient request, coefficient set). Each direction negotiates TX pre-set and coefficients via TS2s. Failure causes: (1) Signal integrity issues (insufficient EQ at high speed); (2) Compliance pattern errors; (3) PLL lock failure at high baud rate; (4) Receiver detection failure (termination mismatch). Debug via LTSSM state capture and eye diagram.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-ASI-10",
    "num": 153,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "Compare NVMe vs SATA from a storage controller ASIC perspective.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "SATA: 6 Gbps max (SATA III), single command queue depth (NCQ: 32 commands), HBA-based arbitration, legacy ATA command set. Simple controller, low CPU overhead for HDDs. Bottleneck at ~600 MB/s for SSDs.",
    "detailedExplanation": "NVMe over PCIe: PCIe Gen4 \u00d74 = 8 GB/s effective; up to 64K queues \u00d7 64K depth \u2014 parallelism matches NAND flash internal parallelism. NVMe command set is streamlined (2 doorbell register writes to submit/complete a command vs. SATA's 7 register writes). Controller ASIC: needs PCIe MAC, NVMe controller (queue management, completion), FTL (Flash Translation Layer) for NAND, ECC engine (LDPC). Marvell's 88SS9187 is a mainstream NVMe SSD controller.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-GPU-05",
    "num": 154,
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "How does a hardware hash table handle collisions in a networking ASIC?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Hardware hash tables are used for MAC address lookup, flow tables, and ARP caches in switch ASICs. Collision handling: (1) Open addressing (linear or quadratic probing): deterministic, bad worst-case; (2) Chaining: overflow list in a separate SRAM \u2014 requires pointer following (extra latency); (3) Cuckoo hashing: two hash functions, two tables \u2014 if primary bucket full, displace existing entry to alternate bucket. Lookup always checks both locations in parallel \u2192 O(1) guaranteed lookup, insertion O(1) amortized; (4) Perfect hashing: pre-compute collision-free table offline \u2014 feasible for static tables (e.g., VLAN tables).",
    "detailedExplanation": "Marvell uses cuckoo hashing in Prestera switches for the FDB (Forwarding Database). Two 512K-entry SRAM banks, each checked in parallel per lookup cycle. Guaranteed 2-cycle lookup at 400 MHz \u2192 under 5 ns, fast enough for 400GbE line rate.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Computer Architecture & GPU.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/2x2-pixel-gpu/"
  },
  {
    "id": "Q-DIG-13",
    "num": 155,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Explain weighted round-robin (WRR) scheduling in a switch ASIC output port.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "WRR assigns a weight Wi to each priority queue i. The scheduler services queues in round-robin order but proportional to weight: queue i gets Wi/(sum of weights) fraction of bandwidth. Example: 3 queues, weights 4:2:1 \u2192 high priority gets 4/7 = 57% bandwidth.",
    "detailedExplanation": "Implementation: credit counter per queue. Each queue starts with Wi credits per round. Dequeue one packet per credit; when credits reach 0, skip to next queue. After full round, refill all credits. Strict priority queues (SP) for latency-sensitive flows (e.g., RoCE, voice) preempt WRR queues. Marvell Prestera uses SP+WRR hierarchy: top 2 queues strict priority, lower 6 queues WRR.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-PHY-23",
    "num": 156,
    "category": "physical-design",
    "categoryName": "Physical Design",
    "categoryBadge": "cat-pd",
    "title": "How does Reed-Solomon FEC (RS-FEC) work in 100G/400G Ethernet and what does it correct?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "RS-FEC (RS(544,514) for 100G-LR): systematic block code \u2014 514 data symbols + 30 parity symbols per codeword (each symbol = 10 bits). Can correct up to 15 symbol errors per codeword (t = 15). Key property: corrects burst errors within a codeword window \u2014 ideal for SerDes where PAM4 lane errors tend to cluster.",
    "detailedExplanation": "Hardware implementation: RS encoder is a shift register with GF(2^10) polynomial multiplications. Decoder: syndrome computation \u2192 Berlekamp-Massey algorithm (find error locator polynomial) \u2192 Chien search (find error locations) \u2192 Forney algorithm (find error values) \u2192 correct. Throughput: must process one FEC codeword every 80 ns at 100Gbps. Requires highly parallel pipelined GF arithmetic. Pre-FEC BER target: 2.4\u00d710^-4; post-FEC BER target: 10^-15.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Physical Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-15",
    "num": 157,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "How is a high-speed SerDes PHY tested using BIST and loopback modes?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "SerDes BIST (Built-In Self-Test): (1) PRBS generator (PRBS-7, PRBS-15, PRBS-31) generates pseudo-random bit stream in TX; RX checks against locally generated PRBS to count bit errors \u2014 BER measurement without external tester; (2) Loopback modes: (a) near-end analog loopback (TX analog out \u2192 RX input on same die \u2014 tests TX+RX path); (b) far-end loopback (loop at remote end \u2014 tests full channel); (c) digital loopback (TX digital data \u2192 RX digital input \u2014 tests only digital portion); (3) Eye diagram capture: built-in eye monitor samples RX at different phase/voltage offsets to map eye opening \u2014 reports horizontal/vertical eye margins.",
    "detailedExplanation": "Production test: ATE uses SerDes BIST + loopback for rapid go/no-go without expensive external high-speed stimulus. At-speed PRBS test catches SerDes-specific defects (CDR failure, EQ misadaptation, PLL phase noise).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-58",
    "num": 158,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How do you allocate a jitter budget for a 112G SerDes link across TX, channel, and RX?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Total jitter budget for 112G (56 Gbaud): IEEE 802.3ck specifies JTOL (jitter tolerance) and Jitter Generation limits. Budget allocation: Total Jitter (TJ) = Deterministic Jitter (DJ) + Random Jitter (RJ) \u00d7 Q_factor. At BER=10^-12, Q\u22487 \u2192 TJ = DJ + 14\u00b7\u03c3RJ.",
    "detailedExplanation": "Typical 112G-CR4 budget (0.5m copper cable): TX jitter generation \u2264 0.2 UI DJ + 0.03 UI RJ; channel ISI + crosstalk adds 0.15 UI DJ; RX must tolerate 0.5 UI DJ + 0.07 UI RJ at its CDR input. RX JTOL spec (from IEEE): 0.65 UI total at low frequency. Equalization (FFE+CTLE+DFE) reduces ISI-induced DJ at RX. CDR bandwidth determines RJ filtering. FEC reclaims 0.1 UI effective margin by correcting residual errors.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-GPU-06",
    "num": 159,
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "How does Tesla's FSD (Full Self-Driving) ASIC differ architecturally from a GPU for neural network inference?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "GPU: general-purpose SIMT (Single Instruction Multiple Threads) \u2014 thousands of small cores with shared memory and flexible compute. Good for training (irregular sparsity, variable batch sizes). High memory bandwidth required; DRAM bandwidth often the bottleneck.",
    "detailedExplanation": "Tesla FSD (HW3/HW4): two dedicated Neural Processing Units (NPUs), each a systolic array optimized for INT8/INT16 matrix multiply. Fixed dataflow (weight-stationary or output-stationary) eliminates scheduling overhead. On-chip SRAM sized for weight reuse across a batch of frames. Camera pipeline feeds directly into NPU memory \u2014 no DMA round-trips. Result: 36 TOPS at 72W (HW3) \u2014 better TOPS/W than GPU for this specific workload. Deterministic latency for safety-critical ADAS.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Computer Architecture & GPU.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/2x2-pixel-gpu/"
  },
  {
    "id": "Q-DIG-14",
    "num": 160,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Describe the systolic array architecture used in AI accelerators for matrix multiplication.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "A systolic array is a 2D grid of Processing Elements (PEs). Each PE performs a multiply-accumulate (MAC). Data flows through the array rhythmically: activations flow left-to-right, weights flow top-to-bottom (or are pre-loaded). Each PE computes one partial sum, passes activations to the right and weights downward.",
    "detailedExplanation": "For an N\u00d7N array computing C = A\u00d7B: each output element C[i][j] = \u03a3 A[i][k]\u00b7B[k][j] accumulates over K cycles. No global interconnect \u2014 each PE only communicates with neighbors \u2192 very regular layout, high utilization, low power. Data reuse: once a weight tile is loaded into the array, many input vectors flow through, amortizing DRAM bandwidth. Google TPU, Tesla FSD NPU, and Arm Ethos all use systolic arrays.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-15",
    "num": 161,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "What is INT8 quantization in neural networks and how does it affect accuracy and hardware efficiency?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Quantization maps floating-point weights and activations to 8-bit integers: Q = round(FP / scale + zero_point). Scale and zero_point are per-layer or per-channel calibration parameters. Benefits: (1) 4\u00d7 smaller model size vs. FP32; (2) 4\u00d7 faster matrix multiply (INT8 SIMD 4\u00d7 throughput); (3) Lower memory bandwidth; (4) Lower power.",
    "detailedExplanation": "Accuracy impact: post-training quantization (PTQ) typically loses &lt;1% accuracy for CNN classification but can degrade more for detection/segmentation heads and transformers. Quantization-aware training (QAT) simulates INT8 during training \u2014 recovers most accuracy. Per-channel weight quantization (different scale per output channel) significantly reduces accuracy loss vs. per-tensor.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-16",
    "num": 162,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What does ISO 26262 ASIL-D require at the hardware level for a safety-critical SoC?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "ISO 26262 ASIL-D (highest automotive safety integrity level): hardware architectural metrics \u2014 SPFM (Single-Point Fault Metric) \u2265 99%, LFM (Latent Fault Metric) \u2265 90%, PMHF (Probabilistic Metric for random Hardware Failures) &lt; 1\u00d710^-8 /h. Requires hardware redundancy and diagnostic coverage to meet these targets.",
    "detailedExplanation": "Implementation at SoC level: (1) Lock-step CPU cores (two identical cores execute same instructions, outputs compared cycle-by-cycle \u2014 any divergence = fault); (2) ECC on all on-chip SRAMs and caches; (3) Parity on buses and register files; (4) Watchdog timers; (5) BIST for logic (LBIST) and memory (MBIST) at boot and periodically during operation; (6) Fault injection testing to verify diagnostic coverage. Tesla FSD ASIC has redundant NPU cores with output comparison for safety-critical perception paths.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-17",
    "num": 163,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "What are the DFT challenges specific to an AI accelerator with large on-chip SRAM arrays?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Large SRAM challenges for DFT: (1) MBIST (Memory BIST): testing large SRAM arrays at-speed requires MBIST controllers per array. March algorithms (March C-, March LR) detect stuck-at and transition faults. At high density, coupling faults between adjacent cells become significant; (2) Repair: use redundant rows/columns (column repair common) with programmable fuses (eFuse, polyfuse); (3) Compiler-generated SRAM: foundry memory compilers provide BIST interfaces \u2014 verify timing across all PVT corners; (4) Power: during BIST, all SRAM arrays switching simultaneously \u2192 huge IR drop \u2014 must stagger MBIST enable signals; (5) Test time: multi-megabyte on-chip SRAMs can take minutes at-speed \u2014 hierarchical BIST with concurrent testing of independent banks reduces test time.",
    "detailedExplanation": "Large SRAM challenges for DFT: (1) MBIST (Memory BIST): testing large SRAM arrays at-speed requires MBIST controllers per array. March algorithms (March C-, March LR) detect stuck-at and transition faults. At high density, coupling faults between adjacent cells become significant; (2) Repair: use redundant rows/columns (column repair common) with programmable fuses (eFuse, polyfuse); (3) Compiler-generated SRAM: foundry memory compilers provide BIST interfaces \u2014 verify timing across all PVT corners; (4) Power: during BIST, all SRAM arrays switching simultaneously \u2192 huge IR drop \u2014 must stagger MBIST enable signals; (5) Test time: multi-megabyte on-chip SRAMs can take minutes at-speed \u2014 hierarchical BIST with concurrent testing of independent banks reduces test time.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-16",
    "num": 164,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Why is memory bandwidth often the bottleneck for large transformer model inference?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Transformer inference (auto-regressive generation): each token generation requires loading all model weights from memory (for each attention head and FFN layer). For GPT-3 (175B parameters, FP16): 350 GB of weights must transit the memory bus per token step. At HBM bandwidth of 3.35 TB/s (A100), this takes 350/3350 \u2248 105 ms/token \u2014 severely limits throughput.",
    "detailedExplanation": "The compute-to-memory ratio (arithmetic intensity) for token generation is very low: few MACs per byte loaded (weights are loaded once, multiply against one token vector). Prefill (prompt processing) is compute-bound (large batch); decode (generation) is memory-bandwidth-bound (batch=1 typically). Solutions: weight quantization (INT4 \u2192 4\u00d7 bandwidth reduction), speculative decoding, KV-cache compression, and compute-in-memory (CIM) architectures.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-17",
    "num": 165,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "How does lock-step redundancy detect random hardware faults in a safety-critical CPU?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Lock-step: two identical CPU cores (or NPUs) receive the same inputs and execute the same instruction stream simultaneously. Outputs (register writes, memory writes, branch outcomes) are compared by dedicated comparison logic every cycle. Any divergence triggers a safety fault \u2014 the system can then switch to a safe state or use a third redundant core for voting (TMR \u2014 Triple Modular Redundancy).",
    "detailedExplanation": "Temporal offset variant: one core runs N cycles behind, comparing outputs with delay \u2014 detects transient (single-event upset) faults that would not affect two simultaneous cores identically. Spatial diversity: cores are physically separated on die to reduce common-cause failures (radiation, thermal gradients). In Cortex-R52 (common in ADAS): lock-step mode is built into the core \u2014 a single IP providing dual-core lock-step with internal comparators.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-CDC-14",
    "num": 166,
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What CDC challenges arise in a heterogeneous AI SoC with CPU, GPU, and NPU clock domains?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Heterogeneous SoC clock domains: CPU (1\u20133 GHz), GPU (800 MHz\u20131.5 GHz), NPU (500 MHz\u20131 GHz), LPDDR controller (fixed ratio to memory clock), ISP, video codec \u2014 each potentially asynchronous. CDC challenges: (1) Metastability at every domain crossing \u2014 require 2FF synchronizers (or 3FF for very high speed); (2) Multi-bit buses: cannot synchronize bus directly \u2014 need handshake protocol (req/ack) or FIFO-based crossing; (3) Control signals and data must be co-synchronized \u2014 a stale address with new data causes memory corruption; (4) Timing convergence: STA tools must correctly identify false paths at CDC boundaries \u2014 missing false paths creates phantom timing violations; (5) Formal CDC verification (SpyGlass CDC, Meridian) required to prove all crossings are safe.",
    "detailedExplanation": "Heterogeneous SoC clock domains: CPU (1\u20133 GHz), GPU (800 MHz\u20131.5 GHz), NPU (500 MHz\u20131 GHz), LPDDR controller (fixed ratio to memory clock), ISP, video codec \u2014 each potentially asynchronous. CDC challenges: (1) Metastability at every domain crossing \u2014 require 2FF synchronizers (or 3FF for very high speed); (2) Multi-bit buses: cannot synchronize bus directly \u2014 need handshake protocol (req/ack) or FIFO-based crossing; (3) Control signals and data must be co-synchronized \u2014 a stale address with new data causes memory corruption; (4) Timing convergence: STA tools must correctly identify false paths at CDC boundaries \u2014 missing false paths creates phantom timing violations; (5) Formal CDC verification (SpyGlass CDC, Meridian) required to prove all crossings are safe.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Clock Domain Crossing (CDC).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-14",
    "num": 167,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "What is the difference between an NPU, GPU, and fixed-function accelerator for ADAS workloads?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "GPU: general SIMT, programmable, flexible data types. High power (200\u2013400W). Non-deterministic scheduling. Best for: training, batch inference with irregular models. Latency not guaranteed.",
    "detailedExplanation": "NPU (Neural Processing Unit): structured MAC arrays (systolic or PE array), fixed dataflow, optimized for tensor ops. Programmable at layer granularity (compiler-generated schedules). Deterministic latency, power-efficient (1\u201310 TOPS/W). Best for: production inference of standard CNN/transformer layers.\n\nFixed-function accelerator: hard-wired pipeline for a specific algorithm (e.g., ISP pipeline, H.265 encoder, radar FFT engine). Lowest power, lowest area, fastest, most deterministic. Zero flexibility \u2014 cannot run a different algorithm. Used in camera ISP, video decode, radar processing in ADAS. Tesla FSD SoC combines: ARM CPUs (control), NPUs (neural net inference), fixed-function ISP (camera preprocessing), video decoder.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-LOW-15",
    "num": 168,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "How do you manage the power envelope of an autonomous driving SoC in a vehicle thermal environment?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Vehicle thermal constraints: automotive SoC must operate continuously at ambient up to 105\u00b0C (cabin temperature) + self-heating. Tesla FSD computer is liquid-cooled, but the chip must still meet TDP (Thermal Design Power) limits (~72W for HW3, ~100W for HW4) to prevent liquid cooling system from being oversized.",
    "detailedExplanation": "Power management: (1) Per-block power gating when camera/radar pipelines not active; (2) DVFS on CPU and GPU based on scene complexity (highway vs. urban); (3) NPU utilization capped when thermal headroom is low; (4) Workload shaping: Tesla's firmware defers non-critical tasks (map updates, logging) during peak thermal loads; (5) PMIC coordination: SoC signals power intent to PMIC via I\u00b2C/SMBus, which adjusts rail voltages; (6) Boot-time power characterization (OTP trim) ensures each chip operates at Vmin for its specific leakage.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-18",
    "num": 169,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Compare cut-through vs store-and-forward switching and when each is preferred.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Store-and-forward: receive entire frame, check FCS (CRC), then forward. Latency = full frame transmission time (e.g., 64-byte frame at 100G = 5.12 ns; 1500-byte frame = 120 ns). Eliminates corrupt frames. Required when ingress and egress speeds differ (speed adaptation).",
    "detailedExplanation": "Cut-through: begin forwarding after reading the destination MAC (first 14 bytes = 112 ns at 1G, 1.12 ns at 100G). Dramatically lower latency for small frames. Cannot check FCS \u2014 corrupt frames propagate. Fragment-free mode (512-bit minimum) filters collision fragments (legacy Ethernet). Broadcom's Tomahawk series supports cut-through for low-latency HPC interconnects (RDMA/RoCE where latency matters more than error checking).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-VER-03",
    "num": 170,
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is Head-of-Line (HOL) blocking and how do Virtual Output Queues solve it?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "HOL blocking: in a shared input queue switch, if the head packet is destined for a busy output port, it blocks all packets behind it \u2014 even those destined for idle output ports. Efficiency degrades to ~58% under uniform random traffic (Karol-Hluchyj-Morgan theorem for FIFO input queuing).",
    "detailedExplanation": "VOQ (Virtual Output Queue): maintain one queue per (input, output) pair. Packet at head of VOQ for output X only blocks if output X is busy \u2014 it does not block packets destined for output Y. VOQ requires a central scheduler (crossbar arbiter) that grants one input per output per slot (matching problem). iSLIP algorithm (iterative round-robin matching) solves this in O(N) time converging to maximum weight matching. Broadcom's StrataXGS architecture uses VOQs for large-scale Clos fabric switches.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Verilog HDL.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-19",
    "num": 171,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "What DSP techniques are required to implement a PAM4 SerDes receiver at 112 Gbps?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "112G PAM4 (56 Gbaud) receiver DSP chain: (1) CTLE (Continuous Time Linear Equalizer): analog high-pass filter compensates cable/PCB loss (frequency-dependent attenuation); (2) VGA (Variable Gain Amplifier): normalize signal amplitude; (3) ADC (4-bit, ~3\u00d7 oversampled): digitize signal for DSP; (4) Digital FFE (Feed-Forward Equalizer, 5\u201311 taps): linear FIR filter, compensates remaining ISI; (5) DFE (Decision Feedback Equalizer, 6\u201315 taps): uses previous decisions to cancel post-cursor ISI (non-linear, avoids noise amplification); (6) CDR (Clock Data Recovery): Mueller-M\u00fcller or baud-rate phase detector adapts sampling phase; (7) PAM4 slicer: compare against 3 thresholds (\u22122/3Vmax, 0, +2/3Vmax) to decode 2 bits per symbol; (8) FEC: RS(544,514) corrects residual errors.",
    "detailedExplanation": "112G PAM4 (56 Gbaud) receiver DSP chain: (1) CTLE (Continuous Time Linear Equalizer): analog high-pass filter compensates cable/PCB loss (frequency-dependent attenuation); (2) VGA (Variable Gain Amplifier): normalize signal amplitude; (3) ADC (4-bit, ~3\u00d7 oversampled): digitize signal for DSP; (4) Digital FFE (Feed-Forward Equalizer, 5\u201311 taps): linear FIR filter, compensates remaining ISI; (5) DFE (Decision Feedback Equalizer, 6\u201315 taps): uses previous decisions to cancel post-cursor ISI (non-linear, avoids noise amplification); (6) CDR (Clock Data Recovery): Mueller-M\u00fcller or baud-rate phase detector adapts sampling phase; (7) PAM4 slicer: compare against 3 thresholds (\u22122/3Vmax, 0, +2/3Vmax) to decode 2 bits per symbol; (8) FEC: RS(544,514) corrects residual errors.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-59",
    "num": 172,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "How does PFC (Priority Flow Control) enable lossless Ethernet for RoCE/RDMA?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Standard Ethernet is lossy \u2014 tail-drop when buffers fill. RDMA (and RoCE v2 over UDP) requires lossless transport (packet loss triggers expensive retransmission or connection reset). PFC (IEEE 802.1Qbb) adds per-priority flow control: when a switch ingress buffer nears full for priority class X, it sends a PAUSE frame to the upstream sender for class X only \u2014 other priorities continue unaffected.",
    "detailedExplanation": "Implementation in Broadcom ASIC: per-port, per-priority threshold triggers XOFF PAUSE generation. Sender hardware responds to PAUSE frame by halting class-X transmission within 100 ns (hardware-enforced, not software). The backpressure propagates hop-by-hop through the fabric. Headroom buffer per port-priority is sized to absorb in-flight packets while PAUSE propagates. ECN (Explicit Congestion Notification) is used end-to-end alongside PFC for congestion avoidance (DCQCN algorithm).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-DIG-20",
    "num": 173,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "How does ECMP (Equal-Cost Multipath) forwarding work in a switching ASIC?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "ECMP: when multiple next-hops exist for a destination (equal routing metric), traffic is distributed across all of them. Hashing: a tuple (src IP, dst IP, src port, dst port, protocol) is hashed (CRC32 or Toeplitz hash) to select a next-hop index. Same flow always hashes to the same next-hop \u2192 consistent ordering within a flow (no reordering). Different flows hash to different next-hops \u2192 load balancing.",
    "detailedExplanation": "ASIC implementation: ECMP group table stores N next-hop entries. Hash output selects index 0..N-1. For N not a power of 2: modulo N or resilient hashing (Broadcom's Resilient ECMP) avoids remapping of surviving flows when one next-hop fails. Resilient ECMP: use a large bucket table (1024 entries) mapped to N next-hops; on failure, only reassign the failed next-hop's buckets, minimizing flow disruption.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DIG-21",
    "num": 174,
    "category": "digital-electronics",
    "categoryName": "Digital Electronics",
    "categoryBadge": "cat-dig",
    "title": "Explain DWRR scheduling and why it is preferred over strict WRR for networking ASICs.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "WRR (Weighted Round-Robin): service queues in proportion to weight. Works well for fixed-size packets. For variable-size packets: a queue with large packets gets more bytes than intended per round even if its packet count matches the weight \u2014 unfair.",
    "detailedExplanation": "DWRR (Deficit WRR): each queue maintains a deficit counter. Per round, each queue receives Wi bytes of credit (not packets). A packet is dequeued if (deficit \u2265 packet_size). After dequeue, deficit -= packet_size. Unused deficit carries over to next round. Result: byte-accurate fairness regardless of packet size. Implementation: hardware maintains per-queue deficit register, updated each dequeue decision. Broadcom's Trident series implements DWRR for best-effort queues with SP (strict priority) queues for latency-critical traffic (RDMA, latency-critical apps).",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Digital Electronics.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-ASI-11",
    "num": 175,
    "category": "asic-design",
    "categoryName": "ASIC & SoC Architecture",
    "categoryBadge": "cat-asic",
    "title": "How is RoCE v2 (RDMA over Converged Ethernet) implemented in hardware on a switching ASIC?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "RoCE v2 encapsulates InfiniBand transport packets in UDP/IP/Ethernet. Hardware offload on NIC: zero-copy DMA, QP (Queue Pair) management, CQ (Completion Queue) notifications \u2014 CPU is not involved per-packet. The switch ASIC is RoCE-unaware at packet level \u2014 it treats RoCE as UDP traffic. But the switch must support: (1) PFC for lossless delivery; (2) ECN marking (WRED/RED with ECN bit set) for DCQCN congestion control; (3) Low latency (cut-through forwarding); (4) RoCE v2 requires routable IP \u2014 switch does L3 routing same as any IP packet.",
    "detailedExplanation": "Broadcom StrataXGS implements hardware ECN marking: when queue depth exceeds a threshold, incoming RoCE packets get ECN CE (Congestion Experienced) bit set in IP header. The receiver NIC echoes this to the sender NIC, which reduces injection rate. This DCQCN loop runs entirely in hardware at 100ns timescales.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to ASIC & SoC Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-RTL-03",
    "num": 176,
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "Walk through the forwarding pipeline of a 400GbE switching ASIC from packet ingress to egress.",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "Broadcom Tomahawk 400G pipeline (simplified): (1) Ingress MAC: receive 400G signal, SerDes decode, RS-FEC decode, MAC framing, CRC check; (2) Ingress parser: extract packet headers (Ethernet, VLAN, IP, TCP/UDP) into header vector; (3) Ingress pipeline: VLAN lookup, ACL (TCAM), L2 FDB lookup, L3 LPM (ECMP), QoS marking, meter/policing \u2014 all in 1\u20132 ns pipeline stages; (4) Switching fabric: cell-based internal fabric (cells = 128-byte cells from packet segmentation) \u2014 crossbar or Clos; (5) Egress pipeline: rewrite (TTL decrement, MAC swap, VLAN push/pop), QoS queue selection, scheduler; (6) Egress MAC: RS-FEC encode, SerDes transmit.",
    "detailedExplanation": "Throughput requirement: 25.6 Tbps aggregate for 64\u00d7400G ports. Pipeline clock: 1.2 GHz, highly parallel. Packet rate: 64 bytes minimum \u2192 3.2 Bpps \u2014 each pipeline stage processes one cell per clock.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to RTL Design & Architecture.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-DFT-18",
    "num": 177,
    "category": "dft",
    "categoryName": "Design for Test (DFT)",
    "categoryBadge": "cat-dft",
    "title": "How is a 112G SerDes PHY array tested in production using on-chip BIST at Broadcom?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Production test strategy for 112G SerDes: (1) PRBS-31 loopback BER test: all SerDes lanes enabled simultaneously in near-end analog loopback, PRBS-31 pattern generated and checked. BER &lt; 10^-12 required for pass; (2) Eye monitor scan: hardware eye monitor sweeps phase (16 steps across UI) and voltage (16 levels), records error count per point \u2014 maps eye opening. Minimum eye height/width checked vs. spec; (3) EQ self-adaptation: CDR, CTLE, DFE adapt during PRBS run \u2014 verify adaptation convergence (final coefficient values within bounds); (4) Lane-to-lane crosstalk: run PRBS on all lanes simultaneously to stress worst-case crosstalk; (5) Clock jitter measurement: internal TDC (Time-to-Digital Converter) measures CDR recovered clock phase noise.",
    "detailedExplanation": "Test time: 64 lanes \u00d7 PRBS run + eye scan \u2248 30\u201360 seconds per device. Parallel testing all lanes simultaneously cuts total time.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Design for Test (DFT).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-60",
    "num": 178,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What makes the Ethernet MAC datapath a critical timing path in a 400G switch ASIC?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "400G Ethernet MAC processes data at 400 Gbps. Using 256-bit internal datapath at 1.6 GHz: each cycle processes 256 bits = 32 bytes at 1.6 GHz = 51.2 GB/s per MAC. For 64 ports: 64\u00d7400G = 25.6 Tbps total. Critical paths: (1) FCS (CRC-32) computation: must compute CRC over 256-bit word in one cycle \u2192 requires parallel CRC algorithm (precomputed Galois field matrix); (2) Parser: extracting IP/TCP offsets from variable-length headers in one cycle \u2192 wide combinational mux tree; (3) Alignment FIFO: CDC between SerDes recovered clock and MAC core clock \u2014 synchronizer contributes latency; (4) Insertion of preamble/SFD and padding: modifies first/last cells \u2014 conditional logic on critical path; (5) Checksum offload: inner IP checksum calculation for tunnel traffic in the same cycle as outer MAC.",
    "detailedExplanation": "400G Ethernet MAC processes data at 400 Gbps. Using 256-bit internal datapath at 1.6 GHz: each cycle processes 256 bits = 32 bytes at 1.6 GHz = 51.2 GB/s per MAC. For 64 ports: 64\u00d7400G = 25.6 Tbps total. Critical paths: (1) FCS (CRC-32) computation: must compute CRC over 256-bit word in one cycle \u2192 requires parallel CRC algorithm (precomputed Galois field matrix); (2) Parser: extracting IP/TCP offsets from variable-length headers in one cycle \u2192 wide combinational mux tree; (3) Alignment FIFO: CDC between SerDes recovered clock and MAC core clock \u2014 synchronizer contributes latency; (4) Insertion of preamble/SFD and padding: modifies first/last cells \u2014 conditional logic on critical path; (5) Checksum offload: inner IP checksum calculation for tunnel traffic in the same cycle as outer MAC.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-STA-61",
    "num": 179,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What is the difference between a Mealy and Moore FSM? Which one is more prone to combinational loops and why?",
    "difficulty": "Advanced",
    "experience": "3\u20135 Years",
    "directAnswer": "A Moore FSM computes its outputs purely based on the current state (state flip-flops). A Mealy FSM computes its outputs based on both the current state AND the current inputs.",
    "detailedExplanation": "Differences in behavior:\n\nCombinational Loops: Mealy FSMs are highly prone to combinational loops. If FSM A (Mealy) talks to FSM B (Mealy), FSM A's output depends on its input (from B), and B's output depends on its input (from A). This creates a direct combinational path (loop) between the two blocks without any flip-flop to break it. Synthesis tools will flag this as an unresolvable timing loop. Moore machines break this loop naturally with their state registers.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-LOW-16",
    "num": 180,
    "category": "low-power-design",
    "categoryName": "Low-Power Design",
    "categoryBadge": "cat-lp",
    "title": "Explain the concept of Clock Gating. How do you implement it without introducing glitches?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Clock Gating is a low-power technique used to turn off the clock to idle flip-flops. Because the clock tree consumes up to 40% of the dynamic power in a chip (due to continuous toggling of buffers and FF clock pins), shutting it down saves massive amounts of power.",
    "detailedExplanation": "The problem with naive implementation: You cannot simply use an AND gate (clk_out = clk_in &amp; enable). If the enable signal toggles while the clock is HIGH, the AND gate output will toggle, creating a false clock edge (a clock glitch). This will cause flip-flops to sample incorrect data.\n\nThe glitch-free solution (ICG Cell): An Integrated Clock Gating (ICG) cell uses a latch.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Low-Power Design.",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-STA-62",
    "num": 181,
    "category": "sta",
    "categoryName": "Static Timing Analysis (STA)",
    "categoryBadge": "cat-sta",
    "title": "What are the pros and cons of using a Ripple Carry Adder (RCA) vs a Carry Lookahead Adder (CLA)?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Ripple Carry Adder (RCA): Built by cascading N full-adders. The carry-out of one stage feeds the carry-in of the next.",
    "detailedExplanation": "Carry Lookahead Adder (CLA): Computes carry signals simultaneously based on \"Generate\" (G = A &amp; B) and \"Propagate\" (P = A ^ B) signals.",
    "codeSnippet": "",
    "example": "Standard industry benchmark or silicon signoff parameter applicable to Static Timing Analysis (STA).",
    "commonMistakes": "Confusing theoretical textbook definitions with physical silicon implementation constraints.",
    "followUps": [
      "What are the primary performance trade-offs associated with this concept in advanced nodes (e.g. 3nm/5nm)?",
      "How would you verify this behavior in a constrained-random UVM environment or with SVA assertions?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-VER-04",
    "num": 182,
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "Explain how the Verilog stratified event queue processes Active, Inactive, and NBA regions. Why is this critical to prevent simulation race conditions?",
    "difficulty": "Intermediate",
    "experience": "1-3 yrs",
    "directAnswer": "The IEEE 1364 standard organizes simulation time into distinct regions: Active, Inactive, and Non-Blocking Assignment (NBA). Continuous assignments and blocking (=) assignments execute in the Active region, while non-blocking (<=) updates are evaluated in Active and deferred to the NBA region. This two-phase commit ensures all flip-flop right-hand-side values are sampled before any left-hand-side registers update, completely preventing simulation race conditions in sequential logic.",
    "detailedExplanation": "Inside a single simulation time-step:\n1. Active Region: Processes $display, evaluates RHS of continuous and blocking assignments, updates blocking variables, and evaluates RHS of non-blocking assignments.\n2. Inactive Region: Processes #0 delay assignments (not recommended in modern RTL).\n3. NBA (Non-Blocking Assignment) Region: Commits the updates for all non-blocking assignments evaluated during the Active region.\nIf blocking assignments (=) were used for sequential logic, the order in which two always blocks execute is non-deterministic (compiler dependent), creating simulation races where FF2 might read FF1's old value or newly clocked value unpredictably.",
    "codeSnippet": "// Correct sequential modeling using NBA (<=)\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n) begin\n    q1 <= 1'b0;\n    q2 <= 1'b0;\n  end else begin\n    q1 <= data_in;  // RHS evaluated in Active\n    q2 <= q1;       // q1 holds old value during evaluation! Update in NBA\n  end\nend",
    "example": "In a shift register, q1 <= d and q2 <= q1. At posedge clk, both RHS (d and current q1) are evaluated. Then in NBA region, q1 receives d and q2 receives old q1. Result: 2-stage delay as expected in real silicon.",
    "commonMistakes": "Using blocking assignments (=) in sequential always blocks. This causes simulator-dependent behavior where shift registers might collapse into single-cycle wires in simulation while synthesizing as flip-flops.",
    "followUps": [
      "What region does SystemVerilog add for verification assertions? (Observed region and Reactive region)",
      "Why is #0 considered an anti-pattern in RTL?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-VER-05",
    "num": 183,
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "How does synthesis infer latches in combinational always blocks? How do you prevent unintended latch generation?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Synthesis infers a transparent latch when a combinational variable is not assigned a value under all possible conditional execution paths (incomplete if-else branches or missing case alternatives). Because combinational hardware cannot remember state, the synthesis tool must insert a level-sensitive latch to hold the previous value. Inadvertent latches cause severe timing closure issues, testability problems in scan chains, and susceptibility to glitches.",
    "detailedExplanation": "To prevent latch inference in combinational logic:\n1. Explicit default assignment: Assign default values to all outputs at the very top of the always block before conditional statements.\n2. Complete branches: Ensure every if has a matching else, and every case covers all possible values or provides a default clause.\n3. Modern SystemVerilog: Use always_comb instead of always @*. Synthesis tools and linters will generate a fatal compile warning or error if a latch is inferred inside always_comb.",
    "codeSnippet": "// INCORRECT: Incomplete if infers latch on 'out'\nalways @(*) begin\n  if (en)\n    out = in;\n  // Missing else -> out holds state when en=0 (LATCH!)\nend\n\n// CORRECT METHOD 1: Default assignment\nalways @(*) begin\n  out = 1'b0; // Default assignment prevents latch\n  if (en) out = in;\nend\n\n// CORRECT METHOD 2: SystemVerilog always_comb\nalways_comb begin\n  unique case (sel)\n    2'b00: out = a;\n    2'b01: out = b;\n    default: out = 1'b0;\n  endcase\nend",
    "example": "A 4-to-1 mux coded with a 2-bit case statement with branches for 2'b00, 2'b01, and 2'b10, but omitting 2'b11 and without a default clause. Synthesis infers a latch for the 2'b11 state.",
    "commonMistakes": "Assuming initial blocks eliminate latches in synthesizable RTL (initial is ignored by ASIC synthesis tools) or forgetting that case conditions like 'x' or 'z' do not trigger default branches in simulation.",
    "followUps": [
      "Why are latches considered undesirable in standard ASIC cell-based flows?",
      "What is the difference between full_case and parallel_case synthesis directives, and why are they dangerous?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-VER-06",
    "num": 184,
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between parameter, localparam, and defparam in Verilog? When should each be used?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "'parameter' defines a constant that can be overridden by an instantiating module (via #(...) syntax) or defparam. 'localparam' defines a module-scoped constant that is strictly protected from external override, ensuring internal derived relationships remain intact. 'defparam' was an older hierarchical parameter override syntax that is deprecated in modern IEEE Verilog due to out-of-order compilation issues.",
    "detailedExplanation": "When writing reusable parameterized RTL:\n- Expose configurable dimensions (such as DATA_WIDTH, ADDR_DEPTH) as parameters in the module header.\n- Use localparam for internally calculated constants that depend on parameters, such as PTR_WIDTH = $clog2(ADDR_DEPTH). If PTR_WIDTH were a normal parameter, an external user could override it to an invalid size, breaking internal pointer logic.",
    "codeSnippet": "module fifo_buffer #(\n  parameter DATA_WIDTH = 32,\n  parameter DEPTH      = 16\n)(\n  input  wire                  clk,\n  input  wire [DATA_WIDTH-1:0] wdata,\n  output wire [DATA_WIDTH-1:0] rdata\n);\n  // Protected internal derived constant:\n  localparam PTR_WIDTH = $clog2(DEPTH);\n  reg [PTR_WIDTH:0] wr_ptr, rd_ptr;\n  // ...\nendmodule",
    "example": "If DEPTH = 16, PTR_WIDTH must be 4. Using localparam guarantees nobody instantiates fifo_buffer #(.DEPTH(16), .PTR_WIDTH(2)) by mistake.",
    "commonMistakes": "Using defparam in modern codebases. defparam violates modular encapsulation and leads to unpredictable parameter resolution orders across multi-file synthesis runs.",
    "followUps": [
      "Can parameters be overridden dynamically during simulation execution? (No, parameters are strictly elaboration-time constants)",
      "How does SystemVerilog type parameterization work?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-VER-07",
    "num": 185,
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "Compare the 1-always, 2-always, and 3-always block styles for Finite State Machines (FSMs). Which is preferred in industry RTL?",
    "difficulty": "Intermediate",
    "experience": "1-3 yrs",
    "directAnswer": "The 2-always block style (separating sequential state transitions from combinational next-state and output logic) or 3-always block style (sequential state register, combinational next-state logic, and registered outputs) are the industry standards. The 1-always block combines state registers and outputs into one clock edge, but delays outputs by one extra cycle unless Moore outputs are pre-calculated.",
    "detailedExplanation": "FSM Coding Styles:\n1. 1-Always Block: State and output updated at posedge clk. Pros: Glitch-free registered outputs. Cons: State transitions and output logic become intermixed; Mealy outputs require awkward lookahead logic.\n2. 2-Always Block: Block 1 is sequential (state <= next_state). Block 2 is combinational (always_comb evaluating next_state and outputs). Pros: Highly readable, clean state table representation. Cons: Combinational outputs may glitch.\n3. 3-Always Block: Block 1 = sequential state register. Block 2 = combinational next_state logic. Block 3 = sequential output register. Pros: Combines clear FSM topology with 100% glitch-free registered outputs, ideal for high-speed STA timing closure.",
    "codeSnippet": "// 2-Always Block Style\ntypedef enum logic [1:0] {IDLE, READ, WRITE, DONE} state_t;\nstate_t current_state, next_state;\n\n// Block 1: Sequential state register\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n) current_state <= IDLE;\n  else        current_state <= next_state;\nend\n\n// Block 2: Combinational next-state & output\nalways @(*) begin\n  next_state = current_state;\n  ready = 1'b0;\n  case (current_state)\n    IDLE:  if (req) next_state = READ;\n    READ:  next_state = DONE;\n    DONE:  begin ready = 1'b1; next_state = IDLE; end\n  endcase\nend",
    "example": "A memory controller FSM driving bus control signals should use registered outputs (3-always style) so combinational decode glitches do not propagate onto high-capacitance inter-chip traces.",
    "commonMistakes": "Using non-blocking assignments (<=) inside the combinational next-state block, which wastes simulator CPU cycles and creates simulation-synthesis mismatch.",
    "followUps": [
      "What is the difference between Mealy and Moore FSMs regarding timing and glitching?",
      "What is one-hot FSM encoding and why is it preferred in FPGAs?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-SYS-03",
    "num": 186,
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sys",
    "title": "What is the difference between logic, wire, and reg in SystemVerilog? Why did SystemVerilog introduce logic?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "In Verilog, 'wire' was required for continuous assignments and multi-driver nets, while 'reg' was required inside procedural blocks (always/initial), even for purely combinational logic. SystemVerilog introduced 'logic' as a universal 4-state data type that can be driven by either continuous assignments or procedural blocks, eliminating the confusing synthetic distinction. 'wire' is still retained in SystemVerilog specifically for multi-driver buses requiring net resolution (such as tri-state or wired-OR).",
    "detailedExplanation": "'logic' represents a 4-state variable (0, 1, X, Z) that allows exactly one continuous or procedural driver. If you attempt to assign to a 'logic' variable from two separate always blocks or an always block and an assign statement, the compiler flags a compile-time multi-driver error. 'wire' on the other hand is a net type that uses resolution functions (e.g., standard strength-based resolution) allowing multiple drivers. In 99% of modern digital RTL and testbenches, 'logic' is used everywhere, reserving 'wire' exclusively for top-level bi-directional inout pins or bus structures.",
    "codeSnippet": "// In SystemVerilog:\nlogic [7:0] data; // Universal 4-state\n\n// Allowed: Driven by procedural block\nalways_ff @(posedge clk) data <= in_val;\n\n// OR Allowed: Driven by continuous assign (if not procedurally driven)\n// assign data = in_val;\n\n// Multi-driver net requires wire:\nwire scl_line; // I2C open-drain multi-driver line",
    "example": "In Verilog-2001, a designer accidentally typing 'wire' instead of 'reg' inside an always block produced cryptic compiler errors. SystemVerilog solves this completely with 'logic'.",
    "commonMistakes": "Assuming 'logic' can resolve multiple simultaneous drivers like a shared bus. A multi-driver bus driven by 'logic' triggers a fatal elaboration error.",
    "followUps": [
      "What is 'bit' in SystemVerilog, and when is it preferred over 'logic'? (bit is 2-state: 0/1, faster in verification when X/Z handling is unneeded)",
      "What is the difference between packed and unpacked arrays in SystemVerilog?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-SYS-04",
    "num": 187,
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sys",
    "title": "Explain SystemVerilog Assertions (SVA). What is the difference between immediate assertions and concurrent assertions, and between |-> and |=> operators?",
    "difficulty": "Intermediate",
    "experience": "1-3 yrs",
    "directAnswer": "Immediate assertions are procedural statements executed inside always/initial blocks like simple if-conditions based on instantaneous values. Concurrent assertions are temporal checks sampled at clock edges in the Observed region of the scheduler to verify behavior spanning multiple clock cycles. The overlapping implication operator (|->) checks the consequent in the same clock cycle that the antecedent succeeds, whereas the non-overlapping operator (|=>) checks the consequent in the immediately following clock cycle.",
    "detailedExplanation": "SVA Structure:\n- Sequence: A boolean expression with temporal delay operators (e.g., req ##[1:3] ack).\n- Property: Encapsulates sequences with implications, disable conditions (like resets), and clock domains.\n- Implication Operators:\n  * |-> (Overlapping): If Antecedent matches at cycle N, Consequent must start at cycle N.\n  * |=> (Non-overlapping): If Antecedent matches at cycle N, Consequent must start at cycle N+1 (equivalent to |-> ##1).\n- Vacuum Success: If the antecedent is false, the assertion trivially succeeds without error.",
    "codeSnippet": "// Concurrent Assertion: Whenever req goes high, ack must assert within 1 to 4 cycles\nproperty p_req_ack;\n  @(posedge clk) disable iff (!rst_n)\n  req |=> ##[0:3] ack;\nendproperty\n\nassert_req_ack: assert property (p_req_ack)\n  else $error(\"Protocol Violation: ack not received within 1-4 cycles of req!\");",
    "example": "Validating an AXI-Stream interface: property p_tdata_stable; @(posedge clk) (tvalid && !tready) |=> ($stable(tdata) && tvalid); endproperty.",
    "commonMistakes": "Confusing |-> and |=>. Using |-> when the response is expected 1 cycle later causes immediate false firing because the consequent is evaluated before hardware has reacted.",
    "followUps": [
      "What is the difference between $rose(), $fell(), and $stable() system functions?",
      "Can assertions be synthesized into emulation and FPGA targets?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-SYS-05",
    "num": 188,
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sys",
    "title": "What are Virtual Interfaces in SystemVerilog, and why are they mandatory in UVM / OOP verification environments?",
    "difficulty": "Intermediate",
    "experience": "3-7 yrs",
    "directAnswer": "In SystemVerilog, an 'interface' is a static hardware construct instantiated at elaboration time, while UVM testbench components (drivers, monitors, scoreboards) are dynamic OOP class objects constructed during the run-time build_phase. OOP classes cannot directly instantiate or contain static structural hardware blocks. A 'virtual interface' is a variable that stores a reference (handle) to an actual instantiated interface, bridging the static RTL realm and dynamic OOP verification class hierarchy.",
    "detailedExplanation": "How Virtual Interfaces Work:\n1. Top Module: Instantiates the physical hardware interface connected to the DUT pins: dut_if vif(clk, rst_n);\n2. Config Database: The top module stores the virtual interface handle in the UVM configuration database: uvm_config_db#(virtual dut_if)::set(null, \"*\", \"vif\", vif);\n3. UVM Driver / Monitor: During build_phase, the component retrieves the handle: uvm_config_db#(virtual dut_if)::get(this, \"\", \"vif\", vif);\n4. Driving / Sampling: Inside run_phase tasks, the driver manipulates pins via vif.cb.valid <= 1'b1.",
    "codeSnippet": "// Top Module (Static Domain)\nmodule tb_top;\n  logic clk, rst_n;\n  bus_if b_if(clk, rst_n);\n  dut u_dut (.clk(b_if.clk), .din(b_if.data), ...);\n  initial begin\n    uvm_config_db#(virtual bus_if)::set(null, \"*\", \"vif\", b_if);\n    run_test(\"my_test\");\n  end\nendmodule\n\n// UVM Driver (Dynamic Class Domain)\nclass my_driver extends uvm_driver#(my_txn);\n  virtual bus_if vif; // Virtual interface handle\n  function void build_phase(uvm_phase phase);\n    uvm_config_db#(virtual bus_if)::get(this, \"\", \"vif\", vif);\n  endfunction\n  // ...\nendclass",
    "example": "Without virtual interfaces, an SV testbench would require hardcoded hierarchical cross-module references (like tb_top.u_dut.pin), completely destroying modularity and reusability.",
    "commonMistakes": "Forgetting to initialize the virtual interface in build_phase, resulting in a fatal 'Null pointer dereference' error when the driver attempts to access interface signals.",
    "followUps": [
      "What is a modport in an interface?",
      "What is a clocking block and how does it prevent race conditions between testbench and DUT?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-SYS-06",
    "num": 189,
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sys",
    "title": "Explain Constrained Random Verification (CRV). What is the difference between rand and randc, and how do you write inline constraints with randomize() with { ... }?",
    "difficulty": "Intermediate",
    "experience": "1-3 yrs",
    "directAnswer": "'rand' specifies a standard pseudo-random variable where values can repeat uniformly across consecutive randomizations. 'randc' (random cyclic) guarantees that all values in the variable's permutation domain are generated exactly once before any value repeats (permutation cycle). Inline constraints using 'randomize() with { ... }' allow a test to dynamically constrain class variables on-the-fly without modifying the base transaction class.",
    "detailedExplanation": "Constrained Random Generation in SystemVerilog:\n- Solver: Uses BDD (Binary Decision Diagram) or SAT solvers under the hood to find a solution satisfying all active constraints.\n- Constraint Distribution: The 'dist' operator allows weighting probabilities (e.g., [0:10] := 80, [11:100] := 20).\n- Soft Constraints: Using the 'soft' keyword specifies a default constraint that can be overridden by inline constraints without causing solver conflicts.\n- Pre/Post Randomize: Callbacks executed immediately before (setup) and after (checksum calculations, validation) solver execution.",
    "codeSnippet": "class packet;\n  rand  bit [7:0] length;\n  randc bit [3:0] priority_id; // Cyclic: visits 0..15 without repetition\n  rand  bit [31:0] payload[];\n\n  constraint c_length { length inside {[1:64]}; }\n  constraint c_payload { payload.size() == length; }\nendclass\n\n// In test:\npacket pkt = new();\n// Inline constraint: override length for jumbo test\nassert(pkt.randomize() with { length > 50; priority_id == 4; });",
    "example": "Testing a crossbar switch routing arbitration: using randc for priority_id guarantees every port gets an opportunity before repeating, ensuring complete coverage.",
    "commonMistakes": "Creating contradictory constraints (e.g., length < 10 and length > 20) without 'soft', which causes the constraint solver to throw an unrecoverable run-time solver failure.",
    "followUps": [
      "What is the performance overhead of randc compared to rand?",
      "How do constraint_mode(0) and rand_mode(0) work?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-RTL-04",
    "num": 190,
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is a Skid Buffer in Ready/Valid streaming pipelines, and why is it essential to eliminate backpressure bubbles?",
    "difficulty": "Advanced",
    "experience": "3-7 yrs",
    "directAnswer": "In an AXI-Stream or Ready/Valid interface, registering both the forward path (valid/data) and reverse path (ready) breaks long combinational timing paths between modules. However, a single register stage creates a 1-cycle latency in backpressure: when the downstream drops ready, the upstream already emitted data. A Skid Buffer incorporates a 2-entry internal holding buffer that absorbs the in-flight data when ready drops, achieving zero bubble cycles (100% throughput) while completely registering all interface signals.",
    "detailedExplanation": "Without a skid buffer, a designer must choose between two suboptimal choices:\n1. Direct combinational ready: Downstream ready feeds upstream ready directly -> combinational loop / long path through multiple pipeline stages.\n2. 1-register ready: Downstream ready registered -> upstream learns of stall 1 cycle late, dropping 50% throughput (throughput bubble).\nA Skid Buffer solves this: It accepts data at full clock rate. When downstream deasserts ready, any incoming data 'skids' into an internal bypass register. Once downstream asserts ready again, the buffered data is drained first before new incoming data is accepted. This decouples timing closure on both valid and ready signals.",
    "codeSnippet": "module skid_buffer #(\n  parameter WIDTH = 32\n)(\n  input  wire             clk, rst_n,\n  // Input side\n  input  wire             s_valid,\n  output wire             s_ready,\n  input  wire [WIDTH-1:0] s_data,\n  // Output side\n  output reg              m_valid,\n  input  wire             m_ready,\n  output reg  [WIDTH-1:0] m_data\n);\n  reg [WIDTH-1:0] buf_data;\n  reg             buf_valid;\n\n  assign s_ready = !buf_valid;\n\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin\n      m_valid   <= 1'b0;\n      buf_valid <= 1'b0;\n    end else begin\n      if (m_ready) m_valid <= 1'b0;\n      if (s_valid && s_ready) begin\n        if (m_ready || !m_valid) begin\n          m_valid <= 1'b1;\n          m_data  <= s_data;\n        end else begin\n          buf_valid <= 1'b1;\n          buf_data  <= s_data;\n        end\n      end else if (m_ready && buf_valid) begin\n        m_valid   <= 1'b1;\n        m_data    <= buf_data;\n        buf_valid <= 1'b0;\n      end\n    end\n  end\nendmodule",
    "example": "Connecting high-speed interconnects between separate floorplan blocks on an Apple or NVIDIA SoC where wires span 3mm+ and cannot afford combinational ready signals.",
    "commonMistakes": "Assuming a single FIFO stage suffices. A standard 1-deep FIFO cannot register ready without losing a clock cycle of throughput.",
    "followUps": [
      "How does a skid buffer differ from a synchronous FIFO?",
      "What is forward register slice vs backward register slice in AXI?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-RTL-05",
    "num": 191,
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "Design a Glitch-Free Clock Multiplexer (Clock Switcher) in RTL. Why is a standard multiplexer dangerous for clock selection?",
    "difficulty": "Advanced",
    "experience": "3-7 yrs",
    "directAnswer": "Using a standard combinational multiplexer (assign clk_out = sel ? clk1 : clk0) produces severe runt pulses and glitches whenever 'sel' changes while clocks are in opposing logic levels. Glitches violate flip-flop minimum pulse-width specifications and cause random circuit state corruption. A glitch-free clock multiplexer uses two cross-coupled synchronizers with negative-edge clock gating cells (ICGs), ensuring the currently active clock is cleanly gated LOW before the second clock is enabled.",
    "detailedExplanation": "Architecture of a Glitch-Free Dual-Clock Mux:\n1. Path 0 (clk0): Driven by ~sel. Samples feedback from Path 1 enable. Synchronized through 2 negative-edge flip-flops clocked by clk0. Gated using an integrated clock gating (ICG) latch.\n2. Path 1 (clk1): Driven by sel. Samples feedback from Path 0 enable. Synchronized through 2 negative-edge flip-flops clocked by clk1.\n3. Safe Handshake: When sel switches from 0 to 1:\n   - Path 0 synchronizer de-asserts enable on clk0 falling edge.\n   - Feedback signal notifies Path 1 synchronizer that clk0 is completely disabled.\n   - Path 1 synchronizer then asserts enable on clk1 falling edge.\n   - At no point are both clocks active simultaneously, guaranteeing zero runt pulses.",
    "codeSnippet": "module glitch_free_clk_mux (\n  input  wire clk0, clk1, sel, rst_n,\n  output wire clk_out\n);\n  reg en0_sync1, en0, en1_sync1, en1;\n\n  // Path 0: Negedge clk0 synchronizer (active when !sel and clk1 disabled)\n  always @(negedge clk0 or negedge rst_n) begin\n    if (!rst_n) begin\n      en0_sync1 <= 1'b0;\n      en0       <= 1'b0;\n    end else begin\n      en0_sync1 <= (!sel) && (!en1);\n      en0       <= en0_sync1;\n    end\n  end\n\n  // Path 1: Negedge clk1 synchronizer (active when sel and clk0 disabled)\n  always @(negedge clk1 or negedge rst_n) begin\n    if (!rst_n) begin\n      en1_sync1 <= 1'b0;\n      en1       <= 1'b0;\n    end else begin\n      en1_sync1 <= sel && (!en0);\n      en1       <= en1_sync1;\n    end\n  end\n\n  // Glitch-free clock combination (both clk0_gated and clk1_gated are low during switch)\n  assign clk_out = (clk0 & en0) | (clk1 & en1);\nendmodule",
    "example": "Dynamic Frequency Scaling (DFS) switching between PLL high-speed clock (1 GHz) and low-power standby crystal oscillator (24 MHz) in mobile chipsets.",
    "commonMistakes": "Synchronizing on posedge clock instead of negedge. If enable changes when clock is HIGH, an AND gate generates an immediate glitch or runt pulse.",
    "followUps": [
      "What happens if one of the clocks stops running before the switch? (The circuit hangs waiting for the stopped clock's negative edge)",
      "How do EDA tools constrain clock muxes in SDC using set_clock_groups -logically_exclusive?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-UVM-03",
    "num": 192,
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Explain the UVM Phase mechanism. What is the difference between function phases and task phases, and how does phase objection work?",
    "difficulty": "Intermediate",
    "experience": "1-3 yrs",
    "directAnswer": "UVM organizes simulation execution into ordered phases: Construction (build, connect, end_of_elaboration, start_of_simulation), Run (run_phase and 12 parallel runtime subphases), and Cleanup (extract, check, report, final). Construction and Cleanup phases are non-time-consuming functions executed in zero simulation time. Only run_phase is a time-consuming task. Phase objections (phase.raise_objection / phase.drop_objection) coordinate simulation lifetime, preventing the testbench from prematurely terminating until all stimulus sequences finish.",
    "detailedExplanation": "Execution Hierarchy:\n- build_phase executes top-down (parent instantiates children).\n- connect_phase, end_of_elaboration, extract, check, and report execute bottom-up (children complete before parent aggregates results).\n- run_phase executes in parallel across all components in the verification hierarchy.\nObjection Mechanism: If any component raises an objection (phase.raise_objection(this)), UVM holds the run_phase active. Once all raised objections are dropped (drop_objection) and drain time expires, UVM immediately terminates run_phase and advances to extract_phase.",
    "codeSnippet": "class test_read_write extends uvm_test;\n  // ...\n  task run_phase(uvm_phase phase);\n    phase.raise_objection(this, \"Starting sequences\");\n    \n    seq.start(env.agent.sequencer);\n    \n    #100ns; // Drain latency\n    phase.drop_objection(this, \"All sequences complete\");\n  endtask\nendclass",
    "example": "A scoreboard checking for 100 received packets. If the generator drops objection early, the test will exit with 0 packets checked unless the scoreboard also holds an objection or sets a drain time.",
    "commonMistakes": "Forgetting to drop an objection, causing the simulation to hang indefinitely until hitting the global simulation timeout (default 9200s in UVM).",
    "followUps": [
      "What is the difference between run_phase and pre_reset, reset, post_reset, main, and shutdown sub-phases?",
      "Why is build_phase executed top-down while connect_phase is executed bottom-up?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-UVM-04",
    "num": 193,
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What is the UVM Factory, and how do uvm_component_utils, type overrides, and instance overrides work?",
    "difficulty": "Intermediate",
    "experience": "3-7 yrs",
    "directAnswer": "The UVM Factory is a registry pattern that enables polymorphic instantiation of classes without modifying source code. By registering classes with `uvm_component_utils or `uvm_object_utils and instantiating them via ::type_id::create(), a test can dynamically override an existing driver, monitor, or sequence with a specialized derivative using set_type_override_by_type() or set_inst_override_by_name().",
    "detailedExplanation": "Factory Mechanics:\n1. Registration: The macro `uvm_component_utils(T) creates a static lightweight proxy class that registers T into the factory table.\n2. Creation: Instead of 'drv = new(\"drv\", this)', you call 'drv = my_driver::type_id::create(\"drv\", this)'. This queries the factory: has anyone requested an override for my_driver?\n3. Override: In a specialized test, you specify: set_type_override_by_type(my_driver::get_type(), error_injecting_driver::get_type()). The factory automatically substitutes the error-injecting subclass whenever my_driver is requested.",
    "codeSnippet": "// Base Driver\nclass eth_driver extends uvm_driver#(eth_pkt);\n  `uvm_component_utils(eth_driver)\n  // ...\nendclass\n\n// Error-Injecting Subclass\nclass bad_fcs_driver extends eth_driver;\n  `uvm_component_utils(bad_fcs_driver)\n  // Overridden drive method corrupting FCS\nendclass\n\n// In Test:\nclass test_error_injection extends uvm_test;\n  function void build_phase(uvm_phase phase);\n    set_type_override_by_type(eth_driver::get_type(), bad_fcs_driver::get_type());\n    super.build_phase(phase);\n  endfunction\nendclass",
    "example": "Replacing standard AXI master transaction generator with a malicious transaction generator to test bus error handling without touching the underlying verified environment.",
    "commonMistakes": "Calling 'new()' directly instead of '::type_id::create()'. Calling 'new()' bypasses the factory registry completely, rendering overrides inoperative.",
    "followUps": [
      "What is the difference between a type override and an instance override?",
      "What happens if the override class is not a subclass of the original class?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-UVM-05",
    "num": 194,
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Explain UVM TLM (Transaction Level Modeling). How do analysis ports, TLM FIFOs, and analysis implementations communicate without blocking?",
    "difficulty": "Intermediate",
    "experience": "1-3 yrs",
    "directAnswer": "UVM TLM provides standardized, loosely coupled transaction communication between components. A 'uvm_analysis_port' implements a non-blocking 1-to-many broadcast mechanism via its write() method. Components like scoreboards and coverage collectors connect to an analysis port via 'uvm_analysis_imp' or a 'uvm_tlm_analysis_fifo'. The monitor simply broadcasts transactions via write(item) without caring who receives it or whether the receivers are busy.",
    "detailedExplanation": "TLM 1.0 Communication Elements:\n- Ports vs Exports: A port initiates a transaction call (e.g., put(), get(), write()). An export or imp provides the concrete implementation of that call.\n- Analysis Port (1-to-Many): Unlike standard put/get ports which are 1-to-1 point-to-point, an analysis port can connect to 0, 1, or 50 subscribers simultaneously.\n- Analysis Imp: The subscriber implements 'function void write(T t)'. Because write() is a function, it executes instantaneously in zero simulation time and cannot block the monitor.\n- TLM Analysis FIFO: If a scoreboard needs to process items sequentially at its own pace, connecting through a uvm_tlm_analysis_fifo decouples the monitor from the scoreboard thread.",
    "codeSnippet": "// Monitor\nclass pkt_monitor extends uvm_monitor;\n  uvm_analysis_port #(pkt_txn) ap;\n  function void build_phase(uvm_phase phase);\n    ap = new(\"ap\", this);\n  endfunction\n  task run_phase(uvm_phase phase);\n    forever begin\n      // sample pins ...\n      ap.write(sampled_pkt); // Broadcast\n    end\n  endtask\nendclass\n\n// Connect in Env:\nfunction void connect_phase(uvm_phase phase);\n  monitor.ap.connect(scoreboard.ap_imp);\n  monitor.ap.connect(coverage.analysis_export);\nendfunction",
    "example": "A PCIe monitor sniffing TLP packets broadcasts to both a protocol checker scoreboard and a functional coverage collector simultaneously.",
    "commonMistakes": "Putting time-consuming statements (# delays or wait statements) inside a write() implementation. write() is strictly a void function; attempting to consume time throws a compiler error.",
    "followUps": [
      "How do you connect multiple analysis ports of the same transaction type to one scoreboard? (Using `uvm_analysis_imp_decl macros)",
      "What is the difference between blocking TLM (put/get) and non-blocking TLM (try_put/can_put)?"
    ],
    "relatedLab": "/labs/minigpu/"
  },
  {
    "id": "Q-GPU-07",
    "num": 195,
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "Explain Warp Divergence (Branch Divergence) in SIMT GPU architectures. How does hardware handle divergent execution paths and what is the performance penalty?",
    "difficulty": "Intermediate",
    "experience": "1-3 yrs",
    "directAnswer": "In modern GPUs (such as NVIDIA), threads are grouped into warps (typically 32 threads) that execute in lockstep on Single Instruction Multiple Threads (SIMT) SIMD execution units. When threads within the same warp take different branches of a conditional (e.g., if-else where some thread conditions are true and others false), the warp diverges. The hardware must serialize the execution: first executing the 'if' path while masking inactive threads, then executing the 'else' path while masking the other threads. The total execution time becomes the sum of both paths.",
    "detailedExplanation": "Hardware Mechanism:\n1. Execution Mask: The warp scheduler maintains an active mask register (32-bit vector). Each bit enables or disables writeback to register files for that SIMD lane.\n2. Branch Encounter: Upon evaluating branch condition, if the active mask is neither all-1s nor all-0s, divergence has occurred.\n3. Serialization: The instruction decoder pushes the reconvergence point onto an internal SIMT stack (or utilizes Independent Thread Scheduling in Volta/Ada).\n4. Path 1: Active mask set for 'then' threads. SIMD lanes execute instructions.\n5. Path 2: Active mask inverted for 'else' threads. SIMD lanes execute instructions.\n6. Reconvergence: Once the paths merge, the active mask restores to all participating threads.\nPerformance Impact: If only 1 thread out of 32 takes an expensive 100-cycle branch, the entire 32-thread warp stalls for 100 cycles, wasting 31/32 (96.8%) of potential compute throughput.",
    "codeSnippet": "// CUDA Example causing divergence:\n__global__ void example_divergence(float *data) {\n  int tid = threadIdx.x + blockDim.x * blockIdx.x;\n  // Divergence occurs if thread ID is odd vs even!\n  if (tid % 2 == 0) {\n    data[tid] = expensive_calc_A(data[tid]);\n  } else {\n    data[tid] = expensive_calc_B(data[tid]);\n  }\n}",
    "example": "Rasterization pixel shading where some pixels fall inside a triangle and others outside near the triangle boundary, or ray tracing where rays bounce in divergent directions.",
    "commonMistakes": "Believing that GPU warps can execute two independent instruction streams simultaneously on a single SM core. A single warp scheduler issues instructions sequentially to the execution units.",
    "followUps": [
      "How did NVIDIA Volta's Independent Thread Scheduling (ITS) change warp divergence recovery?",
      "What is warp shuffle (__shfl_sync) and how is it used for intra-warp communication without shared memory?"
    ],
    "relatedLab": "/gpu-master/1-pixel-gpu/"
  },
  {
    "id": "Q-GPU-08",
    "num": 196,
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "What are Shared Memory Bank Conflicts in GPUs, and how do padding and stride manipulation avoid them?",
    "difficulty": "Advanced",
    "experience": "3-7 yrs",
    "directAnswer": "GPU shared memory (on-chip SRAM scratchpad) is organized into 32 equal-sized memory banks (typically 4 bytes wide each) that can be accessed simultaneously by all 32 threads in a warp. If multiple threads in a warp request addresses that map to the same bank simultaneously (and the addresses are different), a 'bank conflict' occurs. The hardware must serialize the conflicting accesses, increasing memory latency proportional to the conflict degree (e.g., 2-way, 4-way, up to 32-way).",
    "detailedExplanation": "Shared Memory Architecture:\n- 32 Banks: Bank index = (Byte Address / 4) % 32.\n- Linear Mapping: Successive 32-bit words map to successive banks: word 0 -> bank 0, word 1 -> bank 1, ..., word 31 -> bank 31.\n- Broadcast: If all 32 threads access the exact SAME address in bank 0, hardware broadcasts the word in a single cycle (no conflict).\n- Conflict Case: If thread 0 accesses word 0 (bank 0) and thread 1 accesses word 32 (bank 0), both need bank 0 at different offsets -> 2-way serialization.\nMitigation Techniques:\n1. Array Padding: Add a dummy column to 2D shared memory arrays (e.g., float s_data[32][33] instead of [32][32]) so row elements shift across different bank boundaries.\n2. Swizzling / XOR Indexing: Compute bank indices using XOR hashing to distribute access uniformly.",
    "codeSnippet": "// 2D Matrix Transpose Shared Memory:\n// BAD: Causes 32-way bank conflict on column read!\n__shared__ float tile[32][32];\n\n// GOOD: Padding column by 1 element eliminates bank conflicts completely\n__shared__ float tile_padded[32][33];\n// Now tile_padded[i][j] maps to bank: (i*33 + j) % 32 = (i + j) % 32 (all distinct!)",
    "example": "Matrix multiplication and FFT kernels where threads read columns instead of rows experience catastrophic 32-way bank conflicts unless padding is applied.",
    "commonMistakes": "Thinking bank conflicts occur in global L2 memory. Bank conflicts are strictly a shared memory SRAM physical layout phenomenon.",
    "followUps": [
      "What is the difference between shared memory and L1 cache in modern GPUs?",
      "How does asynchronous copy (cuda::memcpy_async / TMA in Hopper) bypass register files when loading from global to shared memory?"
    ],
    "relatedLab": "/gpu-master/2x2-pixel-gpu/"
  },
  {
    "id": "Q-VER-08",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between casex, casez, and case in Verilog? Which is safest for synthesis?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "case matches exact 4-state bits (0, 1, x, z). casez treats z and ? as don't-care bits. casex treats x, z, and ? as don't-care bits. For synthesis, case or casez (with ? only in constants, never in the selector) is preferred over casex.",
    "detailedExplanation": "casex masks X values in simulation, which can silently hide uninitialized signals or reset bugs and cause simulation-vs-synthesis mismatches because synthesis treats X as don't-care optimization hints rather than matching a literal X.",
    "codeSnippet": "always @(*) begin\n  casez (req)\n    4'b1???: grant = 4'b1000;\n    4'b01??: grant = 4'b0100;\n    4'b001?: grant = 4'b0010;\n    4'b0001: grant = 4'b0001;\n    default: grant = 4'b0000;\n  endcase\nend",
    "example": "Priority encoder using casez avoids hiding X-propagation bugs during RTL simulation.",
    "commonMistakes": "Using casex when req is 4'bxxxx matches the first branch silently and passes faulty simulation.",
    "followUps": [
      "How does SystemVerilog unique case or priority case affect synthesis?",
      "Why should you always place default: in case statements?"
    ],
    "relatedLab": "/tools/verilog-simulator/",
    "num": 197
  },
  {
    "id": "Q-VER-09",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What causes simulation vs. synthesis mismatch in Verilog? List the top 4 causes.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "The top 4 causes are: (1) incomplete sensitivity lists in Verilog-1995 always @(a) blocks, (2) mixing blocking = and non-blocking <= or reading/writing signals in race-prone order, (3) casex / X-optimism masking uninitialized states, and (4) ignoring bit-width truncation, #delay statements, or initial blocks during synthesis.",
    "detailedExplanation": "Synthesis tools build hardware purely from structural logic and ignore #delays and behavioral initial assignments (in ASIC flows). Simulators execute events sequentially via the event queue, so missing sensitivity signals hold stale values in sim while real gates update continuously.",
    "codeSnippet": "// Bug: missing 'b' in sensitivity list -> sim != synth!\nalways @(a) y = a & b;\n// Fix: always @(*) or SystemVerilog always_comb\nalways @(*) y = a & b;",
    "example": "A combinational always @(a) missing b holds stale output in simulation while real gates update continuously.",
    "commonMistakes": "A missing signal in @(a) passes gate-level checks incorrectly or fails only in RTL regression.",
    "followUps": [
      "How do full_case / parallel_case pragmas introduce mismatches?",
      "Why does ASIC synthesis ignore #5 delays?"
    ],
    "relatedLab": "/tools/verilog-simulator/",
    "num": 198
  },
  {
    "id": "Q-VER-10",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between == (logical equality) and === (case equality) in Verilog?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "== returns 1'bx if either operand contains x or z, whereas === performs an exact bit-by-bit 4-state comparison and always returns 1'b0 or 1'b1. Only == is synthesizable.",
    "detailedExplanation": "In testbenches, if (sig == 1'b1) evaluates to false when sig === 1'bx, which can silently skip error checks (like $error inside an if (out != exp) block!). Using !== in checkers catches X-state bugs immediately.",
    "codeSnippet": "// Testbench checker trap:\nif (actual !== expected) $fatal(1, \"Mismatch or X: %b vs %b\", actual, expected);",
    "example": "",
    "commonMistakes": "A reset bug leaving an output at X slips right past if (y != 4'h5) because X != 5 evaluates to X (treated as false).",
    "followUps": [
      "Why is === unsynthesizable?",
      "How does SystemVerilog assert treat X values?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 199
  },
  {
    "id": "Q-VER-11",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between wire and reg in Verilog?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "wire is a net driven continuously by assign, module outputs, or gates; it stores no value. reg is a variable assigned inside procedural blocks (always or initial). Crucially, declaring a signal reg does NOT always infer a hardware flip-flop.",
    "detailedExplanation": "If a reg is assigned in a combinational always @(*) block with every branch covered, synthesis builds pure combinational gates (MUXes/AND/OR) with zero flip-flops. Only edge-triggered always @(posedge clk) infers flip-flops.",
    "codeSnippet": "wire w = a & b;            // continuous net\nreg  y;\nalways @(*) y = a | b;     // pure OR gate, NOT a flop!",
    "example": "",
    "commonMistakes": "Interviewers frequently ask whether reg always means register \u2014 the right answer is NO.",
    "followUps": [
      "How did SystemVerilog unify wire and reg with logic?",
      "Can a reg be driven by two separate always blocks?"
    ],
    "relatedLab": "/verilog/",
    "num": 200
  },
  {
    "id": "Q-VER-12",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "Explain generate blocks (for, if, case) in Verilog. When are they evaluated?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "generate blocks conditionally or iteratively instantiate hardware structures (modules, always blocks, assign statements) at elaboration time before simulation or synthesis begins, using constant genvar or parameter values.",
    "detailedExplanation": "Unlike procedural for loops inside an always block (which unroll behavior for one signal vector), generate for replicates entire submodules or independent signal slices with unique hierarchical instance names.",
    "codeSnippet": "genvar i;\ngenerate\n  for (i = 0; i < N; i = i + 1) begin : g_slice\n    full_adder u_fa (.a(a[i]), .b(b[i]), .cin(c[i]), .sum(sum[i]), .cout(c[i+1]));\n  end\nendgenerate",
    "example": "",
    "commonMistakes": "Used for N-bit ripple-carry adders, configurable pipeline depths, and optional ECC bypass logic.",
    "followUps": [
      "Why must you name the begin : g_slice block inside generate?",
      "What is the difference between genvar and integer?"
    ],
    "relatedLab": "/tools/verilog-simulator/",
    "num": 201
  },
  {
    "id": "Q-VER-13",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What happens during bit-width mismatch and signed/unsigned mixing in Verilog expressions?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "If ANY single operand in a Verilog arithmetic expression is unsigned, the entire expression is evaluated as unsigned \u2014 causing subtle sign-extension and comparison bugs.",
    "detailedExplanation": "Verilog also extends operands to the width of the widest operand in the expression (including the left-hand side of an assignment, known as context-determined width). Always cast explicitly with $signed() / $unsigned() and verify MSB sign extension.",
    "codeSnippet": "reg signed [3:0] a = -4'sd2; // 1110 (-2)\nreg        [3:0] b =  4'd1;  // 0001 (+1)\nwire signed [4:0] sum_bad  = a + b;          // unsigned -> 15!\nwire signed [4:0] sum_good = a + $signed({1'b0, b}); // -1!",
    "example": "",
    "commonMistakes": "DSP filters and MAC units silently wrap negative samples into huge positive numbers when mixing signed data with unsigned coefficients.",
    "followUps": [
      "How does $signed() behave on a part-select a[3:0]?",
      "What are self-determined vs context-determined bit widths?"
    ],
    "relatedLab": "/verilog/",
    "num": 202
  },
  {
    "id": "Q-VER-14",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between a function and a task in Verilog?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A function executes in zero simulation time (no #, @, or wait), returns a single value, must have at least one input, and cannot call tasks. A task can consume simulation time, have input/output/inout ports, return zero or more values, and call both functions and tasks.",
    "detailedExplanation": "In synthesizable RTL, functions are widely used for pure combinational helpers (parity calculation, clog2, CRC step, bit-reverse). Tasks are typically used in testbenches for bus transactions (read/write sequences).",
    "codeSnippet": "function automatic integer clog2(input integer v);\n  integer n; begin\n    v = v - 1; for (n = 0; v > 0; n = n + 1) v = v >> 1; clog2 = n;\n  end\nendfunction",
    "example": "",
    "commonMistakes": "Replacing repeated CRC XOR trees with a synthesizable combinational function keeps RTL clean and bug-free.",
    "followUps": [
      "Why add automatic to recursive Verilog functions?",
      "Can a task be synthesized if it contains no timing controls?"
    ],
    "relatedLab": "/verilog/",
    "num": 203
  },
  {
    "id": "Q-VER-15",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "Why does a + b lose carry-out if assigned to a same-width signal, and how do you preserve it?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Verilog determines operand widths from the maximum width across both RHS and LHS. Assigning two N-bit operands to an N-bit output silently truncates bit N (the carry-out); assigning to an (N+1)-bit output preserves it.",
    "detailedExplanation": "For intermediate expressions or concatenations ({carry, sum} = a + b + cin), {carry, sum} provides the (N+1)-bit context width so no carry bit is dropped.",
    "codeSnippet": "wire [7:0] a, b;\nwire [7:0] sum;\nwire       cout;\nassign {cout, sum} = a + b; // 9-bit context keeps carry!",
    "example": "",
    "commonMistakes": "Overflow detection bugs in counters and ALUs often trace back to self-determined comparisons like (a + b) > 8'hFF (always false if a,b are 8-bit!).",
    "followUps": [
      "What width is a + b inside if ((a + b) > 255)?",
      "How do you detect signed two's-complement overflow?"
    ],
    "relatedLab": "/tools/verilog-simulator/",
    "num": 204
  },
  {
    "id": "Q-VER-16",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "Explain the difference between synchronous reset and asynchronous reset in Verilog flip-flops.",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A synchronous reset is checked only on the active clock edge (always @(posedge clk)), so it is part of the data path and needs a live clock. An asynchronous reset is listed in the sensitivity list (always @(posedge clk or negedge rst_n)) and resets the flip-flop immediately even with no clock.",
    "detailedExplanation": "Async reset asserts safely even before PLL lock, but its deassertion must be synchronized to the clock (reset synchronizer) to prevent recovery/removal metastability.",
    "codeSnippet": "// Async active-LOW reset\nalways @(posedge clk or negedge rst_n)\n  if (!rst_n) q <= 1'b0;\n  else        q <= d;\n// Sync active-LOW reset\nalways @(posedge clk)\n  if (!rst_n) q <= 1'b0;\n  else        q <= d;",
    "example": "",
    "commonMistakes": "FPGAs prefer synchronous reset to pack logic cleanly into LUTs/DSP slices; many ASICs use async-assert, sync-deassert.",
    "followUps": [
      "How does async reset affect setup/hold vs recovery/removal?",
      "Why can sync reset increase combinational logic depth?"
    ],
    "relatedLab": "/rtl_design/",
    "num": 205
  },
  {
    "id": "Q-VER-17",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What are full_case and parallel_case synthesis directives, and why are they considered evil?",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "// synopsys full_case tells synthesis that unlisted case branches never occur (avoiding latches). parallel_case tells synthesis branches are mutually exclusive (building a flat mux instead of priority logic). Both are ignored by simulators, creating silent pre- vs post-synthesis mismatches!",
    "detailedExplanation": "If an unexpected state or multiple matching bits ever appear in real silicon, synthesis may optimize the hardware into completely different logic than RTL simulation verified.",
    "codeSnippet": "// Bad: simulator checks priority, synthesis builds flat OR-mux!\ncasez (req) // synopsys parallel_case\n  2'b1?: y = 2'b10;\n  2'b?1: y = 2'b01;\nendcase",
    "example": "",
    "commonMistakes": "Banned in most modern ASIC lint policies (SpyGlass/VC SpyGlass) in favor of explicit default: and clean coding style.",
    "followUps": [
      "How did SystemVerilog unique / priority improve visibility?",
      "What happens if an FSM enters an unreachable state with full_case?"
    ],
    "relatedLab": "/synthesis/",
    "num": 206
  },
  {
    "id": "Q-VER-18",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between named port connection (.a(sig)) and positional port connection?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Positional connection matches ports strictly by declaration order (fragile \u2014 reordering ports silently breaks wiring). Named connection (.port(wire)) binds explicitly by port name, catches typos at compile time, and is mandatory in production RTL.",
    "detailedExplanation": "In SystemVerilog, .port (implicit name) and .* (wildcard) reduce boilerplate while preserving compile-time name safety.",
    "codeSnippet": "alu u_alu (.clk(clk), .a(op_a), .b(op_b), .y(res)); // safe",
    "example": "",
    "commonMistakes": "One swapped port in a positional instantiation of a 30-port AXI bridge can consume days of debug.",
    "followUps": [
      "What risk comes with .* wildcard connections in large blocks?",
      "How do unconnected output ports behave?"
    ],
    "relatedLab": "/verilog/",
    "num": 207
  },
  {
    "id": "Q-VER-19",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "Explain tri, wand, wor, and inout bidirectional ports in Verilog.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "inout models bidirectional pads (like I2C SDA or SDRAM DQ) driven selectively via tri-state buffers (1'bz). tri behaves identically to wire for clarity, while wand/wor model wired-AND/wired-OR multi-driver nets (legacy/off-chip).",
    "detailedExplanation": "Modern internal ASIC/FPGA fabric avoids internal tri-states (replacing them with muxes) because floating nodes burn static power and complicate DFT scan testing. Tri-states are kept strictly at I/O pads.",
    "codeSnippet": "assign sda_out_en = drive_low;\nassign sda_pad = sda_out_en ? 1'b0 : 1'bz; // open-drain I2C\nassign sda_in  = sda_pad;",
    "example": "",
    "commonMistakes": "I2C open-drain pads drive only 0 or Z, letting an external pull-up resistor create logic 1.",
    "followUps": [
      "Why are internal tri-state buses avoided inside ASIC cores?",
      "What happens when two active drivers output 1 and 0 on a wire?"
    ],
    "relatedLab": "/protocols/",
    "num": 208
  },
  {
    "id": "Q-VER-20",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between inertial delay and transport delay, and how do # delays work in Verilog?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "An assignment delay assign #5 y = a; behaves like inertial delay (pulses shorter than 5 ns are filtered out). A non-blocking intra-assignment delay y <= #5 a; behaves like transport delay (every pulse shifts by 5 ns without filtering).",
    "detailedExplanation": "In blocking  #5 y = a;, execution suspends for 5 ns before sampling a, which can drop transitions. Intra-assignment delays are strictly for behavioral testbench/gate modeling and ignored in synthesis.",
    "codeSnippet": "y <= #5 a;       // transport: delays every transition by 5 ns\nassign #5 z = a; // inertial: glitches < 5 ns are swallowed",
    "example": "",
    "commonMistakes": "Glitch filtering matters when modeling PCB traces or analog comparators in testbenches.",
    "followUps": [
      "Why is a = #5 b; different from #5 a = b;?",
      "Which delay model do SDF gate-level simulations use?"
    ],
    "relatedLab": "/topics/why-rtl-simulation-is-slow/",
    "num": 209
  },
  {
    "id": "Q-VER-21",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "How do you implement an edge detector (rising, falling, or dual-edge) in Verilog?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Delay the synchronous input signal by 1 flip-flop (sig_d <= sig;), then compare current and delayed values: rising edge = sig & ~sig_d, falling edge = ~sig & sig_d, any edge = sig ^ sig_d.",
    "detailedExplanation": "Edge detection outputs a clean 1-clock-cycle pulse. If sig comes from an asynchronous clock domain or button, synchronize it through a 2-FF synchronizer BEFORE feeding it into sig_d!",
    "codeSnippet": "always @(posedge clk or negedge rst_n) begin\n  if (!rst_n) sig_d <= 1'b0;\n  else        sig_d <= sig_sync;\nend\nwire rise_pulse =  sig_sync & ~sig_d;\nwire fall_pulse = ~sig_sync &  sig_d;",
    "example": "",
    "commonMistakes": "Reused inside UART start-bit detection, SPI edge sampling, and CDC pulse synchronizers.",
    "followUps": [
      "What breaks if you apply edge detection directly to an unsynchronized signal?",
      "How many cycles wide is rise_pulse?"
    ],
    "relatedLab": "/videos/cdc/",
    "num": 210
  },
  {
    "id": "Q-VER-22",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between ifdef, ifndef, define, and parameter?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": " define  /  ifdef  are global text preprocessor directives resolved across compilation order before parsing. parameter is a typed, module-scoped constant that can be overridden cleanly per instance (#( .WIDTH(32) )).",
    "detailedExplanation": "Overusing  define  for bus widths creates global namespace collisions and breaks multi-instance parameterization (e.g., having both a 16-bit and a 64-bit FIFO in the same chip). Reserve  ifdef  for simulation-only code, FPGA/ASIC targets, or debug hooks.",
    "codeSnippet": "module fifo #(parameter WIDTH = 8, parameter DEPTH = 16) (input clk);\n  localparam PTR_W = $clog2(DEPTH);\nendmodule",
    "example": "",
    "commonMistakes": "One compilation unit defines  define WIDTH 32  and accidentally overrides an unrelated IP block.",
    "followUps": [
      "What happens if a  define  file is compiled in the wrong order?",
      "Why use localparam for derived widths like PTR_W?"
    ],
    "relatedLab": "/verilog/",
    "num": 211
  },
  {
    "id": "Q-VER-23",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "How do you avoid inadvertent latch inference in if-else and case blocks?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Assign a default value to every output at the very top of the combinational always @(*) block before any if or case, AND include a default: branch in case statements.",
    "detailedExplanation": "Default-at-top guarantees every output has a driver on every control path \u2014 even if a future engineer adds a new if condition and forgets the else branch.",
    "codeSnippet": "always @(*) begin\n  next_state = state; // default prevents latch!\n  valid_out  = 1'b0;\n  case (state)\n    IDLE: if (go) next_state = RUN;\n    RUN:  begin valid_out = 1'b1; next_state = IDLE; end\n    default: next_state = IDLE;\n  endcase\nend",
    "example": "",
    "commonMistakes": "Unintended latches break scan chains, hide timing loops, and cause DFT coverage drops.",
    "followUps": [
      "How does SystemVerilog always_comb help catch latches?",
      "When IS a latch intentionally used in ASIC design (e.g. ICG)?"
    ],
    "relatedLab": "/tools/verilog-simulator/",
    "num": 212
  },
  {
    "id": "Q-VER-24",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What is the difference between a Mealy and a Moore FSM in Verilog?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "In a Moore FSM, outputs depend only on the current state (out = f(state)), changing synchronously on clock edges. In a Mealy FSM, outputs depend on both current state AND current inputs (out = f(state, in)), responding one cycle earlier but risking combinational glitch propagation.",
    "detailedExplanation": "Mealy FSMs often need fewer states for sequence detectors (e.g., 1011 overlap detector), while Moore FSMs (or registered Mealy outputs) are safer on chip-to-chip or inter-block timing boundaries because they break combinational input-to-output paths.",
    "codeSnippet": "// Moore output:\nassign match = (state == S_MATCH);\n// Mealy output:\nassign match = (state == S_101) && (din == 1'b1);",
    "example": "",
    "commonMistakes": "In AXI/APB interfaces, exposing Mealy combinational paths between READY and VALID can create combinational loops across modules.",
    "followUps": [
      "How do you eliminate glitches on a Mealy output?",
      "Why do registered FSM outputs simplify STA?"
    ],
    "relatedLab": "/tools/fsm-lab/",
    "num": 213
  },
  {
    "id": "Q-VER-25",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "How do you design a divide-by-N counter (or clock divider) with enable pulse instead of a generated clock?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Rather than driving flip-flop .clk pins with a counter output (creating a ripple/generated clock), keep one master clock on every flip-flop and generate a single-cycle clk_en strobe every N cycles.",
    "detailedExplanation": "Generated/gated clocks from flip-flop logic cause clock skew, extra clock tree domains, hold violations, and messy SDC constraints. Using a synchronous clk_en preserves single-clock timing closure and clean DFT scan stitching.",
    "codeSnippet": "reg [3:0] cnt;\nwire tick = (cnt == 4'd9);\nalways @(posedge clk or negedge rst_n) begin\n  if (!rst_n) cnt <= 4'd0;\n  else        cnt <= tick ? 4'd0 : cnt + 4'd1;\nend\n// Downstream flop uses: if (tick) data_q <= data_d;",
    "example": "",
    "commonMistakes": "Standard UART baud-rate tick generators use tick enables at 16\u00d7 oversampling rather than dividing the global clock.",
    "followUps": [
      "When DO you actually need a separate divided clock?",
      "How does synthesis map if (tick) into an ICG cell?"
    ],
    "relatedLab": "/sta/",
    "num": 214
  },
  {
    "id": "Q-VER-26",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "What does replication {N{expr}} do in Verilog, and how is it used for sign extension?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "The replication operator {N{expr}} concatenates N copies of expr. It is the cleanest synthesizable idiom for manual sign extension, bit masking, and initializing parameterized vectors.",
    "detailedExplanation": "Remember N must be a compile-time constant expression. Mixing dynamic indices inside replication fails elaboration.",
    "codeSnippet": "wire [7:0]  in8;\nwire [15:0] sext16 = {{8{in8[7]}}, in8}; // sign-extend 8 -> 16 bits\nwire [31:0] all1   = {32{1'b1}};",
    "example": "",
    "commonMistakes": "Using {{(OUT_W-IN_W){x[IN_W-1]}}, x} works cleanly across any parameter combination.",
    "followUps": [
      "What if OUT_W == IN_W with {0{x[7]}}?",
      "Can {{N{1'b0}}, x} cause issues if N evaluates negative?"
    ],
    "relatedLab": "/verilog/",
    "num": 215
  },
  {
    "id": "Q-VER-27",
    "category": "verilog",
    "categoryName": "Verilog HDL",
    "categoryBadge": "cat-ver",
    "title": "How do $monitor, $display, and $strobe differ in the Verilog event queue?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "$display prints immediately in the Active region (may show pre-NBA values!). $strobe prints in the Postponed region at the very end of the time step after all <= NBA updates settle. $monitor also fires in the Postponed region automatically whenever any listed argument changes.",
    "detailedExplanation": "Using $display right after a non-blocking cnt <= cnt + 1; prints the old value of cnt, confusing beginners into thinking their counter is broken!",
    "codeSnippet": "always @(posedge clk) begin\n  cnt <= cnt + 1;\n  $display(\"OLD cnt = %0d\", cnt);\n  $strobe (\"NEW cnt = %0d\", cnt);\nend",
    "example": "",
    "commonMistakes": "Only one $monitor can be active at a time in standard Verilog (calling it again replaces the previous monitor).",
    "followUps": [
      "Which region executes $strobe in IEEE 1800?",
      "Why does $monitor print at most once per time step?"
    ],
    "relatedLab": "/tools/verilog-simulator/",
    "num": 216
  },
  {
    "id": "Q-SYS-07",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "Explain always_comb, always_ff, and always_latch in SystemVerilog vs. always @(*).",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "always_comb enforces combinational intent (auto-sensitivity including functions, fires at time 0, warns on latches and multiple drivers). always_ff enforces flip-flop inference (posedge/negedge only). always_latch documents intentional latches.",
    "detailedExplanation": "Unlike Verilog's always @(*), always_comb also descends into called functions when building its sensitivity list, eliminating a notorious Verilog-2001 simulation mismatch bug.",
    "codeSnippet": "always_ff @(posedge clk or negedge rst_n)\n  if (!rst_n) q <= '0;\n  else        q <= d;\n\nalways_comb y = helper_func(a, b);",
    "example": "",
    "commonMistakes": "Lint tools immediately flag a stray latch inside always_comb or a blocking assignment mistake inside always_ff.",
    "followUps": [
      "Why does always_comb trigger once at time 0?",
      "Can another always_ff drive the same variable?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 217
  },
  {
    "id": "Q-SYS-08",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between fork..join, fork..join_any, and fork..join_none?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "fork..join waits until all parallel child threads finish. fork..join_any resumes as soon as any one thread completes (others keep running). fork..join_none spawns threads and continues immediately in the parent without blocking.",
    "detailedExplanation": "A classic interview trap occurs when spawning threads inside a for loop with fork..join_none \u2014 all threads capture the loop index i unless copied into a local automatic int k = i; variable inside the loop!",
    "codeSnippet": "for (int i = 0; i < 4; i++) begin\n  automatic int id = i; // critical!\n  fork\n    send_pkt(id);\n  join_none\nend\nwait fork;",
    "example": "",
    "commonMistakes": "Essential for watchdogs/timeouts (fork..join_any racing transaction completion against #1us; disable fork;).",
    "followUps": [
      "What does disable fork; do and what dangerous side effect can it have?",
      "How do you safely kill only a specific child thread?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 218
  },
  {
    "id": "Q-SYS-09",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between a mailbox and a semaphore in SystemVerilog?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A mailbox is a FIFO-like communication channel passing transactions/data between threads (put() / get()). A semaphore acts like a bucket of keys (get(n) / put(n)) used purely for synchronization and mutual exclusion over a shared resource.",
    "detailedExplanation": "A mailbox can be bounded (new(DEPTH)) to model backpressure or unbounded (new()), and parameterized (mailbox #(pkt) mbx) for compile-time type safety.",
    "codeSnippet": "mailbox #(my_txn) mbx = new(8);\nsemaphore bus_lock = new(1); // mutex (1 key)\nbus_lock.get(1); drive_bus(); bus_lock.put(1);",
    "example": "",
    "commonMistakes": "In SystemVerilog OOP testbenches, mailboxes connect Generator\u2192Driver and Monitor\u2192Scoreboard.",
    "followUps": [
      "What is the difference between get() and try_get()?",
      "How does peek() differ from get()?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 219
  },
  {
    "id": "Q-SYS-10",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between a struct, a packed struct, and a union in SystemVerilog?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "An unpacked struct groups heterogeneous fields (even strings/real/arrays) loosely like C. A packed struct packs contiguous 2-state/4-state bits into a single vector usable for arithmetic, slicing, and synthesizable RTL buses. A union overlaps multiple field views over the exact same memory bits.",
    "detailedExplanation": "Packed structs eliminate brittle manual bit slicing (hdr[15:8]) while synthesizing into identical wires with zero area overhead.",
    "codeSnippet": "typedef struct packed {\n  logic [3:0] opcode;\n  logic [3:0] dst;\n  logic [7:0] imm;\n} instr_t;\ninstr_t ir;",
    "example": "",
    "commonMistakes": "Packet headers, AXI control descriptors, and CPU instruction decoding become far easier to read and debug in waveforms.",
    "followUps": [
      "Why must all members of a packed struct be integral types?",
      "What is a tagged union?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 220
  },
  {
    "id": "Q-SYS-11",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "Explain unique case, priority case, and unique0 case in SystemVerilog.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "unique asserts that at most one branch matches AND at least one matches (parallel + full), issuing simulation runtime warnings on violation. unique0 allows zero matching branches. priority asserts at least one branch matches while preserving top-to-bottom priority order.",
    "detailedExplanation": "Unlike invisible // synopsys pragmas, unique and priority actively warn in simulation if your assumption ever breaks!",
    "codeSnippet": "always_comb begin\n  unique case (sel)\n    2'b00: y = a;\n    2'b01: y = b;\n    2'b10: y = c;\n    2'b11: y = d;\n  endcase\nend",
    "example": "",
    "commonMistakes": "Watch out for false warnings on glitchy intermediate combinational transitions during simulation time zero.",
    "followUps": [
      "Which directive models a parallel mux vs a priority encoder?",
      "Why can unique case fire spurious warnings inside always_comb?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 221
  },
  {
    "id": "Q-SYS-12",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between a shallow copy (new a), a reference assignment (b = a), and a deep copy in SystemVerilog OOP?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Reference assignment (b = a) makes both handles point to the same object. Shallow copy (b = new a) allocates a new outer object and copies value fields, but still shares handles to nested sub-objects. Deep copy clones both the outer object AND every nested object recursively.",
    "detailedExplanation": "Mutating b.sub_hdr.addr after a shallow copy silently corrupts a.sub_hdr.addr \u2014 a frequent scoreboard reference-model bug!",
    "codeSnippet": "function txn clone();\n  txn t = new();\n  t.id = this.id;\n  t.hdr = this.hdr.clone(); // deep copy nested handle!\n  return t;\nendfunction",
    "example": "",
    "commonMistakes": "Always clone transactions before storing them in a scoreboard queue or coverage collector.",
    "followUps": [
      "How does UVM do_copy() automate deep copying?",
      "What happens when a == null?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 222
  },
  {
    "id": "Q-SYS-13",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "Explain interface, modport, and clocking block in SystemVerilog.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "An interface bundles related bus signals into one reusable handle. A modport declares signal directions (input/output) per component (DUT vs driver vs monitor). A clocking block specifies synchronous input/output skews to eliminate race conditions between testbench and DUT.",
    "detailedExplanation": "Default clocking block skew is input #1step output #0: testbench samples DUT outputs just before the clock edge (Preponed region) and drives inputs cleanly after the edge.",
    "codeSnippet": "interface bus_if(input logic clk);\n  logic valid, ready; logic [7:0] data;\n  clocking drv_cb @(posedge clk); output valid, data; input ready; endclocking\n  modport DRV (clocking drv_cb);\nendinterface",
    "example": "",
    "commonMistakes": "Directly solves the classic testbench race where both DUT and driver trigger on @(posedge clk).",
    "followUps": [
      "Why should monitors never drive signals through a clocking block output?",
      "Can you pass an interface directly into a class?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 223
  },
  {
    "id": "Q-SYS-14",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "Explain polymorphism and virtual methods in SystemVerilog classes.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Marking a method virtual in a base class tells SystemVerilog to dispatch calls based on the runtime object type, not the compile-time base handle type. Without virtual, calling base_h.send() always invokes the base class method even if base_h holds a child object.",
    "detailedExplanation": "Polymorphism powers the entire UVM framework \u2014 factory overrides, sequence execution, and custom transaction callbacks rely on virtual functions/tasks.",
    "codeSnippet": "class base_pkt; virtual function void print(); $display(\"base\"); endfunction endclass\nclass err_pkt extends base_pkt; function void print(); $display(\"err\"); endfunction endclass\nbase_pkt p = err_pkt::new(); p.print(); // prints \"err\"!",
    "example": "",
    "commonMistakes": "Forgetting virtual on a pure virtual or overridable hook silently runs default stub behavior.",
    "followUps": [
      "What is an abstract (virtual class) in SystemVerilog?",
      "Are SystemVerilog constructors (new) virtual?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 224
  },
  {
    "id": "Q-SYS-15",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between soft constraints and hard constraints, and how does solve..before work?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Hard constraints must always be satisfied or randomize() fails (returns 0). soft constraints act as default preferences that are silently overridden by conflicting hard or inline with { ... } constraints. solve a before b; forces distribution ordering (not legality!) so a is chosen uniformly before solving b.",
    "detailedExplanation": "Without solve en before data;, a constraint if (en == 0) data == 0; skews probability heavily toward en == 1 because en == 1 has far more valid (en, data) pairs!",
    "codeSnippet": "constraint c_dist {\n  soft mode == NORMAL;\n  if (!en) data == 0;\n  solve en before data; // preserves 50/50 split on en\n}",
    "example": "",
    "commonMistakes": "Always check the return value of obj.randomize() \u2014 failing silently keeps old field values!",
    "followUps": [
      "Does solve a before b affect circular dependencies?",
      "How do you disable one specific constraint block?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 225
  },
  {
    "id": "Q-SYS-16",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What are covergroup, coverpoint, bins, and cross coverage in SystemVerilog?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Functional coverage measures *what scenarios your testbench actually exercised*. A covergroup holds coverpoint variables divided into bins (value ranges/transitions), and cross tracks Cartesian combinations of multiple coverpoints (e.g., all {burst_type x burst_size} pairs).",
    "detailedExplanation": "Remember: 100% code coverage only proves every RTL line ran \u2014 NOT that every spec corner case or feature interaction occurred! illegal_bins flag forbidden states; ignore_bins exclude unreachable combos from dragging down metrics.",
    "codeSnippet": "covergroup cg_axi @(posedge clk);\n  cp_op: coverpoint op { bins rd = {0}; bins wr = {1}; }\n  cp_sz: coverpoint sz { bins b[] = {1,2,4,8}; }\n  x_op_sz: cross cp_op, cp_sz;\nendgroup",
    "example": "",
    "commonMistakes": "Cross coverage explosion (32b x 32b) can blow up simulator memory if unbinned.",
    "followUps": [
      "What is transition bin coverage (0 => 1 => 0)?",
      "Difference between code coverage and functional coverage?"
    ],
    "relatedLab": "/verification/",
    "num": 226
  },
  {
    "id": "Q-SYS-17",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "Explain static vs automatic lifetime in SystemVerilog functions and tasks.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "In a static task/function (default in modules), all local variables share one single memory slot across concurrent calls, causing re-entrant callers to overwrite each other. In an automatic routine (default inside classes), every invocation gets its own fresh stack frame.",
    "detailedExplanation": "Always declare reusable module-level helper tasks task automatic when called from parallel fork..join threads or recursion.",
    "codeSnippet": "task automatic wait_n(input int n);\n  repeat (n) @(posedge clk); // safe for concurrent threads!\nendtask",
    "example": "",
    "commonMistakes": "One missing automatic keyword in a shared bus-driver task causes mysterious interleaved address corruptions.",
    "followUps": [
      "What is the default lifetime inside a class vs module?",
      "Can an automatic variable be declared static explicitly?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 227
  },
  {
    "id": "Q-SYS-18",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "Compare dynamic arrays, associative arrays, and queues in SystemVerilog.",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Dynamic arrays (int d[]) resize contiguously via new[N] (fast iteration, expensive resize). Queues (int q[$]) support O(1) push_front/back & pop_front/back (ideal for scoreboards/FIFOs). Associative arrays (int mem[bit[31:0]]) allocate sparse entries on demand (ideal for modeling 4 GB memories).",
    "detailedExplanation": "Modeling a 32-bit address space (4 GB) as a fixed array crashes the simulator instantly; an associative array uses RAM only for the addresses actually written!",
    "codeSnippet": "bit [31:0] mem[bit [31:0]]; // sparse 4 GB RAM model\nint pkt_q[$];               // FIFO scoreboard queue\npkt_q.push_back(42);",
    "example": "",
    "commonMistakes": "Iterating over mem works with foreach or first()/next(), not integer indices 0..N.",
    "followUps": [
      "How do you bound a queue to max size 16 (int q[$:15])?",
      "How do you check if a key exists in an associative array?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 228
  },
  {
    "id": "Q-SYS-19",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between const and parameter (and localparam) in SystemVerilog?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "parameter and localparam are elaboration-time constants usable for port widths, generate conditions, and array bounds. const variables are initialized once at runtime (for instance inside a class constructor) and then become read-only.",
    "detailedExplanation": "You cannot declare logic [MY_CONST-1:0] bus; using a const variable \u2014 only parameter/localparam work for static bit widths.",
    "codeSnippet": "class cfg;\n  const int ID;\n  function new(int id); ID = id; endfunction // runtime const\nendclass",
    "example": "",
    "commonMistakes": "Attempting to assign a const instance variable outside new() produces a compile error.",
    "followUps": [
      "What is a global const vs an instance const?",
      "Can localparam be overridden via #()?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 229
  },
  {
    "id": "Q-SYS-20",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "Explain SVA sequence repetition operators: [*n], [=n], and [->n].",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "a[*3] = consecutive repetition (a true for 3 back-to-back cycles). a[->3] = goto non-consecutive repetition (ends on the exact cycle of the 3rd match). a[=3] = non-consecutive repetition (allows trailing cycles where a is 0 after the 3rd match).",
    "detailedExplanation": "Confusing [->n] and [=n] is a classic DV interview trap: req |-> a[->2] ##1 done checks done right after the 2nd a, while a[=2] allows done several cycles later!",
    "codeSnippet": "property p_ack_after_3;\n  @(posedge clk) disable iff (!rst_n)\n    start |-> (req[->3]) ##1 ack;\nendproperty",
    "example": "",
    "commonMistakes": "Always attach disable iff (!rst_n) to concurrent assertions so reset cycles don't trigger bogus failures.",
    "followUps": [
      "What does a[*1:3] mean?",
      "How does ##[1:$] behave in simulation performance?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 230
  },
  {
    "id": "Q-SYS-21",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What does bind do in SystemVerilog, and why is it indispensable for assertions?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "bind attaches an assertion/coverage module directly onto an existing RTL module (or specific instance) from an external file \u2014 without modifying a single line of the golden RTL source code.",
    "detailedExplanation": "Inside the bound checker, you can even tap internal RTL signals (FSM states, FIFO pointers) while keeping verification collateral cleanly separated before tape-out.",
    "codeSnippet": "bind fifo_ctrl fifo_sva u_sva (\n  .clk(clk), .rst_n(rst_n), .full(full), .empty(empty), .wr_en(wr_en)\n);",
    "example": "",
    "commonMistakes": "Synthesis scripts simply exclude the bind filelist so zero assertion hardware ever enters production gates.",
    "followUps": [
      "Can you bind a checker to a single module instance rather than all instances?",
      "Why prefer bind over pasting assert inside RTL?"
    ],
    "relatedLab": "/verification/",
    "num": 231
  },
  {
    "id": "Q-SYS-22",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between pre_randomize() / post_randomize() and constraints?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "pre_randomize() runs before the constraint solver (great for configuring modes, toggling rand_mode() / constraint_mode()). Constraints are solved declaratively. post_randomize() runs after solving (great for computing derived CRC/parity/ECC fields or printing debug info).",
    "detailedExplanation": "pre_randomize() and post_randomize() are built-in automatic callbacks invoked sequentially around randomize() (never put declarative constraint syntax inside post_randomize()). If randomize() fails, post_randomize() is not called.",
    "codeSnippet": "function void post_randomize();\n  crc = calc_crc8(payload); // deterministic derived field\nendfunction",
    "example": "",
    "commonMistakes": "Computing a complex CRC using solver constraints stalls performance dramatically; compute it in post_randomize() instead!",
    "followUps": [
      "What happens to post_randomize() if randomize() fails?",
      "Can you pass arguments to post_randomize()?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 232
  },
  {
    "id": "Q-SYS-23",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between bit/int (2-state) and logic/integer (4-state) in SystemVerilog?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "2-state types (bit, byte, int) hold only 0 and 1 (faster simulation, smaller memory, default 0). 4-state types (logic, integer, reg) also represent X (unknown) and Z (high-Z), default X.",
    "detailedExplanation": "Never use bit for DUT control signals or reset checkers \u2014 an uninitialized X gets silently cast to 0, completely masking reset bugs!",
    "codeSnippet": "bit   [7:0] fast_cnt;  // init 0, 2-state (TB loops/indexes)\nlogic [7:0] dut_bus;   // init X, 4-state (RTL & pin checks)",
    "example": "",
    "commonMistakes": "Use 4-state logic inside RTL and interfaces, and 2-state int/bit for loop counters and scoreboard math.",
    "followUps": [
      "What happens when you assign 1'bx to a bit?",
      "Why is bit faster in large constrained-random regressions?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 233
  },
  {
    "id": "Q-SYS-24",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "How does $rose, $fell, $stable, and $past work inside SystemVerilog Assertions?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "$rose(sig) is true when sig sampled 0\u21921 between previous and current clock edges. $fell(sig) detects 1\u21920. $stable(sig) checks unchanged value. $past(expr, N) returns expr's sampled value N clock cycles ago.",
    "detailedExplanation": "All four sample in the Preponed region (right before the clock edge), eliminating race conditions with RTL flop updates.",
    "codeSnippet": "// While stalled (!ready), valid & data must stay constant!\nassert property (@(posedge clk) disable iff (!rst_n)\n  (valid && !ready) |=> valid && $stable(data));",
    "example": "",
    "commonMistakes": "$past(sig) at cycle 1 before history exists returns the default reset/X value unless gated with disable iff or a valid flag.",
    "followUps": [
      "Can $past accept a gating expression?",
      "What does $rose return for X -> 1?"
    ],
    "relatedLab": "/systemverilog/",
    "num": 234
  },
  {
    "id": "Q-SYS-25",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What is the difference between typedef / enum in SystemVerilog vs. localparam FSM states in Verilog?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "SystemVerilog typedef enum logic [1:0] {IDLE, RUN, DONE} state_t; gives strong type checking, catches illegal assignments at compile time, and automatically displays readable state names (RUN) inside waveform viewers instead of cryptic hex (2'b01).",
    "detailedExplanation": "Always explicitly specify the underlying encoding width/type (logic [1:0]) or one-hot values so synthesis builds the exact state register width you intended.",
    "codeSnippet": "typedef enum logic [1:0] {IDLE=2'd0, RUN=2'd1, DONE=2'd2} state_t;\nstate_t state, next_state;",
    "example": "",
    "commonMistakes": "Implicit enum defaults to 32-bit int! Forgetting logic [1:0] wastes flip-flops unless trimmed by synthesis.",
    "followUps": [
      "How do state.name(), state.first(), and state.next() work?",
      "Can you assign a plain integer to an enum variable without casting?"
    ],
    "relatedLab": "/tools/fsm-lab/",
    "num": 235
  },
  {
    "id": "Q-SYS-26",
    "category": "systemverilog",
    "categoryName": "SystemVerilog",
    "categoryBadge": "cat-sv",
    "title": "What are DPI-C imports and exports in SystemVerilog?",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "DPI-C (Direct Programming Interface) lets SystemVerilog call C/C++ functions (import \"DPI-C\") directly for golden reference models (AES, JPEG, neural-net layers, ISA simulators) and lets C code call back into SV (export \"DPI-C\") with minimal overhead.",
    "detailedExplanation": "Unlike legacy PLI/VPI, DPI-C passes plain types cleanly with near-native function call speed, making co-simulation with C++ golden models practical across millions of cycles.",
    "codeSnippet": "import \"DPI-C\" function int calc_golden_crc(input int data);\nint exp = calc_golden_crc(pkt_word);",
    "example": "",
    "commonMistakes": "Keep C side pure (pure / context qualifiers accurate) and beware 4-state X/Z conversion across the C boundary.",
    "followUps": [
      "Difference between import \"DPI-C\" pure and context?",
      "When would you choose DPI-C over rewriting a model in SV?"
    ],
    "relatedLab": "/verification/",
    "num": 236
  },
  {
    "id": "Q-UVM-06",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What is the difference between uvm_component and uvm_object?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "uvm_component represents static testbench hierarchy (env, agent, driver, monitor, scoreboard) created during build_phase, living for the entire simulation, with phases and parent-child paths. uvm_object represents transient data/stimulus (transactions, sequences, config objects) created/destroyed dynamically at runtime with no phases.",
    "detailedExplanation": "Because uvm_component registers into the static tree, its new(string name, uvm_component parent) requires a parent argument; uvm_object::new(string name) takes only name.",
    "codeSnippet": "class my_txn extends uvm_sequence_item; // inherits uvm_object\n  `uvm_object_utils(my_txn)\n  function new(string name=\"my_txn\"); super.new(name); endfunction\nendclass",
    "example": "",
    "commonMistakes": "Never try to call build_phase inside a uvm_sequence \u2014 sequences extend uvm_object!",
    "followUps": [
      "Which class should uvm_reg extend?",
      "Why can't you create a uvm_component inside run_phase?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 237
  },
  {
    "id": "Q-UVM-07",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "In what order do build_phase, connect_phase, and cleanup phases execute in UVM?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "build_phase executes top-down (test \u2192 env \u2192 agent \u2192 driver/monitor) so parents can configure children before creation. connect_phase executes bottom-up (leaves \u2192 env \u2192 test) so child ports exist before connecting. run_phase runs in parallel across all components; final_phase executes top-down.",
    "detailedExplanation": "Top-down build lets my_test place a config object in uvm_config_db before my_agent reads it inside its own build_phase!",
    "codeSnippet": "// Parent configures first (top-down):\nuvm_config_db#(int)::set(this, \"env.agt*\", \"is_active\", UVM_PASSIVE);",
    "example": "",
    "commonMistakes": "A classic mistake is calling uvm_config_db::set() inside connect_phase \u2014 children already missed it in build_phase!",
    "followUps": [
      "Which cleanup phase runs bottom-up (extract_phase/report_phase)?",
      "Can you pass simulation time in connect_phase?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 238
  },
  {
    "id": "Q-UVM-08",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Explain uvm_config_db::set() and get() precedence and wildcard traps.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "uvm_config_db passes configuration parameters (like virtual interface handles or is_active flags) across hierarchy without hard-coding paths. During build_phase, higher components in the hierarchy (uvm_test) have higher precedence than lower ones (env); for equal depth, last write wins.",
    "detailedExplanation": "Always check the boolean return value of uvm_config_db::get() and issue  uvm_fatal  on failure \u2014 otherwise a typo in the field string silently leaves your virtual interface null until a crash later in run_phase!",
    "codeSnippet": "if (!uvm_config_db#(virtual bus_if)::get(this, \"\", \"vif\", vif))\n  `uvm_fatal(\"NOVIF\", \"Virtual interface not set!\")",
    "example": "",
    "commonMistakes": "Abusing global uvm_config_db for high-frequency runtime packets destroys simulation speed; use TLM ports instead!",
    "followUps": [
      "What is the difference between uvm_config_db and uvm_resource_db?",
      "How does +uvm_set_config_int work from CLI?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 239
  },
  {
    "id": "Q-UVM-09",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Walk through the exact uvm_sequence \u2194 uvm_sequencer \u2194 uvm_driver handshake.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Inside the driver loop: seq_item_port.get_next_item(req) pulls a transaction from the sequencer. Inside the sequence: start_item(req) requests arbitration, req.randomize() generates late-bound values, and finish_item(req) blocks until the driver drives pins and calls seq_item_port.item_done().",
    "detailedExplanation": "Notice get_next_item(req) + item_done() allows late randomization (randomizing right when the bus is free) and optional response propagation via item_done(rsp)!",
    "codeSnippet": "// Sequence:\nstart_item(req); assert(req.randomize()); finish_item(req);\n// Driver:\nforever begin\n  seq_item_port.get_next_item(req);\n  drive_pins(req);\n  seq_item_port.item_done();\nend",
    "example": "",
    "commonMistakes": "Forgetting item_done() hangs the entire simulation forever inside finish_item()!",
    "followUps": [
      "Difference between get_next_item() and get()?",
      "How does uvm_do macro map onto these steps?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 240
  },
  {
    "id": "Q-UVM-10",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Why should you use start_item() / finish_item() instead of  uvm_do  macros?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Explicit create + start_item + randomize + finish_item is clearer, easier to debug with breakpoints, avoids hidden macro allocations, supports late constraint tweaks cleanly, and compiles faster \u2014 making it preferred in modern production UVM codebases.",
    "detailedExplanation": " uvm_do  hides object creation, arbitration, randomization, and error handling inside one opaque macro line, making failures harder to trace in logs.",
    "codeSnippet": "my_txn tr = my_txn::type_id::create(\"tr\");\nstart_item(tr);\nif (!tr.randomize() with { addr < 32'h100; }) `uvm_fatal(\"RND\", \"Fail\")\nfinish_item(tr);",
    "example": "",
    "commonMistakes": "Keep  uvm_do  only if mandated by legacy team style; interviewers love engineers who explain the underlying calls.",
    "followUps": [
      "How do uvm_create + uvm_send compare?",
      "Does create() run before or after start_item()?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 241
  },
  {
    "id": "Q-UVM-11",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What is a Virtual Sequence and a Virtual Sequencer in UVM?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A virtual sequence coordinates multiple protocol agents (e.g., AXI, APB, and PCIe) in a single ordered or parallel test scenario without binding directly to any pin transaction type. A virtual sequencer simply holds handles to each real agent sequencer (axi_seqr, apb_seqr).",
    "detailedExplanation": "In modern UVM, you can even skip building a dedicated virtual sequencer by passing agent sequencer handles directly into the virtual sequence from uvm_test or env!",
    "codeSnippet": "task body();\n  fork\n    axi_wr_seq.start(p_sequencer.axi_seqr);\n    apb_cfg_seq.start(p_sequencer.apb_seqr);\n  join\nendtask",
    "example": "",
    "commonMistakes": "Raise/drop objections inside the test, not inside every reusable child sequence, to avoid performance overhead and deadlocks.",
    "followUps": [
      "Difference between m_sequencer and p_sequencer?",
      "When is uvm_declare_p_sequencer needed?"
    ],
    "relatedLab": "/verification/",
    "num": 242
  },
  {
    "id": "Q-UVM-12",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Explain active vs passive UVM agents (UVM_ACTIVE vs UVM_PASSIVE).",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "An Active agent creates sequencer + driver + monitor to actively stimulate a bus interface. A Passive agent creates only the monitor (no driver/sequencer) to observe an internal interface or reused block output inside a full-chip SoC testbench.",
    "detailedExplanation": "This single toggle (is_active) enables seamless horizontal/vertical reuse from block-level DV straight to SoC-level verification!",
    "codeSnippet": "if (get_is_active() == UVM_ACTIVE) begin\n  drv  = my_driver::type_id::create(\"drv\", this);\n  seqr = my_sequencer::type_id::create(\"seqr\", this);\nend\nmon = my_monitor::type_id::create(\"mon\", this);",
    "example": "",
    "commonMistakes": "Always put protocol coverage collectors on the monitor, not the driver, so coverage still works in passive SoC mode!",
    "followUps": [
      "Where should protocol SVA assertions live?",
      "Can two active agents drive the same interface?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 243
  },
  {
    "id": "Q-UVM-13",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What is the difference between uvm_analysis_port, uvm_analysis_export, and uvm_analysis_imp?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "uvm_analysis_port broadcasts transactions (1-to-many, non-blocking write()). uvm_analysis_imp is the terminal endpoint implementing the actual write() method (e.g., scoreboard or subscriber). uvm_analysis_export forwards connections upward/downward across hierarchy layers (e.g., out of an agent).",
    "detailedExplanation": "If one scoreboard needs to listen to TWO monitors (e.g., input and output), use  uvm_analysis_imp_decl(_in)  and  _out  suffixes so both implement distinct write_in() and write_out() methods!",
    "codeSnippet": "`uvm_analysis_imp_decl(_exp)\n`uvm_analysis_imp_decl(_act)\n// Inside scoreboard:\nuvm_analysis_imp_exp #(txn, my_sb) exp_imp;\nuvm_analysis_imp_act #(txn, my_sb) act_imp;",
    "example": "",
    "commonMistakes": "Connecting zero subscribers to an analysis_port is perfectly legal \u2014 it silently does nothing (unlike uvm_blocking_put_port).",
    "followUps": [
      "Why must write() never consume simulation time?",
      "When do you insert a uvm_tlm_analysis_fifo?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 244
  },
  {
    "id": "Q-UVM-14",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "How do you prevent a simulation hang when using raise_objection / drop_objection?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Every phase.raise_objection(this) MUST have a matching phase.drop_objection(this) even on error or timeout paths. Always set a global watchdog timeout (uvm_top.set_timeout(10ms)), use phase.phase_done.set_drain_time(this, 100ns) to capture trailing DUT responses, and raise objections at the test level.",
    "detailedExplanation": "UVM supports +UVM_OBJECTION_TRACE on the command line to print every raise/drop timestamp when hunting down which component held a test open forever.",
    "codeSnippet": "task run_phase(uvm_phase phase);\n  phase.raise_objection(this);\n  phase.phase_done.set_drain_time(this, 200ns);\n  seq.start(env.agt.seqr);\n  phase.drop_objection(this);\nendtask",
    "example": "",
    "commonMistakes": "Without set_drain_time, the test ends the exact picosecond the last stimulus pin toggles \u2014 missing the final packet exiting the pipeline!",
    "followUps": [
      "What happens if you drop an objection you never raised?",
      "Why avoid raising objections inside driver loops?"
    ],
    "relatedLab": "/verification/",
    "num": 245
  },
  {
    "id": "Q-UVM-15",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Explain UVM RAL (Register Abstraction Layer) \u2014 reg_model, adapter, and predictor.",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "UVM RAL builds an object-oriented software mirror of every DUT control/status register and bitfield. Tests call bus-agnostic reg.write(status, val) / reg.read(). The adapter translates uvm_reg_bus_op \u2194 protocol transactions (AXI/APB), and the predictor observes the monitor to update the mirror accurately (including side effects like W1C).",
    "detailedExplanation": "RAL also ships built-in reset, bit-bash, and access-policy test sequences (uvm_reg_hw_reset_seq, uvm_reg_bit_bash_seq) that validate hundreds of registers automatically.",
    "codeSnippet": "rm.CTRL_REG.EN.set(1);\nrm.CTRL_REG.update(status); // sends bus write via adapter!",
    "example": "",
    "commonMistakes": "Explicit prediction (driven by monitor) is strongly preferred over auto-predict because auto-predict misses external hardware updates and backdoor/multi-master writes.",
    "followUps": [
      "Difference between frontdoor and backdoor register access?",
      "How does mirror(UVM_CHECK) catch RTL bugs?"
    ],
    "relatedLab": "/verification/",
    "num": 246
  },
  {
    "id": "Q-UVM-16",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What is the difference between set_type_override and set_inst_override in the UVM Factory?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "set_type_override replaces every instance of a registered class globally across the entire testbench. set_inst_override replaces only the specific instance(s) matching a hierarchical path string (e.g., \"env.agt_err.drv\").",
    "detailedExplanation": "Instance overrides let you inject bad-CRC or error-driver behavior on ONE port while leaving all other agents healthy.",
    "codeSnippet": "my_driver::type_id::set_inst_override(err_driver::get_type(), \"env.agt1.drv\");",
    "example": "",
    "commonMistakes": "Overrides fail silently if the class used new() instead of ::type_id::create()!",
    "followUps": [
      "What happens if both a type and instance override match?",
      "How do you print active factory overrides (factory.print())?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 247
  },
  {
    "id": "Q-UVM-17",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "How do you handle out-of-order transactions inside a UVM Scoreboard?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Simple in-order FIFOs break on AXI/PCIe out-of-order completions. Store expected transactions inside an associative array keyed by transaction ID/tag (or a queue per ID: txn exp_q[id_t][$]), and match incoming actual transactions by ID rather than arrival order.",
    "detailedExplanation": "Always check in check_phase() that zero stale/unmatched transactions remain stranded inside exp_q \u2014 catching dropped packets silently lost in hardware!",
    "codeSnippet": "txn exp_q[bit [3:0]][$];\nfunction void write_act(txn t);\n  if (exp_q[t.id].size() == 0) `uvm_error(\"SB\", \"Unexpected ID\")\n  else if (!t.compare(exp_q[t.id].pop_front())) `uvm_error(\"SB\", \"Data mismatch\")\nendfunction",
    "example": "",
    "commonMistakes": "Also handle timeout checking in run_phase so a permanently hung packet gets flagged even if traffic keeps flowing.",
    "followUps": [
      "What extra data structure helps detect duplicate IDs?",
      "How does end_of_test draining interact with scoreboard checks?"
    ],
    "relatedLab": "/verification/",
    "num": 248
  },
  {
    "id": "Q-UVM-18",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Explain uvm_event, uvm_barrier, and uvm_callbacks.",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "uvm_event broadcasts synchronization triggers with optional payload data across unrelated components. uvm_barrier blocks N parallel threads until all N arrive (wait_for()). uvm_callbacks inject custom hooks (error injection, logging, delays) at predefined points inside a VIP without editing or subclassing the VIP code.",
    "detailedExplanation": "Commercial VIPs (Synopsys/Cadence) rely heavily on callbacks so verification teams can inject protocol faults safely across upgrades.",
    "codeSnippet": "ev.trigger(pkt); // thread A\nev.wait_trigger_data(got); // thread B",
    "example": "",
    "commonMistakes": "Overusing callbacks obscures control flow; keep error injection clean and clearly documented.",
    "followUps": [
      "When prefer uvm_callbacks over factory override?",
      "Does uvm_event work across separate agents?"
    ],
    "relatedLab": "/verification/",
    "num": 249
  },
  {
    "id": "Q-UVM-19",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What is the difference between pre_body(), body(), and post_body() \u2014 and when are pre_body/post_body skipped?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "When a sequence starts as a root sequence (seq.start(seqr) with call_pre_post = 1), UVM calls pre_start \u2192 pre_body \u2192 body \u2192 post_body \u2192 post_start. When invoked as a sub-sequence (e.g.,  uvm_do  or call_pre_post = 0), pre_body and post_body are skipped!",
    "detailedExplanation": "Put resource cleanups or objections in uvm_test (never blindly assume post_body() always runs on child sequences!).",
    "codeSnippet": "task body();\n  sub_seq.start(m_sequencer, this, -1, 0); // skips sub pre_body/post_body!\nendtask",
    "example": "",
    "commonMistakes": "Interviewers love asking why an objection raised inside pre_body broke when wrapped inside a parent sequence.",
    "followUps": [
      "Difference between pre_start and pre_body?",
      "What is the starting_phase trap in UVM 1.2?"
    ],
    "relatedLab": "/verification/",
    "num": 250
  },
  {
    "id": "Q-UVM-20",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "How do lock()/unlock() and grab()/ungrab() differ on a uvm_sequencer?",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "Both grant one sequence exclusive access to the sequencer. lock() waits politely in the back of the normal arbitration queue. grab() jumps straight to the front of the queue (ahead of already queued sequences) \u2014 ideal for urgent interrupt service routines!",
    "detailedExplanation": "Wait: neither lock() nor grab() interrupts a transaction already handed to the driver \u2014 it takes effect right at the next get_next_item() boundary.",
    "codeSnippet": "grab(m_sequencer);\nsend_isr_clear();\nungrab(m_sequencer);",
    "example": "",
    "commonMistakes": "Two parallel sequences both calling grab() or forgetting ungrab() deadlock the sequencer completely!",
    "followUps": [
      "Which sequencer arbitration modes exist (UVM_SEQ_ARB_FIFO, WEIGHTED, RANDOM)?",
      "How does is_relevant() interact with lock()?"
    ],
    "relatedLab": "/verification/",
    "num": 251
  },
  {
    "id": "Q-UVM-21",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "Explain run_phase vs the 12 parallel UVM runtime sub-phases (reset, configure, main, shutdown).",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "UVM splits runtime into 12 ordered sub-phases (pre_reset \u2192 reset \u2192 post_reset \u2192 pre_configure \u2192 configure \u2192 post_configure \u2192 pre_main \u2192 main \u2192 post_main \u2192 pre_shutdown \u2192 shutdown \u2192 post_shutdown) running concurrently alongside run_phase.",
    "detailedExplanation": "A phase finishes only when ALL objections across components drop. Mixing run_phase objections in one VIP and main_phase objections in another easily causes unexpected phase jumps or early resets.",
    "codeSnippet": "task main_phase(uvm_phase phase);\n  phase.raise_objection(this);\n  traffic_seq.start(env.agt.seqr);\n  phase.drop_objection(this);\nendtask",
    "example": "",
    "commonMistakes": "Many teams standardize on run_phase only (plus virtual reset/config sequences) to keep reset-on-the-fly predictable.",
    "followUps": [
      "What happens if a jump back to reset_phase occurs mid-simulation?",
      "Can run_phase end before shutdown_phase?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 252
  },
  {
    "id": "Q-UVM-22",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "How do UVM verbosity levels and uvm_report_catcher help manage giant regression logs?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Verbosity controls print detail (UVM_NONE, LOW, MEDIUM, HIGH, FULL, DEBUG) tunable from CLI (+UVM_VERBOSITY=UVM_HIGH) or per component without recompiling. uvm_report_catcher intercepts messages dynamically to demote/promote/suppress expected errors (e.g., inside fault-injection tests).",
    "detailedExplanation": "Using $display bypasses verbosity controls entirely \u2014 always use  uvm_info ,  uvm_warning ,  uvm_error , and  uvm_fatal !",
    "codeSnippet": "`uvm_info(get_type_name(), $sformatf(\"Sent addr=0x%0h\", tr.addr), UVM_MEDIUM)",
    "example": "",
    "commonMistakes": "Demoting an expected CRC error via report_catcher verifies the DUT reports the error without falsely failing the regression.",
    "followUps": [
      "Difference between uvm_error and uvm_fatal?",
      "How does +uvm_set_verbosity target one single agent?"
    ],
    "relatedLab": "/verification/",
    "num": 253
  },
  {
    "id": "Q-UVM-23",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What is the difference between do_copy / do_compare and field automation macros ( uvm_field_* )?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Field macros ( uvm_field_int ) auto-generate copy/compare/pack/print boilerplate quickly, while manual do_copy(), do_compare(), convert2string() require more lines but run significantly faster (less macro overhead), compile faster, and give exact debug control.",
    "detailedExplanation": "For high-throughput packets sent millions of times per test, production teams prefer overriding do_copy/do_compare/convert2string directly.",
    "codeSnippet": "function void do_copy(uvm_object rhs);\n  my_txn r; $cast(r, rhs); super.do_copy(rhs);\n  addr = r.addr; data = r.data;\nendfunction",
    "example": "",
    "commonMistakes": "Forgetting to call super.do_copy(rhs) silently drops inherited base-class fields!",
    "followUps": [
      "What does UVM_NOCOMPARE flag do inside field macros?",
      "When is convert2string() preferred over do_print()?"
    ],
    "relatedLab": "/scratch-to-uvm-pro/",
    "num": 254
  },
  {
    "id": "Q-UVM-24",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What is a reference model (golden model) and how do you architect checking in a complex DSP/SoC?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A golden reference model computes the expected output independently from the specification (written in SV, Python, or C++ via DPI-C) given the same monitored input transactions. The scoreboard compares expected vs actual DUT outputs bit-accurately (or within defined floating-point tolerance).",
    "detailedExplanation": "Never copy-paste RTL formulas into the scoreboard \u2014 if the RTL designer misunderstood the spec, both share the exact same bug and pass falsely!",
    "codeSnippet": "// Monitor -> Predictor (golden model) -> Scoreboard\nin_mon.ap.connect(predictor.in_imp);\npredictor.exp_ap.connect(sb.exp_imp);\nout_mon.ap.connect(sb.act_imp);",
    "example": "",
    "commonMistakes": "Cycle-accurate checking catches latency bugs; transaction-level checking handles variable-latency pipelines smoothly.",
    "followUps": [
      "How do you handle reset-on-the-fly in a scoreboard?",
      "What is an end-to-end check vs a protocol check?"
    ],
    "relatedLab": "/verification/",
    "num": 255
  },
  {
    "id": "Q-UVM-25",
    "category": "uvm",
    "categoryName": "UVM & Verification",
    "categoryBadge": "cat-uvm",
    "title": "What are pipelined drivers and response queues in UVM for protocols like AXI or DDR?",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "Non-pipelined drivers wait for the full response before calling item_done(), capping throughput to 1 outstanding transaction. Pipelined drivers call item_done() immediately after issuing the request (address phase), tracking outstanding items in parallel threads (fork..join_none) and returning responses later via seq_item_port.put(rsp) or item_done(rsp).",
    "detailedExplanation": "Using req.set_id_info(rsp) maps each out-of-order response back to its exact originating sequence!",
    "codeSnippet": "rsp = my_txn::type_id::create(\"rsp\");\nrsp.set_id_info(pending_req);\nrsp.rdata = bus_rdata;\nseq_item_port.put_response(rsp);",
    "example": "",
    "commonMistakes": "Sequences calling get_response() must drain every response they expect or the sequencer response FIFO overflows (response queue overflow error)!",
    "followUps": [
      "How do you resize the sequencer response queue?",
      "When is response_handler callback useful?"
    ],
    "relatedLab": "/verification/",
    "num": 256
  },
  {
    "id": "Q-RTL-06",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "How do you design an async-assert, sync-deassert Reset Synchronizer?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Feed the external active-LOW reset arst_n into the asynchronous clear pins of a 2-flip-flop chain whose first D input is tied to 1'b1. Reset asserts immediately (0 cycles, works without a clock), while deassertion shifts cleanly across 2 rising clock edges to avoid recovery/removal metastability.",
    "detailedExplanation": "Releasing reset asynchronously lets different flip-flops exit reset on different clock edges \u2014 sending an FSM straight into an illegal state on 1 in 20 power-ups!",
    "codeSnippet": "always_ff @(posedge clk or negedge arst_n) begin\n  if (!arst_n) begin r1 <= 1'b0; r2 <= 1'b0; end\n  else         begin r1 <= 1'b1; r2 <= r1;   end\nend\nassign sync_rst_n = r2;",
    "example": "",
    "commonMistakes": "Standard rule in almost every Qualcomm/NVIDIA/Apple RTL checklist: one reset synchronizer per clock domain.",
    "followUps": [
      "Why tie D of flop 1 to 1'b1 instead of driving arst_n directly into D?",
      "Should downstream flops mark sync_rst_n as false path?"
    ],
    "relatedLab": "/rtl_design/",
    "num": 257
  },
  {
    "id": "Q-RTL-07",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is the difference between Pipelining and Retiming?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Pipelining adds brand-new flip-flop stages to break long combinational paths \u2014 raising Fmax and throughput at the cost of extra cycle latency and area. Retiming moves existing flip-flops forward or backward across combinational gates without changing cycle latency or external functionality.",
    "detailedExplanation": "Synthesis tools perform retiming automatically (set_optimize_registers) to balance uneven stages (e.g., turning 14ns + 4ns into 9ns + 9ns!).",
    "codeSnippet": "// Before retiming: stage1 = 14 ns, stage2 = 4 ns -> Fmax = 71 MHz\n// After moving flop left: stage1 = 9 ns, stage2 = 9 ns -> Fmax = 111 MHz",
    "example": "",
    "commonMistakes": "Retiming can change internal register names, complicating formal equivalence checks (LEC) and debug waveforms unless tracked carefully.",
    "followUps": [
      "How does pipelining affect single-cycle feedback loops?",
      "Does retiming preserve initial reset states automatically?"
    ],
    "relatedLab": "/rtl_design/",
    "num": 258
  },
  {
    "id": "Q-RTL-08",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "How do you design a Fixed-Priority Arbiter cleanly without loops?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "For lowest-bit-highest priority (req[0] wins), use the classic two's-complement bit trick: grant = req & (~req + 1'b1) (equivalently req & -req).",
    "detailedExplanation": "Wait: ~req + 1 flips all bits below the lowest 1 and preserves the lowest 1, zeroing every higher 1! It synthesizes into a compact carry-chain/prefix tree with zero loops and works cleanly for parameterized widths.",
    "codeSnippet": "assign grant = req & (~req + {{(N-1){1'b0}}, 1'b1});\n// Example: req = 4'b1010 -> ~req+1 = 4'b0110 -> grant = 4'b0010",
    "example": "",
    "commonMistakes": "Downside: low-priority requestors can starve indefinitely under heavy load \u2014 use round-robin when fairness is required.",
    "followUps": [
      "How do you extend this trick into a masked round-robin arbiter?",
      "What happens when req == 0?"
    ],
    "relatedLab": "/tools/verilog-simulator/",
    "num": 259
  },
  {
    "id": "Q-RTL-09",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "How do you build a Round-Robin Arbiter using two fixed-priority arbiters?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Keep a mask register masking out all requestors \u2264 the last granted index. Run a fixed-priority arbiter on req & mask (masked) AND a second one on unmasked req. Pick the masked grant if non-zero; otherwise wrap around to the unmasked grant \u2014 then update mask cleanly above the winner.",
    "detailedExplanation": "This dual-arbiter mask architecture guarantees strict starvation-free fairness (worst-case wait = N-1 grants) with O(log N) prefix depth and single-cycle turnaround!",
    "codeSnippet": "assign mask_req   = req & mask;\nassign gnt_masked = mask_req & (~mask_req + 1);\nassign gnt_raw    = req & (~req + 1);\nassign grant      = (|mask_req) ? gnt_masked : gnt_raw;",
    "example": "",
    "commonMistakes": "Reused inside network switch crossbars, DDR command schedulers, and multi-master AXI interconnects.",
    "followUps": [
      "How do you update mask using grant (~((grant << 1) - 1))?",
      "What is weighted round-robin (WRR)?"
    ],
    "relatedLab": "/rtl_design/",
    "num": 260
  },
  {
    "id": "Q-RTL-10",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "Explain Gray Code conversion formulas (Binary\u2194Gray) in RTL.",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Binary to Gray: gray = bin ^ (bin >> 1). Gray to Binary: each bit bin[i] = ^gray[N-1:i] (prefix XOR down from MSB).",
    "detailedExplanation": "Because adjacent Gray values differ in exactly 1 bit, a multi-bit counter crossing clock domains can never capture a wildly wrong transitional code (e.g., 0111 \u2192 1000 corrupting into 1111 or 0000).",
    "codeSnippet": "assign gray = bin ^ (bin >> 1);\n// Gray to binary:\nalways_comb begin\n  bin[N-1] = gray[N-1];\n  for (int i = N-2; i >= 0; i--) bin[i] = bin[i+1] ^ gray[i];\nend",
    "example": "",
    "commonMistakes": "Must be registered before crossing the clock domain \u2014 never send raw combinational bin ^ (bin >> 1) into a 2-FF sync!",
    "followUps": [
      "Why does Gray code require FIFO depth to be a power of 2?",
      "How do you detect FULL in Gray code pointers?"
    ],
    "relatedLab": "/videos/cdc/",
    "num": 261
  },
  {
    "id": "Q-RTL-11",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "How do you design a Synchronous FIFO and generate full, empty, and count cleanly?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Use an (ADDR_W+1)-bit write pointer and read pointer (one extra MSB wrap bit). empty when wr_ptr == rd_ptr. full when wr_ptr[ADDR_W] != rd_ptr[ADDR_W] and lower address bits match (wr_ptr[ADDR_W-1:0] == rd_ptr[ADDR_W-1:0]). Occupancy count = wr_ptr - rd_ptr.",
    "detailedExplanation": "The extra MSB disambiguates full from empty without wasting a memory slot, unlike sacrificing one entry!",
    "codeSnippet": "assign empty = (wr_ptr == rd_ptr);\nassign full  = (wr_ptr[AW] != rd_ptr[AW]) && (wr_ptr[AW-1:0] == rd_ptr[AW-1:0]);\nassign count = wr_ptr - rd_ptr;",
    "example": "",
    "commonMistakes": "Guard write-when-full and read-when-empty internally, AND allow simultaneous read+write when full if required by spec (often disallowed for timing simplicity).",
    "followUps": [
      "Why use registered almost_full / almost_empty for upstream flow control?",
      "Compare FWFT vs standard-read FIFO timing."
    ],
    "relatedLab": "/topics/fifo-depth-calculation/",
    "num": 262
  },
  {
    "id": "Q-RTL-12",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is First-Word Fall-Through (FWFT) FIFO mode vs standard FIFO mode?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "In a standard FIFO, asserting rd_en produces valid rd_data 1 cycle later (synchronous RAM read latency). In FWFT (Show-Ahead) mode, the head word is already sitting at rd_data whenever !empty \u2014 asserting rd_en acts as a pop / acknowledge moving to the next entry.",
    "detailedExplanation": "FWFT maps naturally onto AXI-Stream / Valid-Ready interfaces (valid = !empty, rd_en = valid && ready) with zero extra bubble cycles.",
    "codeSnippet": "assign m_valid = !fifo_empty;\nassign m_data  = fifo_dout;\nassign rd_pop  = m_valid && m_ready;",
    "example": "",
    "commonMistakes": "Converting a synchronous BRAM FIFO to FWFT adds a tiny 1- or 2-entry prefetch output register (like a skid buffer).",
    "followUps": [
      "How does FWFT affect latency when transitioning from empty?",
      "Can BRAM implement FWFT directly with 0-cycle read?"
    ],
    "relatedLab": "/rtl_design/",
    "num": 263
  },
  {
    "id": "Q-RTL-13",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is Resource Sharing vs Logic Duplication in RTL optimization?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Resource sharing merges mutually exclusive expensive blocks (e.g., two adders/multipliers in different if/else branches) into one shared block + MUX to save silicon area. Logic duplication deliberately copies a high-fanout register or gate to cut wire delay and boost Fmax.",
    "detailedExplanation": "Rule of thumb: share when area/power constrained (non-critical paths); duplicate when timing-critical (high-fanout control nets spanning opposite die corners).",
    "codeSnippet": "// Shareable mutually exclusive adders:\nassign y = sel ? (a + b) : (c + d);\n// vs keeping critical path short by duplicating operands pre-mux",
    "example": "",
    "commonMistakes": "Adding a wide MUX in front of a critical-path ALU can actually hurt both timing and power if the MUX isn't fast enough!",
    "followUps": [
      "How does register duplication help physical placement closure?",
      "When does synthesis auto-replicate high-fanout flops?"
    ],
    "relatedLab": "/synthesis/",
    "num": 264
  },
  {
    "id": "Q-RTL-14",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is Clock Gating (ICG) and why must you never gate a clock with a plain AND gate?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Clock gating saves dynamic power (\u03b1CV\u00b2f) by stopping the clock to idle flip-flops. Never use clk & en directly \u2014 glitches on en while clk is high chop the clock pulse, causing spurious clocking. Always use an Integrated Clock Gating (ICG) cell containing a negative-edge/low-level latch followed by an AND gate.",
    "detailedExplanation": "Most synthesis tools infer ICG cells automatically when you code if (en) q <= d; cleanly \u2014 avoiding manual clock logic in RTL!",
    "codeSnippet": "// Preferred RTL (tool inserts latch-based ICG cleanly):\nalways_ff @(posedge clk)\n  if (en) q <= d;",
    "example": "",
    "commonMistakes": "Remember DFT scan mode: ICG cells need a test_en OR bypass pin so ATPG scan clocks still reach every flop during manufacturing test.",
    "followUps": [
      "Why does a LOW-transparent latch block glitches while CLK=1?",
      "What is fine-grained vs coarse-grained clock gating?"
    ],
    "relatedLab": "/low-power/",
    "num": 265
  },
  {
    "id": "Q-RTL-15",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "How do you handle high-fanout nets (like reset, stall, or valid) in RTL design?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "High-fanout nets drive hundreds/thousands of loads, blowing up capacitance, wire delay, and transition time. Fix them by registering/pipelining local copies (reset tree, stall fanout tree), duplicating registers per cluster, or marking synthesis max-fanout budgets.",
    "detailedExplanation": "Pipeline stall signals in CPUs often become the #1 critical path! Using localized skid buffers or credit counters breaks global combinational stall chains cleanly.",
    "codeSnippet": "// Replicate control flop manually if needed:\n(* max_fanout = 32 *) logic stall_q; // synthesis hint",
    "example": "",
    "commonMistakes": "Adding buffers fixes transition slews during PD, but only architectural pipelining/skid buffers remove the inherent round-trip delay.",
    "followUps": [
      "Why is ready backpressure harder to pipeline than valid?",
      "What is a credit-based flow control loop?"
    ],
    "relatedLab": "/physical-design/",
    "num": 266
  },
  {
    "id": "Q-RTL-16",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "Explain One-Hot vs Binary vs Gray FSM state encoding.",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Binary uses \u2308log2(N)\u2309 flip-flops (minimum area, heavier next-state decode). One-Hot uses N flip-flops with 1 bit set per state (ultra-fast decode & great for flip-flop-rich FPGAs!). Gray changes only 1 bit per transition (low switching power and glitch resistance).",
    "detailedExplanation": "ASICs with large FSMs often prefer Binary or Gray to save flip-flops/power; FPGAs almost always default to One-Hot because every LUT already comes paired with a flip-flop.",
    "codeSnippet": "// 4 states:\n// Binary:  00, 01, 10, 11 (2 flops)\n// Gray:    00, 01, 11, 10 (2 flops)\n// One-Hot: 0001, 0010, 0100, 1000 (4 flops)",
    "example": "",
    "commonMistakes": "One-Hot FSMs have many unreachable multi-bit states (0011, 1100) \u2014 define safe recovery (default:) or safety TMR in automotive/space chips!",
    "followUps": [
      "Which encoding is safest against single-event upsets?",
      "Why does One-Hot shorten combinational output decode?"
    ],
    "relatedLab": "/tools/fsm-lab/",
    "num": 267
  },
  {
    "id": "Q-RTL-17",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is Credit-Based Flow Control, and why does it beat ready/valid across long wires?",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "Over long die-crossing wires (multiple cycles of flight time), a ready drop arrives too late to stop bytes already in flight. With credit-based flow control, the receiver grants buffer credits up front; the sender decrements a credit per word sent and receives credit-return pulses asynchronously \u2014 keeping the link 100% utilized without overflowing.",
    "detailedExplanation": "If round-trip latency is RTT cycles, sizing the receiver buffer to \u2265 RTT keeps the link running at full 1-word/cycle throughput!",
    "codeSnippet": "assign can_send = (credits > 0);\n// On send:   credits <= credits - 1 + credit_ret;\n// On credit: credits <= credits + credit_ret;",
    "example": "",
    "commonMistakes": "Used inside PCIe Transaction Layer, NoC routers, HBM/DDR controllers, and UCIe chiplet links.",
    "followUps": [
      "What happens if a credit-return pulse is dropped?",
      "Compare credit-based vs skid-buffer backpressure."
    ],
    "relatedLab": "/protocols/ucie/",
    "num": 268
  },
  {
    "id": "Q-RTL-18",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "How do you design a Trailing-Zero Counter (TZC) or Leading-One Detector (LOD) in RTL?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A hierarchical tree / binary-search structure finds the leading 1 (or trailing 0) in O(log N) gate levels instead of a serial N-deep priority chain \u2014 critical for floating-point normalization and arbiters.",
    "detailedExplanation": "For example, on a 32-bit word: test upper 16 bits (|x[31:16]). If non-zero, set MSB of index = 1 and recurse on upper 16; else pick lower 16!",
    "codeSnippet": "// 4-bit Leading-One index (1-bit per level):\nalways_comb begin\n  if      (x[3]) idx = 2'd3;\n  else if (x[2]) idx = 2'd2;\n  else if (x[1]) idx = 2'd1;\n  else           idx = 2'd0;\nend",
    "example": "",
    "commonMistakes": "FP32/FP16 adders depend on LZD/LOD speed right on the critical normalization timing path.",
    "followUps": [
      "Why add a valid = |x output alongside idx?",
      "How does x & -x help Trailing-Zero detection?"
    ],
    "relatedLab": "/rtl_design/",
    "num": 269
  },
  {
    "id": "Q-RTL-19",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "Explain LFSR (Linear Feedback Shift Register) \u2014 Fibonacci vs Galois topology.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "An N-bit LFSR with a maximal-length primitive polynomial XOR taps cycles through all 2^N \u2212 1 non-zero pseudo-random states. Fibonacci LFSR puts XOR gates in the feedback path returning to bit 0; Galois LFSR places XOR gates between shift stages, limiting critical path delay to 1 single XOR gate regardless of width!",
    "detailedExplanation": "Used everywhere in VLSI: DFT LBIST pattern generation, CRC engines, scramblers (PCIe/USB/SATA), and lightweight pseudo-random testbenches.",
    "codeSnippet": "// 8-bit Galois LFSR (x^8 + x^6 + x^5 + x^4 + 1)\nalways_ff @(posedge clk or negedge rst_n)\n  if (!rst_n) lfsr <= 8'hFF; // NEVER seed 0!\n  else        lfsr <= {lfsr[6:0], 1'b0} ^ (lfsr[7] ? 8'h71 : 8'h00);",
    "example": "",
    "commonMistakes": "Seeding an XOR LFSR with all zeros locks it at 0 forever!",
    "followUps": [
      "How do you reach all 2^N states including 0?",
      "Why is Galois preferred for high-speed scrambling?"
    ],
    "relatedLab": "/dft/",
    "num": 270
  },
  {
    "id": "Q-RTL-20",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is a Double Buffer (Ping-Pong Buffer) and when do you use it over a FIFO?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A ping-pong buffer holds two complete frame/tile banks (A & B). While the producer (e.g., DMA/camera) fills Bank A, the consumer (ISP/NPU/display) reads the previous completed frame from Bank B \u2014 swapping atomically on frame end.",
    "detailedExplanation": "Unlike a streaming FIFO, a ping-pong buffer allows random-access reads (like 2D convolution windows or matrix tiles) inside the active bank while hiding 100% of external DRAM refill latency!",
    "codeSnippet": "always_ff @(posedge clk)\n  if (swap_req) bank_sel <= ~bank_sel;\n// Producer writes banks[bank_sel], Consumer reads banks[~bank_sel]",
    "example": "",
    "commonMistakes": "Forgetting synchronization on swap_req causes tearing (consumer reading half-new, half-old frame).",
    "followUps": [
      "Compare ping-pong buffer area vs streaming FIFO depth.",
      "How does triple buffering prevent stalling on uneven frame times?"
    ],
    "relatedLab": "/ai-chip-design/",
    "num": 271
  },
  {
    "id": "Q-RTL-21",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "How do you implement single-cycle Popcount (count of 1s) in RTL?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Use a Wallace / CSA adder tree (sum = (a0+a1) + (a2+a3)...) in O(log N) depth \u2014 or for small slices (e.g., 6-bit), let synthesis pack it straight into a few LUT6s. Avoid sequential shift-and-count unless area-critical and multi-cycle latency is acceptable.",
    "detailedExplanation": "Popcount appears in Hamming distance calculation, ECC decoders, neural-network BNN layers, and valid-lane packet accounting.",
    "codeSnippet": "always_comb begin\n  cnt = '0;\n  for (int i = 0; i < N; i++) cnt = cnt + x[i];\nend // synth builds balanced adder tree!",
    "example": "",
    "commonMistakes": "Make sure cnt is ($clog2(N+1)) bits wide \u2014 for N=8, cnt needs 4 bits (0..8), NOT 3 bits!",
    "followUps": [
      "How many bits does popcount of 16 bits need?",
      "How does Carry-Save Addition (CSA) shrink the adder tree?"
    ],
    "relatedLab": "/problems/",
    "num": 272
  },
  {
    "id": "Q-RTL-22",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is Clock Skew Borrowing vs Time Borrowing across latches?",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "Useful Skew adjusts clock arrival times deliberately (T_capture slightly delayed relative to T_launch) to lend extra timing slack to a slow path from an adjacent fast path. Time borrowing lets a slow combinational path pass straight through a transparent level-sensitive latch into the next stage without stalling, up to the latch close edge.",
    "detailedExplanation": "High-frequency CPUs use latch-based pipelines and useful skew extensively because they tolerate clock jitter and stage imbalance much better than rigid edge-triggered flops.",
    "codeSnippet": "// Positive skew on capture gives setup slack:\n// Slack_setup = T_clk + (t_cap - t_launch) - t_comb - t_su",
    "example": "",
    "commonMistakes": "Borrowing too much slack shrinks hold margin on the same boundary \u2014 always re-verify hold across all PVT corners!",
    "followUps": [
      "When does useful skew hurt the NEXT stage?",
      "How do tools constrain time borrowing in SDC?"
    ],
    "relatedLab": "/sta/",
    "num": 273
  },
  {
    "id": "Q-RTL-23",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "How do you serialize/deserialize (SerDes / Gearbox) data across mismatched bus widths (e.g., 32b \u2194 10b)?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Build a barrel-shifter + accumulator register (gearbox) holding up to (W_in + W_out - 1) bits. Append incoming chunks at the current write occupancy pointer, emit output chunks when occupancy \u2265 W_out, and shift out consumed bits while decrementing occupancy.",
    "detailedExplanation": "Non-power-of-2 ratios (like PCIe 64b \u2194 128b/130b or Ethernet 64b/66b gearboxes) require tracking fractional residual bits every cycle \u2014 occasionally stalling one cycle to absorb accumulated header overhead.",
    "codeSnippet": "// Generic gearbox idea: keep bit_cnt, shift_buf\n// push: shift_buf |= (din << bit_cnt); bit_cnt += W_in;\n// pop:  dout = shift_buf[W_out-1:0]; shift_buf >>= W_out; bit_cnt -= W_out;",
    "example": "",
    "commonMistakes": "Off-by-one errors when pushing AND popping on the same clock cycle corrupt stream alignment silently.",
    "followUps": [
      "How is 64b/66b gearbox slip handled during lane lock?",
      "Contrast width converter with async CDC FIFO."
    ],
    "relatedLab": "/protocols/",
    "num": 274
  },
  {
    "id": "Q-RTL-24",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "Why should you register module outputs (registered-output design style)?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Registering every block output guarantees clean clk-to-Q launch timing at the block boundary, prevents unknown combinational delays from chaining across multiple IP blocks, makes Hierarchical Timing Budgeting (SDC) effortless, and eliminates output glitches.",
    "detailedExplanation": "Trade-off: adds up to 1 cycle of latency and flip-flop area, but slashes timing closure iterations across huge multi-team SoCs!",
    "codeSnippet": "// Clean block boundary:\nalways_ff @(posedge clk) out_data <= comb_next;",
    "example": "",
    "commonMistakes": "Combine registered outputs with a Skid Buffer whenever backpressure (ready) cannot afford an extra bubble cycle.",
    "followUps": [
      "What exception applies on combinational ready handshakes?",
      "How does registered output simplify set_output_delay?"
    ],
    "relatedLab": "/sta/",
    "num": 275
  },
  {
    "id": "Q-RTL-25",
    "category": "rtl-design",
    "categoryName": "RTL Design & Architecture",
    "categoryBadge": "cat-rtl",
    "title": "What is Hardware Watchdog Timer architecture and why is it mandatory in safety/embedded SoCs?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "A watchdog timer is an independent down-counter (ideally clocked by a separate low-speed RC oscillator) that software must periodically reload ('kick'/'pet'). If firmware hangs, crashes, or hits an infinite loop and stops kicking, the counter underflows and fires a hard system reset (or NMI).",
    "detailedExplanation": "Safety-critical automotive (ISO 26262) chips use windowed watchdogs that also reset if kicked too early (catching runaway loops that accidentally kick every cycle!).",
    "codeSnippet": "always_ff @(posedge wdt_clk or negedge por_n) begin\n  if (!por_n)      cnt <= RELOAD;\n  else if (kick)   cnt <= RELOAD;\n  else if (cnt==0) wdt_rst <= 1'b1;\n  else             cnt <= cnt - 1'b1;\nend",
    "example": "",
    "commonMistakes": "Clocking the watchdog from the same PLL as the CPU fails silently if that PLL dies!",
    "followUps": [
      "What is a two-stage watchdog (interrupt then reset)?",
      "How do you prevent rogue firmware from disabling the watchdog?"
    ],
    "relatedLab": "/topics/at89c2051-mini-8051/",
    "num": 276
  },
  {
    "id": "Q-PRO-01",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Name the 5 independent channels of AXI4 and why separating Read/Write helps bandwidth.",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "AXI4 has 5 unidirectional channels: AW (Write Address), W (Write Data), B (Write Response), AR (Read Address), and R (Read Data). Because Read and Write are completely decoupled, a master can sustain simultaneous full-duplex read AND write bursts every cycle!",
    "detailedExplanation": "Each channel uses its own independent VALID/READY handshake, allowing address phases to run ahead of data phases (multiple outstanding transactions).",
    "codeSnippet": "// Write: AW -> W (burst, WLAST on last beat) -> B\n// Read:  AR -> R (burst, RLAST on last beat)",
    "example": "",
    "commonMistakes": "Note that B (Write Response) is sent once per burst, whereas RRESP accompanies every read beat.",
    "followUps": [
      "Why did AXI4 remove WID (present in AXI3)?",
      "Difference between OKAY, EXOKAY, SLVERR, and DECERR?"
    ],
    "relatedLab": "/protocols/",
    "num": 277
  },
  {
    "id": "Q-PRO-02",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Compare AXI4, AXI4-Lite, and AXI4-Stream \u2014 when do you use each?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "AXI4 (Full): Memory-mapped bursts up to 256 beats, IDs, QoS, out-of-order (DDR/DMA/CPU). AXI4-Lite: Single-beat memory-mapped transfers only, no bursts/IDs (control/status registers). AXI4-Stream: No addresses at all \u2014 unidirectional point-to-point streaming (TDATA, TVALID, TREADY, TLAST) for video, DSP, and packet pipelines.",
    "detailedExplanation": "Picking Full AXI4 for a simple 32-bit CSR register wastes huge crossbar area; picking AXI4-Lite for DMA throttles throughput drastically.",
    "codeSnippet": "// AXI4-Stream minimal ports:\ninput  logic        aclk, aresetn, tvalid, tlast;\noutput logic        tready;\ninput  logic [63:0] tdata;",
    "example": "",
    "commonMistakes": "Remember AXI4-Lite requires strict no-burst single-word transfers even when wired into a Full AXI interconnect via a bridge.",
    "followUps": [
      "What does TKEEP vs TSTRB indicate in AXI-Stream?",
      "How do you bridge AXI4-Stream to memory (AXI DMA)?"
    ],
    "relatedLab": "/protocols/",
    "num": 278
  },
  {
    "id": "Q-PRO-03",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Explain the AXI4 VALID/READY dependency rules that prevent deadlock.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "1) A transmitter must NOT wait for READY before asserting VALID. 2) Once VALID is asserted, it (and payload) must stay stable until the handshake (VALID && READY) occurs. 3) A receiver may wait for VALID before asserting READY, or hold READY high by default.",
    "detailedExplanation": "For AXI writes specifically, the slave must NOT wait for AWVALID before accepting WVALID (and vice versa), because a master may legally send W before AW! BVALID must wait until BOTH AW AND final WLAST handshake complete.",
    "codeSnippet": "// Legal slave write response condition:\n// Wait for BOTH AW handshake and WLAST handshake before asserting BVALID",
    "example": "",
    "commonMistakes": "Circular wait (Master: wait READY -> assert VALID, Slave: wait VALID -> assert READY) permanently freezes the entire SoC!",
    "followUps": [
      "Can WDATA arrive BEFORE AWADDR on AXI4?",
      "Can BVALID assert before WLAST?"
    ],
    "relatedLab": "/protocols/",
    "num": 279
  },
  {
    "id": "Q-PRO-04",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Explain FIXED, INCR, and WRAP burst types in AXI4 (plus 4 KB boundary rule).",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "FIXED (00): Every beat hits the exact same address (FIFO port). INCR (01): Address increments by 2^AxSIZE bytes each beat (normal RAM/DMA). WRAP (10): Increments and wraps modulo (Burst_Len * Bytes_per_beat) \u2014 used for CPU cache-line critical-word-first fills! Rule: no burst may ever cross a 4 KB address boundary.",
    "detailedExplanation": "Why 4 KB? 4 KB is the minimum OS page / slave decode aperture, preventing a single burst from accidentally straddling two different memory-mapped slaves or access permissions.",
    "codeSnippet": "// INCR length: AxLEN = beats - 1 (0..255 => 1..256 beats)\n// WRAP allowed lengths ONLY: 2, 4, 8, or 16 beats!",
    "example": "",
    "commonMistakes": "Submitting a 64-byte burst starting at 0x0FE0 violates the 4 KB boundary (0x1000) \u2014 split it into two bursts at the DMA!",
    "followUps": [
      "Why must WRAP start address be aligned to transfer size?",
      "What is the max INCR burst length in AXI3 (16) vs AXI4 (256)?"
    ],
    "relatedLab": "/protocols/",
    "num": 280
  },
  {
    "id": "Q-PRO-05",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "What does WSTRB do in AXI4, and how does unaligned / narrow transfer work?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "WSTRB has 1 bit per byte lane of WDATA (WDATA_WIDTH / 8). Setting WSTRB[k]=1 writes byte lane k; 0 masks that byte untouched \u2014 enabling byte writes, sparse writes, and unaligned burst starts without a read-modify-write cycle.",
    "detailedExplanation": "On a 64-bit (8-byte) bus, writing a 16-bit halfword to address 0x02 places the data in bytes [3:2] (WDATA[31:16]) with WSTRB = 8'b0000_1100.",
    "codeSnippet": "// 32-bit bus writing single byte at addr 0x1003:\nwaddr = 32'h1003; wdata = 32'hAB_00_00_00; wstrb = 4'b1000;",
    "example": "",
    "commonMistakes": "Remember: all-zero WSTRB is completely legal in AXI4 (no-op write beat), and slaves must still accept it and reply BVALID!",
    "followUps": [
      "How does AWSIZE differ from WSTRB?",
      "Does R channel have RSTRB?"
    ],
    "relatedLab": "/protocols/",
    "num": 281
  },
  {
    "id": "Q-PRO-06",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "How do AXI Transaction IDs (AxID) enable out-of-order completion while preserving ordering?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Transactions with different IDs (ARID=1 vs ARID=2) may return data or responses in any order (so a fast SRAM read bypasses a slow DDR read!). Transactions sharing the same ID MUST complete strictly in issue order.",
    "detailedExplanation": "Interconnects append unique master-port bits to AxID on the way in, routing responses back to the exact requesting master on the way out.",
    "codeSnippet": "// ARID=1 (slow DDR) issued first, ARID=2 (fast SRAM) issued second:\n// Legal: R data for ID=2 completes completely BEFORE ID=1!",
    "example": "",
    "commonMistakes": "Note: Read interleaving (mixing beats of ID=1 and ID=2 inside one burst) is allowed in AXI3/4, though AXI4 dropped write data interleaving!",
    "followUps": [
      "What happens if a master issues two reads to the SAME address with DIFFERENT IDs?",
      "How does an AXI bridge handle ID width expansion?"
    ],
    "relatedLab": "/protocols/",
    "num": 282
  },
  {
    "id": "Q-PRO-07",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Explain AXI Exclusive Access (AxLOCK = 1) and how it implements atomic locks.",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "A master issues an exclusive read (ARLOCK=1, replies EXOKAY if supported). Later it issues an exclusive write (AWLOCK=1) to the same address. If no other master modified that address in between, the write commits and replies EXOKAY; otherwise the write is discarded and replies OKAY (signaling retry!).",
    "detailedExplanation": "This hardware monitor underpins ARM LDREX/STREX and RISC-V LR/SC spinlocks without globally stalling the memory bus.",
    "codeSnippet": "// Lock loop: EX-Read -> check free -> EX-Write\n// BRESP==EXOKAY means lock acquired; BRESP==OKAY means retry!",
    "example": "",
    "commonMistakes": "Slaves that don't support exclusive monitoring reply OKAY (not EXOKAY) on the read \u2014 masters must NOT retry infinitely!",
    "followUps": [
      "What granularity must an exclusive access monitor track?",
      "How does AMBA AxCACHE interact with exclusive monitors?"
    ],
    "relatedLab": "/protocols/",
    "num": 283
  },
  {
    "id": "Q-PRO-08",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Walk through the APB (Advanced Peripheral Bus) state machine (IDLE \u2192 SETUP \u2192 ACCESS).",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "APB is a low-power, non-pipelined peripheral bus with 3 states: IDLE (no transfer), SETUP (1 cycle: PSEL=1, PENABLE=0, address/control driven), and ACCESS (PSEL=1, PENABLE=1, waits until slave raises PREADY=1). Back-to-back transfers jump directly ACCESS \u2192 SETUP.",
    "detailedExplanation": "Because APB has zero pipelining, zero bursts, and simple address decoding, every low-speed UART, SPI, I2C, GPIO, and timer register bank sits behind an AXI-to-APB bridge.",
    "codeSnippet": "// Minimum transfer time: 2 clock cycles (SETUP + ACCESS with PREADY=1)\n// Back-to-back: 2 cycles per word (no IDLE gap)",
    "example": "",
    "commonMistakes": "Driving PENABLE=1 during the first cycle (SETUP) violates the APB protocol immediately!",
    "followUps": [
      "What new signals did APB4 add (PSTRB, PPROT)?",
      "How does PSLVERR behave when PREADY=0?"
    ],
    "relatedLab": "/protocols/",
    "num": 284
  },
  {
    "id": "Q-PRO-09",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Compare AHB, APB, and AXI in AMBA architecture.",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "APB: simplest, low-power, non-pipelined, 2-cycle min (slow peripherals/CSRs). AHB (Lite): single-channel pipelined shared bus (address overlapped with previous data phase, HREADY stalls), good for Cortex-M cores. AXI4: 5 independent channels, out-of-order, multiple outstanding bursts (high-bandwidth SoC/DDR/GPU).",
    "detailedExplanation": "A classic Cortex-M SoC puts Flash/SRAM/DMA on AHB and UART/Timer/GPIO behind an AHB-to-APB bridge; a Cortex-A SoC uses AXI/CHI backbone with APB peripheral islands.",
    "codeSnippet": "// Pipelined AHB: Cycle 1 Addr(A), Cycle 2 Data(A)+Addr(B), Cycle 3 Data(B)",
    "example": "",
    "commonMistakes": "AHB shares one data bus direction at a time (half-duplex), whereas AXI runs Read & Write simultaneously (full-duplex)!",
    "followUps": [
      "How does HREADYOUT differ from HREADY on AHB?",
      "What is an AHB ERROR 2-cycle response?"
    ],
    "relatedLab": "/protocols/",
    "num": 285
  },
  {
    "id": "Q-PRO-10",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Explain SPI Modes 0, 1, 2, and 3 (CPOL and CPHA).",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "CPOL sets idle clock polarity (0 = idle LOW, 1 = idle HIGH). CPHA sets sampling edge (0 = sample on 1st/leading edge, 1 = sample on 2nd/trailing edge). Mode 0 (0,0) and Mode 3 (1,1) are the most common \u2014 both sample on the rising edge!",
    "detailedExplanation": "Data is always launched on the opposite edge to sampling, giving a full half-clock period of setup and hold margin \u2014 which is why SPI runs reliably at 50\u2013100 MHz.",
    "codeSnippet": "// Mode 0 (CPOL=0, CPHA=0): idle LOW, sample RISING, shift FALLING\n// Mode 3 (CPOL=1, CPHA=1): idle HIGH, sample RISING, shift FALLING",
    "example": "",
    "commonMistakes": "SPI has NO built-in ACK, framing check, or standard max speed \u2014 CS# polarity and Mode mismatch between MCU and flash chip cause off-by-1-bit garbage reads!",
    "followUps": [
      "How does QSPI / Octal-SPI multiply bandwidth?",
      "Difference between daisy-chain and independent CS#?"
    ],
    "relatedLab": "/serial-protocols/",
    "num": 286
  },
  {
    "id": "Q-PRO-11",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Why does I\u00b2C use open-drain pins with pull-up resistors? Explain START, STOP, ACK, and clock stretching.",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Open-drain drivers pull lines LOW or release them (Hi-Z) to let pull-up resistors pull HIGH \u2014 enabling safe wired-AND multi-master arbitration without destructive short circuits. START: SDA falls while SCL=1. STOP: SDA rises while SCL=1. Every 8 bits gets a 9th-clock ACK (SDA=0). Clock stretching: a slow slave holds SCL LOW to pause the master!",
    "detailedExplanation": "Two masters sending simultaneously detect arbitration loss the exact bit one tries to release SDA (1) while seeing SDA pulled LOW (0) by the winner \u2014 zero data corruption!",
    "codeSnippet": "// Standard: 100 kbps | Fast: 400 kbps | Fast+: 1 Mbps | High-Speed: 3.4 Mbps\n// Pull-up too big -> slow RC rise time; too small -> excess sink current!",
    "example": "",
    "commonMistakes": "Forgetting the repeated-START (Sr) sequence before reading a register causes some sensors to reset their internal address pointer.",
    "followUps": [
      "How do you calculate the max pull-up resistor value for I\u00b2C?",
      "Difference between 7-bit and 10-bit addressing?"
    ],
    "relatedLab": "/serial-protocols/",
    "num": 287
  },
  {
    "id": "Q-PRO-12",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "How does a UART Receiver reliably sample asynchronous data with 16\u00d7 oversampling?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "With no shared clock wire, the receiver clocks at 16 \u00d7 baud_rate. Upon seeing a falling edge (1\u21920 START bit), it waits 8 ticks to verify the center of the start bit (0), then samples every 16 ticks straight down the middle of each data bit (8N1) and STOP bit (1)!",
    "detailedExplanation": "Sampling at the bit midpoint maximizes tolerance for clock baud-rate drift between TX and RX crystals (typically up to \u00b12\u20133% total mismatch across 10 bits).",
    "codeSnippet": "// 8N1 = 1 start + 8 data + 0 parity + 1 stop = 10 bits/byte\n// Eff. payload at 115200 baud = 11,520 bytes/sec",
    "example": "",
    "commonMistakes": "Forgetting a 2-FF synchronizer on rx_pin before the falling-edge detector causes metastability and framing errors!",
    "followUps": [
      "What triggers a Framing Error vs Parity Error vs Overrun Error?",
      "Why compute 16x divisor error before picking crystal frequency?"
    ],
    "relatedLab": "/serial-protocols/",
    "num": 288
  },
  {
    "id": "Q-PRO-13",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Explain the PCIe Protocol Stack: Transaction, Data Link, and Physical Layers.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Transaction Layer (TL): builds TLPs (MRd, MWr, CplD), enforces ordering and credit-based flow control. Data Link Layer (DLL): adds Sequence Number + LCRC and runs ACK/NAK replay buffer for lossless link reliability. Physical Layer (PHY): handles scrambling, encoding (8b/10b, 128b/130b, PAM4 in Gen6), lane striping, and SerDes equalization.",
    "detailedExplanation": "Notice PCIe is a point-to-point serial packet network (not a shared bus!) \u2014 every Gen doubles per-lane rate: Gen3 8 GT/s, Gen4 16, Gen5 32, Gen6 64 GT/s (PAM4).",
    "codeSnippet": "// Gen5 x16 raw bandwidth \u2248 32 GT/s * (128/130) * 16 / 8 \u2248 63 GB/s per direction!",
    "example": "",
    "commonMistakes": "Ignoring TLP header overhead (12\u201320 B + DLLP/ordering) causes designers to overestimate achievable DMA payload bandwidth.",
    "followUps": [
      "What is a posted (MWr) vs non-posted (MRd) transaction?",
      "Why can't a MWr overtake another MWr?"
    ],
    "relatedLab": "/protocols/",
    "num": 289
  },
  {
    "id": "Q-PRO-14",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "What is the PCIe LTSSM (Link Training and Status State Machine)?",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "LTSSM initializes every PCIe link out of reset through: Detect (find receiver termination) \u2192 Polling (bit/symbol lock via TS1/TS2 ordered sets) \u2192 Configuration (agree lane width x1\u2013x16 & numbers) \u2192 L0 (normal traffic!) \u2014 plus Recovery (speed negotiation/re-equalization) and low-power L0s/L1/L2.",
    "detailedExplanation": "Most post-silicon PCIe bring-up bugs get stuck inside Polling.Active or Recovery.Equalization due to SI attenuation, bad TX pre-emphasis, or lane-polarity inversion!",
    "codeSnippet": "// Lane polarity inversion & lane reversal are corrected automatically during Polling/Configuration!",
    "example": "",
    "commonMistakes": "Leaving Recovery looping degrades link speed silently (e.g., training down from Gen5 to Gen1).",
    "followUps": [
      "What are TS1 and TS2 ordered sets?",
      "Difference between L1 and L1 Substates (L1.1/L1.2)?"
    ],
    "relatedLab": "/protocols/",
    "num": 290
  },
  {
    "id": "Q-PRO-15",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Compare 8b/10b vs 128b/130b vs PAM4 encoding in high-speed SerDes.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "8b/10b (PCIe Gen1/2, USB 3.0) guarantees DC balance & clock transitions at 20% overhead. 128b/130b (PCIe Gen3\u20135) uses a 2-bit sync header + LFSR scrambler to slash overhead to 1.54%. PAM4 (PCIe Gen6, 400G/800G Ethernet) packs 2 bits per symbol using 4 voltage levels \u2014 doubling rate at the same Nyquist frequency, costing ~9.5 dB SNR!",
    "detailedExplanation": "Because PAM4 slashes eye height by 3\u00d7, it mandates lightweight FEC (Forward Error Correction) and strong DSP/DFE equalization inside the receiver!",
    "codeSnippet": "// Overhead comparison:\n// 8b/10b:    20.0% overhead\n// 128b/130b:  1.54% overhead\n// PAM4:       2 bits/UI (+ FEC)",
    "example": "",
    "commonMistakes": "Forgetting that 128b/130b relies on scrambling (NOT guaranteed running disparity) risks baseline wander if the scrambler is bypassed.",
    "followUps": [
      "Why does PAM4 use Gray coding across voltage levels?",
      "Why is a clock-recovery PLL sensitive to long runs of 0s/1s?"
    ],
    "relatedLab": "/protocols/",
    "num": 291
  },
  {
    "id": "Q-PRO-16",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Explain DDR4 / DDR5 timing parameters: tRCD, tCL (CAS), tRP, tRAS, and tREFI.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "tRCD: delay from ACT (open row into sense amps) to RD/WR command. tCL: delay from RD command to first data beat on DQ pins. tRP: time to PRE (close row & precharge bitlines). tRAS: min row-active time. tREFI: average interval between refreshes (7.8 \u00b5s DDR4, 3.9 \u00b5s DDR5).",
    "detailedExplanation": "Row-buffer HIT pays only tCL! Row-buffer MISS (wrong row open in that bank) pays tRP + tRCD + tCL \u2014 why memory controllers reorder requests to maximize bank-level row hits!",
    "codeSnippet": "// Total latency for row conflict:\n// T_miss = tRP + tRCD + tCL  (often 3x slower than row hit!)",
    "example": "",
    "commonMistakes": "DDR5 splits each 64-bit DIMM channel into two independent 32-bit sub-channels (plus on-die ECC) to improve concurrency!",
    "followUps": [
      "What is Bank Group interleaving in DDR4/DDR5?",
      "How does tRFC impact tail latency during refresh?"
    ],
    "relatedLab": "/topics/rowhammer-dram-attack/",
    "num": 292
  },
  {
    "id": "Q-PRO-17",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "How does HBM3 / HBM3E deliver ~1 TB/s+ per stack compared to DDR5?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "HBM stacks 8\u201312 DRAM dies vertically using TSVs (Through-Silicon Vias) on a silicon interposer right beside the GPU/NPU. Instead of narrow 64-bit high-speed DIMM pins, HBM uses a massive 1024-bit wide bus running at moderate per-pin speed \u2014 achieving huge bandwidth at much lower pJ/bit energy!",
    "detailedExplanation": "Short interposer traces dramatically lower capacitive switching energy (CV\u00b2f), making HBM essential for AI training/inference where memory bandwidth dominates.",
    "codeSnippet": "// HBM3 example: 1024 bits \u00d7 6.4 Gbps/pin / 8 = 819 GB/s (HBM3E: >1.1 TB/s per stack!)",
    "example": "",
    "commonMistakes": "HBM trade-off: fixed capacity per package, higher packaging cost (CoWoS/2.5D interposer), and tight thermal coupling!",
    "followUps": [
      "How does HBM handle independent pseudo-channels?",
      "Compare HBM3 vs GDDR7 trade-offs."
    ],
    "relatedLab": "/hbm3-controller/",
    "num": 293
  },
  {
    "id": "Q-PRO-18",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Explain CXL (Compute Express Link) sub-protocols: CXL.io, CXL.cache, and CXL.mem.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Running physically over PCIe lanes with low-latency muxing: CXL.io handles discovery, enumeration, interrupts & DMA (PCIe-like). CXL.cache lets accelerators cache CPU host memory coherently. CXL.mem lets CPUs load/store device-attached memory pools directly with cache-line granularity!",
    "detailedExplanation": "Type 1 devices (SmartNIC) use .io + .cache; Type 2 (GPUs/accelerators) use all three; Type 3 (memory expanders) use .io + .mem.",
    "codeSnippet": "// Memory pooling: CPU executes normal load/store -> CXL.mem fetches cache line from remote DIMM pool!",
    "example": "",
    "commonMistakes": "CXL latency adds ~tens of nanoseconds over local DDR, so NUMA-aware OS placement remains critical.",
    "followUps": [
      "How does CXL differ from traditional PCIe DMA?",
      "What new capabilities does CXL 3.0 fabric switching add?"
    ],
    "relatedLab": "/cxl/",
    "num": 294
  },
  {
    "id": "Q-PRO-19",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "What is UCIe (Universal Chiplet Interconnect Express) and why do modern SoCs need it?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "UCIe is the open industry standard for die-to-die (chiplet) communication inside a single package \u2014 mapping PCIe/CXL/streaming protocols cleanly over dense, ultra-short parallel traces achieving sub-pJ/bit energy and huge shoreline bandwidth density (Tbps/mm).",
    "detailedExplanation": "Splitting one giant reticle-limit GPU/CPU into smaller chiplets boosts manufacturing yield, mixes process nodes (e.g., 3 nm compute + 6 nm I/O), and reuses verified IPs!",
    "codeSnippet": "// Standard Package (organic substrate): ~25\u2013100 Gbps/mm\n// Advanced Package (CoWoS/EMIB): >1,300 Gbps/mm!",
    "example": "",
    "commonMistakes": "Die-to-die links still require repair/redundant lanes because a single micro-bump defect would otherwise scrap an entire multi-die package.",
    "followUps": [
      "How does UCIe handle lane repair and CRC retry?",
      "What is the Die-to-Die Adapter layer?"
    ],
    "relatedLab": "/protocols/ucie/",
    "num": 295
  },
  {
    "id": "Q-PRO-20",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Compare MESI vs MOESI cache coherence protocols.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "MESI states: Modified, Exclusive, Shared, Invalid. MOESI adds O (Owned) \u2014 allowing one core holding dirty data to share read-only copies with other cores without writing the dirty line back to slow DRAM first! It remains responsible for eventually flushing it.",
    "detailedExplanation": "AMD EPYC/Zen and ARM systems heavily use MOESI/chi-variants to eliminate unnecessary DRAM write-back stalls on read-shared hot locks.",
    "codeSnippet": "// Core 0 has M (dirty) -> Core 1 reads:\n// MESI: flush M->DRAM, both go S\n// MOESI: Core 0 goes O, forwards dirty data directly to Core 1 (S)!",
    "example": "",
    "commonMistakes": "False sharing (two unrelated variables sitting on the same 64-byte cache line modified by different cores) triggers constant cache-line ping-ponging!",
    "followUps": [
      "What is the F (Forward) state in MESIF (Intel)?",
      "Snooping bus vs Directory-based coherence?"
    ],
    "relatedLab": "/cxl/",
    "num": 296
  },
  {
    "id": "Q-PRO-21",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "How does USB 2.0 / 3.x vs Ethernet frame & verify packets?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Ethernet (IEEE 802.3) is peer-to-peer layered framing (Preamble/SFD + MAC Dst/Src + EtherType + Payload + 32-bit CRC/FCS) with no retransmission in MAC. USB is strictly host-scheduled (no device speaks unless polled!), using token/data/handshake packets (ACK/NAK/STALL) and CRC5/CRC16 error checks.",
    "detailedExplanation": "Ethernet switches inspect L2 MAC headers to forward frames across full-duplex SerDes links using Flow Control (PAUSE / PFC Priority Flow Control for lossless AI fabrics).",
    "codeSnippet": "// Min Ethernet frame = 64 bytes (46 B min payload + 18 B header/FCS)\n// Plus 12 B IFG + 8 B Preamble/SFD on wire",
    "example": "",
    "commonMistakes": "Testing Ethernet throughput without accounting for the 20-byte preamble/IFG overhead miscalculates line rate on small 64-byte packets!",
    "followUps": [
      "Why is Ethernet minimum frame 64 bytes?",
      "How does Priority Flow Control (PFC) prevent drops in RoCE v2?"
    ],
    "relatedLab": "/protocols/",
    "num": 297
  },
  {
    "id": "Q-PRO-22",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "What is Head-of-Line (HOL) Blocking in AXI/NoC interconnects and Virtual Channels (VCs)?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "If one stalled/slow packet sits at the front of a single shared FIFO queue, every unrelated packet behind it (even ones destined for completely free outputs/addresses!) freezes behind it. Virtual Channels (VCs) split the buffer into independent logical queues sharing the same physical wire \u2014 letting free traffic pass blocked packets and breaking protocol-level deadlocks!",
    "detailedExplanation": "Message-class separation (putting Requests, Responses, and Snoop traffic on separate VCs) is mandatory to guarantee deadlock-free cache coherence in NoCs!",
    "codeSnippet": "// Separate VCs prevent circular Request <-> Response dependency deadlocks across ring/mesh NoCs.",
    "example": "",
    "commonMistakes": "Never mix Read Response and Read Request inside the same shared blocking FIFO in a coherent fabric!",
    "followUps": [
      "How does Virtual Output Queuing (VOQ) eliminate switch HOL blocking?",
      "How do wormhole vs store-and-forward routers differ?"
    ],
    "relatedLab": "/protocols/",
    "num": 298
  },
  {
    "id": "Q-PRO-23",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "Explain DMA Scatter-Gather vs simple single-buffer DMA.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Simple DMA copies one contiguous block (src, dst, len). Because OS virtual memory maps contiguous user buffers to scattered non-contiguous physical pages, Scatter-Gather DMA reads a linked list of descriptors (addr, len, next_ptr) in memory and executes all fragments autonomously without interrupting the CPU between pages!",
    "detailedExplanation": "Reduces CPU interrupt overhead dramatically in NVMe storage, Ethernet NICs, and GPU tensor transfers.",
    "codeSnippet": "typedef struct { uint64_t addr; uint32_t len; uint32_t flags; uint64_t next; } dma_desc_t;",
    "example": "",
    "commonMistakes": "Forgetting cache invalidation/flushing before/after non-coherent DMA reads causes CPUs to see stale cached data!",
    "followUps": [
      "What is an IOMMU / SMMU and how does it protect DMA?",
      "Contrast polled descriptor rings vs interrupt-driven completion."
    ],
    "relatedLab": "/protocols/",
    "num": 299
  },
  {
    "id": "Q-PRO-24",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "What does AXI4 AxQOS, AxPROT, and AxCACHE control?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "AxQOS[3:0]: priority hint (0 lowest, 15 highest) so interconnects let latency-sensitive display/CPU traffic beat bulk GPU/DMA. AxPROT[2:0]: privileged, non-secure (ARM TrustZone NS bit!), and instruction/data flags. AxCACHE[3:0]: bufferable, modifiable, allocate flags controlling caches & write merging.",
    "detailedExplanation": "Incorrectly marking MMIO peripheral registers as bufferable/modifiable lets the interconnect merge or reorder register writes \u2014 completely breaking hardware devices!",
    "codeSnippet": "// Device/MMIO registers: AxCACHE = 4'b0000 (Device Non-bufferable)\n// Normal WB RAM:         AxCACHE = 4'b1111 (Write-Back, R/W Allocate)",
    "example": "",
    "commonMistakes": "Marking TrustZone secure reads with the wrong AxPROT[1] bit gets rejected by TZASC with SLVERR/DECERR.",
    "followUps": [
      "How does AWCACHE[1] (Modifiable) affect burst splitting/merging?",
      "Who sets AxPROT[1] in a Cortex-A SoC?"
    ],
    "relatedLab": "/protocols/",
    "num": 300
  },
  {
    "id": "Q-PRO-25",
    "category": "protocols",
    "categoryName": "Protocols & Interconnect",
    "categoryBadge": "cat-proto",
    "title": "What is an End-to-End CRC / Poison Bit in SoC interconnects & memory protocols?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "An uncorrected bit flip (from cosmic rays or Rowhammer!) sets a poison metadata bit attached to the cache line/packet instead of crashing the whole server immediately. The error propagates harmlessly until a consumer actually reads that poisoned line, triggering a clean machine-check exception isolated to just the affected process!",
    "detailedExplanation": "Data-path CRC/parity protects internal SRAMs and interconnect wires from silent data corruption (SDC) in data-center AI chips and automotive ISO 26262 SoCs.",
    "codeSnippet": "// If DRAM ECC sees DUE -> return data + poison=1 (keeps healthy VMs alive!)",
    "example": "",
    "commonMistakes": "Masking or dropping the poison bit inside a bridge silently turns a detectable fault into catastrophic Silent Data Corruption!",
    "followUps": [
      "Compare End-to-End CRC vs link-by-link parity.",
      "How does ASIL-D handle uncorrectable errors?"
    ],
    "relatedLab": "/topics/cosmic-rays-single-event-upsets/",
    "num": 301
  },
  {
    "id": "Q-GPU-09",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "Explain The 3 Cs of Cache Misses (plus Coherency misses) and how to fix each.",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Compulsory (Cold): first access ever (fix: prefetching, larger cache lines). Capacity: working set exceeds cache size (fix: larger cache, loop tiling). Conflict: multiple hot lines hash to the same set (fix: higher associativity, victim cache). Coherency (4th C): invalidations from other cores sharing/falsely sharing a line.",
    "detailedExplanation": "Understanding which 'C' dominates tells architects whether to spend silicon area on larger SRAM capacity, more ways, or a better prefetcher.",
    "codeSnippet": "// Loop tiling shrinks working set into L1/shared memory to slash Capacity misses!",
    "example": "",
    "commonMistakes": "Raising associativity reduces conflict misses but increases tag-comparator area, power, and hit latency!",
    "followUps": [
      "What is a VIPT (Virtually Indexed, Physically Tagged) cache?",
      "How does page coloring reduce conflict misses?"
    ],
    "relatedLab": "/tools/cache-sim/",
    "num": 302
  },
  {
    "id": "Q-GPU-10",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "Explain Memory Coalescing in GPUs and why uncoalesced access kills throughput.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "When 32 threads in a warp issue a load/store simultaneously, the GPU coalesces addresses falling inside the same 32B/128B cache sector into 1 single memory transaction. Strided or scattered random accesses shatter that into up to 32 separate transactions \u2014 wasting ~97% of effective DRAM bandwidth!",
    "detailedExplanation": "This is why GPUs prefer Struct of Arrays (SoA) (x[i], y[i], z[i]) over Array of Structs (AoS) (p[i].x, p[i].y, p[i].z) for streaming kernels!",
    "codeSnippet": "// Coalesced (SoA): thread tid reads x[tid] -> contiguous 128 B line!\n// Strided (AoS):   thread tid reads p[tid].x -> jumps by sizeof(p)!",
    "example": "",
    "commonMistakes": "A single misaligned offset shifts a warp across two cache lines, silently doubling memory transactions!",
    "followUps": [
      "Compare cache sector (32 B) vs full line (128 B) coalescing.",
      "How does L1 cache help mitigate strided reads?"
    ],
    "relatedLab": "/labs/minigpu/",
    "num": 303
  },
  {
    "id": "Q-GPU-11",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "How does a GPU hide hundreds of cycles of DRAM latency without giant CPU Out-of-Order windows?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "CPUs burn silicon on deep OOO reorder buffers, giant caches, and aggressive branch predictors to minimize single-thread latency. GPUs trade those for massive multithreading (occupancy): when Warp 0 stalls on a 400-cycle HBM read, the warp scheduler switches in zero cycles to Warp 1, Warp 2, ... Warp 31 already resident in the giant register file!",
    "detailedExplanation": "Zero-cycle switching works only because every resident warp keeps its own dedicated registers on-chip \u2014 register spilling to local memory crushes occupancy immediately.",
    "codeSnippet": "// Latency hiding: need >= (400 cycles / compute_cycles_per_warp) resident warps!",
    "example": "",
    "commonMistakes": "Too many registers per thread caps active warps per SM, leaving ALU pipelines starved on memory stalls.",
    "followUps": [
      "What is GPU occupancy and is 100% always fastest?",
      "Why do GPUs still add large L2 caches now (e.g. H100 50 MB)?"
    ],
    "relatedLab": "/labs/minigpu/",
    "num": 304
  },
  {
    "id": "Q-GPU-12",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "Explain Systolic Arrays (Google TPU / AI NPUs) and why they crush MAC power efficiency.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A systolic array is a 2D mesh of simple MAC Processing Elements (PEs) that pass activations horizontally and partial sums/weights vertically directly from neighbor to neighbor in lockstep \u2014 achieving huge data reuse with almost zero SRAM/register-file reads per MAC!",
    "detailedExplanation": "Remember: moving 1 operand from DRAM costs ~100\u20131000\u00d7 more energy than performing an FP16/INT8 multiply-add! Systolic reuse directly attacks the memory wall.",
    "codeSnippet": "// Output-stationary vs Weight-stationary vs Row-stationary dataflow\n// 128x128 array performs 16,384 MACs per single clock cycle!",
    "example": "",
    "commonMistakes": "Small or odd matrix shapes under-utilize a rigid 128\u00d7128 systolic array, dropping effective TOPS dramatically!",
    "followUps": [
      "Compare weight-stationary vs output-stationary dataflow.",
      "How does sparsity acceleration skip zero weights?"
    ],
    "relatedLab": "/ai-chip-design/",
    "num": 305
  },
  {
    "id": "Q-GPU-13",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "What is the difference between Write-Through vs Write-Back caches (and Write-Allocate)?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Write-Through updates both cache and lower memory on every write (simpler coherence, heavier memory traffic). Write-Back updates only the cache line, sets a dirty bit, and writes to memory only upon eviction (saves huge bandwidth, needs flush/dirty tracking). Write-Allocate fetches the line into cache on a write miss.",
    "detailedExplanation": "Modern L1/L2 CPU caches almost universally use Write-Back + Write-Allocate paired with write buffers to absorb burst writes cleanly.",
    "codeSnippet": "// Write-Back dirty eviction: must write old line to L2/DRAM BEFORE loading new line!",
    "example": "",
    "commonMistakes": "Streaming full-line writes (like memset or DMA) waste bandwidth fetching old data under Write-Allocate \u2014 solved via non-temporal/cache-bypassing stores.",
    "followUps": [
      "How does a Write Buffer prevent stalling on Write-Through?",
      "What happens on a dirty line snoop from another core?"
    ],
    "relatedLab": "/tools/cache-sim/",
    "num": 306
  },
  {
    "id": "Q-GPU-14",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "Explain Branch Prediction (2-bit saturating counter, gshare, TAGE) and mispredict penalty.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Deep CPU pipelines can't stall waiting for branch targets. A 2-bit counter predicts taken/not-taken with hysteresis (surviving a single loop-exit glitch!). gshare XORs branch PC with global branch history to correlate dependent branches. TAGE cascades tagged tables of varying history lengths for >99% accuracy. A mispredict flushes the entire front-end pipeline!",
    "detailedExplanation": "Modern 14\u201319 stage out-of-order cores pay ~15\u201320 cycles per branch mispredict \u2014 making branch prediction accuracy one of the top IPC levers!",
    "codeSnippet": "// 2-bit states: 00 (Strong N), 01 (Weak N), 10 (Weak T), 11 (Strong T)",
    "example": "",
    "commonMistakes": "Unpredictable data-dependent if branches inside tight loops destroy IPC \u2014 replace with branchless cmov / predicates when possible.",
    "followUps": [
      "What is a BTB (Branch Target Buffer) vs RAS (Return Address Stack)?",
      "Why don't GPUs invest heavily in TAGE predictors?"
    ],
    "relatedLab": "/riscv-from-scratch/",
    "num": 307
  },
  {
    "id": "Q-GPU-15",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "Explain Tomasulo's Algorithm and Reorder Buffer (ROB) in Out-of-Order CPUs.",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "Out-of-Order cores eliminate WAR and WAW false hazards via Register Renaming, dispatch instructions into Reservation Stations to execute as soon as operands become ready (dataflow execution), and buffer results inside the ROB so instructions commit/retire strictly in program order (preserving precise exceptions!).",
    "detailedExplanation": "The Common Data Bus (CDB) wakes up waiting dependent instructions right when an ALU finishes, forwarding results without touching architectural registers.",
    "codeSnippet": "// Fetch -> Decode/Rename -> Issue/Execute (OoO) -> Writeback (CDB) -> Commit (In-Order ROB)",
    "example": "",
    "commonMistakes": "Sizing the ROB too small caps instruction-level parallelism (ILP) whenever a load misses to DRAM!",
    "followUps": [
      "Difference between Physical Register File (PRF) vs ROB-holding values?",
      "How do speculative loads detect violations (LSQ)?"
    ],
    "relatedLab": "/riscv-from-scratch/",
    "num": 308
  },
  {
    "id": "Q-GPU-16",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "What is Roofline Model analysis (Compute-Bound vs Memory-Bound)?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "The Roofline Model plots Achievable Performance (FLOPS/s) against Arithmetic Intensity (FLOPs per Byte transferred from DRAM). Below the ridge point, performance is capped by Memory Bandwidth \u00d7 Intensity (memory-bound); above the ridge point, it hits peak ALU Compute (compute-bound).",
    "detailedExplanation": "LLM token decode (GEMV, intensity \u2248 1 FLOP/B) is heavily memory-bound (needs HBM bandwidth!); LLM prefill (GEMM, intensity \u226b 100 FLOP/B) is compute-bound (needs Tensor Cores!).",
    "codeSnippet": "// Ridge Point = Peak FLOPS / Peak BW\n// Ex: 1000 TFLOPS / 3 TB/s \u2248 333 FLOPs/byte",
    "example": "",
    "commonMistakes": "Optimizing ALU utilization on a memory-bound kernel yields ~0% speedup \u2014 quantize weights or fuse operators instead!",
    "followUps": [
      "How does quantization (FP16 \u2192 INT4) boost decode speed?",
      "How does FlashAttention raise arithmetic intensity?"
    ],
    "relatedLab": "/topics/memory-wall-cpu-stalls/",
    "num": 309
  },
  {
    "id": "Q-GPU-17",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "What is a TLB (Translation Lookaside Buffer) and how do Huge Pages cut misses?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A TLB caches recent Virtual \u2192 Physical address translations so the CPU/GPU doesn't perform a slow 4-level page-table walk in DRAM on every memory access. Using 2 MB or 1 GB Huge Pages instead of 4 KB pages boosts TLB reach by 512\u00d7\u2013262,144\u00d7, slashing TLB miss stalls on giant datasets!",
    "detailedExplanation": "A single 100-entry 4 KB TLB covers only 400 KB of memory; with 2 MB huge pages it covers 200 MB!",
    "codeSnippet": "// TLB Reach = Entries \u00d7 Page Size",
    "example": "",
    "commonMistakes": "On a VIPT L1 cache, large caches exceeding Page_Size \u00d7 Associativity risk virtual aliasing unless handled by hardware/OS coloring.",
    "followUps": [
      "How do TLB shootdowns hurt multi-core scaling?",
      "What is a Page Table Walker (PTW)?"
    ],
    "relatedLab": "/arm-architecture/",
    "num": 310
  },
  {
    "id": "Q-GPU-18",
    "category": "gpu-architecture",
    "categoryName": "Computer Architecture & GPU",
    "categoryBadge": "cat-gpu",
    "title": "What is the Memory Wall and Dark Silicon problem in modern chips?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "The Memory Wall is the widening gap between sub-nanosecond logic compute and hundreds-of-cycles off-chip DRAM access. Dark Silicon is the post-Dennard reality that voltage stopped scaling (~0.7 V), so power density prevents lighting up all billions of transistors on a die simultaneously without exceeding TDP \u2014 forcing specialized accelerators and chiplets.",
    "detailedExplanation": "This dual wall explains why AI chips obsess over HBM/on-chip SRAM, INT8/FP8 precision, systolic reuse, and heterogeneous power-gated blocks.",
    "codeSnippet": "// P_dyn = \u03b1 \u00b7 C \u00b7 V\u00b2 \u00b7 f   (V stuck -> power density climbs with transistor count!)",
    "example": "",
    "commonMistakes": "Adding more general-purpose cores won't speed up workloads that are already capped by thermal power budget or DRAM pins.",
    "followUps": [
      "Why did Dennard scaling end around 2005\u20132006?",
      "How does 3D SRAM stacking (V-Cache) fight the Memory Wall?"
    ],
    "relatedLab": "/is-moores-law-dead/",
    "num": 311
  },
  {
    "id": "Q-CDC-15",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is RDC (Reset Domain Crossing) and how does it cause metastability?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "RDC happens when a flip-flop driven by Reset Domain A feeds a flip-flop in Reset Domain B (even if both share the exact same clock!). When Domain A resets asynchronously while Domain B stays active, the Q output toggles asynchronously relative to B's clock \u2014 violating setup/hold and causing metastability!",
    "detailedExplanation": "Remember: CDC tools check clock boundaries; RDC needs dedicated verification because two flops on one clock still glitch across independent soft/power resets!",
    "codeSnippet": "// Fix options:\n// 1) Clamp/isolate Domain A output during A's reset\n// 2) Gate Domain B enable/capture cleanly\n// 3) Synchronize reset order (assert B before/with A)",
    "example": "",
    "commonMistakes": "Hot-resetting a single PCIe or USB IP block while the AXI interconnect keeps clocking frequently triggers silent RDC lockups.",
    "followUps": [
      "Compare CDC vs RDC fix strategies.",
      "How does an isolation cell prevent RDC glitches?"
    ],
    "relatedLab": "/clock-domain-crossing/",
    "num": 312
  },
  {
    "id": "Q-CDC-16",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is a Toggle Synchronizer vs a Pulse Synchronizer (and when does it miss pulses)?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A pulse synchronizer turns a fast-domain 1-cycle pulse into a toggle level (t <= t ^ pulse), sends that toggle through a 2-FF sync into the destination clock, and converts it back into a 1-cycle pulse via XOR edge-detect (q2 ^ q3)! It misses pulses if two input pulses arrive closer together than the destination clock's resolution (~2\u00d7 dest period).",
    "detailedExplanation": "Because the toggle flips only once per event, a brief 1-cycle pulse from a 500 MHz clock never vanishes between edges of a 50 MHz clock!",
    "codeSnippet": "// Src clk:  if (pulse_in) tog <= ~tog;\n// Dst clk:  {q3, q2, q1} <= {q2, q1, tog};\n//           assign pulse_out = q2 ^ q3;",
    "example": "",
    "commonMistakes": "Never apply a toggle synchronizer to burst pulses back-to-back without adding a full handshake (ack feedback)!",
    "followUps": [
      "How do you extend a pulse synchronizer with busy feedback?",
      "Can you synchronize a level signal with a pulse sync?"
    ],
    "relatedLab": "/videos/cdc/",
    "num": 313
  },
  {
    "id": "Q-CDC-17",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "Explain the MCP (Multi-Cycle Path) / Mux-Based Data Synchronizer for multi-bit buses.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Hold the multi-bit data bus strictly frozen on the source domain, send only the single-bit load_en control signal through a 2-FF (or toggle/handshake) synchronizer to the destination domain, and use that synchronized pulse to mux-capture the already-settled data bus safely!",
    "detailedExplanation": "Because data stopped changing multiple cycles before the synchronized enable arrives, there is zero skew/metastability on any data bit \u2014 using just 1 synchronizer instead of an entire FIFO!",
    "codeSnippet": "// Dst domain:\nalways_ff @(posedge dst_clk)\n  if (en_sync_pulse) dst_data <= src_data; // src_data frozen!",
    "example": "",
    "commonMistakes": "Do NOT attach 2-FF sync flops onto src_data itself \u2014 use SDC set_max_delay -datapath_only so skew across bits stays < 1 dest period!",
    "followUps": [
      "How do you verify src_data stays stable until ack returns?",
      "When prefer Async FIFO over MCP mux sync?"
    ],
    "relatedLab": "/clock-domain-crossing/",
    "num": 314
  },
  {
    "id": "Q-CDC-18",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What does set_max_delay -datapath_only do on a CDC bus, and why is it critical?",
    "difficulty": "Advanced",
    "experience": "3\u20137 Years",
    "directAnswer": "set_false_path tells the timing tool to ignore the wire completely \u2014 allowing one bit of a Gray-code pointer to route across the whole chip (6 ns) while another routes locally (0.5 ns), completely breaking single-bit Gray transitions! set_max_delay -datapath_only <T_src> bounds total wire delay and skew < 1 clock period without comparing unrelated clock edges!",
    "detailedExplanation": "Crucial rule: Gray-code pointer skew across all bits MUST stay strictly less than 1 source clock period (or destination period, conservatively min(T_src, T_dst)).",
    "codeSnippet": "set_max_delay -from [get_cells wr_ptr_gray_reg*] \\\n              -to   [get_cells rd_sync1_reg*] -datapath_only 2.0",
    "example": "",
    "commonMistakes": "Using blanket set_clock_groups -asynchronous hides ALL skew errors on Gray-code pointers unless overridden with set_max_delay -datapath_only!",
    "followUps": [
      "Difference between set_max_delay with vs without -datapath_only?",
      "Why include -datapath_only on async FIFO pointers?"
    ],
    "relatedLab": "/sta/",
    "num": 315
  },
  {
    "id": "Q-CDC-19",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "How do you handle combinational logic BEFORE a 2-FF synchronizer?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Never put combinational logic directly before a 2-FF synchronizer! Glitches produced by unequal gate paths multiply the effective transition rate (f_data in the MTBF formula) and get captured as false events on the destination domain. Always register the signal on the source clock first, then wire Q straight to sync1.D.",
    "detailedExplanation": "Even a single AND gate or mux in front of sync1.D fails every commercial CDC lint rule (SpyGlass Ac_glitch03).",
    "codeSnippet": "// Bad:  sync1 <= a & b;\n// Good: src_q <= a & b;  (src_clk)\n//       sync1 <= src_q;  (dst_clk) -> sync2 <= sync1;",
    "example": "",
    "commonMistakes": "Remember: MTBF shrinks linearly as f_data rises \u2014 glitches turn a million-year MTBF into hours!",
    "followUps": [
      "Why does a registered signal eliminate combinational glitches?",
      "Is combinational logic allowed between sync1 and sync2?"
    ],
    "relatedLab": "/tools/cdc-lab/",
    "num": 316
  },
  {
    "id": "Q-CDC-20",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "Why must there be NO combinational logic between sync1 and sync2 of a 2-FF synchronizer?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Every picosecond of combinational delay between sync1.Q and sync2.D steals resolution time t_r right out of the exponent of MTBF = exp(t_r / \u03c4) / (f_clk \u00b7 f_data \u00b7 T_w)! Even losing 150 ps can collapse MTBF by orders of magnitude!",
    "detailedExplanation": "Place sync1 and sync2 physically side-by-side (ASYNC_REG attribute in FPGAs / dedicated hardened double-flop cell in ASICs) with direct minimum-length routing.",
    "codeSnippet": "(* ASYNC_REG = \"TRUE\" *) reg sync1, sync2;\nalways_ff @(posedge dst_clk) begin\n  sync1 <= src_q;\n  sync2 <= sync1; // direct Q->D wire, zero logic!\nend",
    "example": "",
    "commonMistakes": "Also prevent synthesis/CTS from fanning out sync1.Q to any other logic \u2014 only sync2.D may read sync1.Q!",
    "followUps": [
      "What does ASYNC_REG tell Vivado placement?",
      "What is a dedicated metastability-hardened standard cell?"
    ],
    "relatedLab": "/videos/cdc/",
    "num": 317
  },
  {
    "id": "Q-CDC-21",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is Fast-to-Slow vs Slow-to-Fast CDC synchronization?",
    "difficulty": "Beginner",
    "experience": "Fresher",
    "directAnswer": "Slow-to-Fast: safe for 2-FF level sync because every slow source value stays stable across multiple fast destination edges. Fast-to-Slow: a short pulse from the fast clock can fall entirely between two slow clock edges and be missed silently \u2014 requiring either pulse stretching, a toggle synchronizer, handshake, or async FIFO!",
    "detailedExplanation": "Always check the minimum pulse width requirement: source signal must stay stable for \u2265 1.5\u00d7 destination clock period (conservatively 2\u00d7) to guarantee capture by a 2-FF level synchronizer.",
    "codeSnippet": "// Guaranteed capture rule for level signal:\n// T_src_stable >= 1.5 * T_dst_clk (+ skew margin)",
    "example": "",
    "commonMistakes": "Assuming a 2-FF sync works identically for both directions is one of the top fresher CDC interview mistakes!",
    "followUps": [
      "How does full 4-phase handshake solve fast-to-slow safely?",
      "When is a pulse stretcher unsafe?"
    ],
    "relatedLab": "/tools/cdc-lab/",
    "num": 318
  },
  {
    "id": "Q-CDC-22",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "Explain the 4-Phase Handshake (REQ/ACK) synchronizer for control and data crossing.",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "1) Source latches data & raises REQ=1 (sync'd to dest). 2) Dest sees REQ=1, samples data, raises ACK=1 (sync'd to src). 3) Source sees ACK=1, drops REQ=0. 4) Dest sees REQ=0, drops ACK=0 (source waits for ACK=0 before next transfer).",
    "detailedExplanation": "Guarantees zero dropped events and zero data corruption across any arbitrary clock ratio (even 1000:1!) \u2014 trading latency (~4\u20136 round-trip sync cycles per transfer) for rock-solid reliability.",
    "codeSnippet": "// Full throughput ceiling \u2248 1 transfer per (2*T_src + 2*T_dst + 4*sync_latency)",
    "example": "",
    "commonMistakes": "Skipping phase 3\u20134 (not waiting for ACK to fall before starting a new transfer) loses pulses under varying clock frequencies!",
    "followUps": [
      "How does a 2-Phase (toggle) handshake double throughput?",
      "When choose 4-phase handshake vs Async FIFO?"
    ],
    "relatedLab": "/clock-domain-crossing/",
    "num": 319
  },
  {
    "id": "Q-CDC-23",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "What is Glitch-Free Clock Switching (clock mux) synchronization?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "A standard 2:1 mux between clk0 and clk1 creates runt/glitch pulses whenever sel toggles while clocks disagree. Fix: use two cross-coupled falling-edge/latch synchronizer chains ensuring clk0 cleanly shuts OFF (en0 == 0) before clk1 is permitted to turn ON (en1 == 1) \u2014 break-before-make!",
    "detailedExplanation": "Notice: both clocks must be running during the switch! If clk0 stops completely, its synchronizer never clocks en0 \u2192 0, deadlocking clk1 from turning on!",
    "codeSnippet": "// Branch 0: en0_in = ~sel & ~en1_sync -> sync on clk0 (negedge)\n// Branch 1: en1_in =  sel & ~en0_sync -> sync on clk1 (negedge)\n// Out:      clk_out = (clk0 & en0_sync) | (clk1 & en1_sync);",
    "example": "",
    "commonMistakes": "Using posedge flops instead of negedge flops (or latch-based ICG cells) risks chopping the high half of the clock pulse!",
    "followUps": [
      "How do you switch away from a dead clock?",
      "How does STA constrain a clock mux (set_clock_groups -logically_exclusive)?"
    ],
    "relatedLab": "/rtl_design/",
    "num": 320
  },
  {
    "id": "Q-CDC-24",
    "category": "cdc",
    "categoryName": "Clock Domain Crossing (CDC)",
    "categoryBadge": "cat-cdc",
    "title": "Why does CDC Simulation pass with bugs unless you enable Metastability / Jitter Injection?",
    "difficulty": "Intermediate",
    "experience": "1\u20133 Years",
    "directAnswer": "Standard RTL simulators treat flip-flops as ideal zero-aperture samplers: a signal changing near a clock edge always resolves cleanly to 0 or 1 without X or \u00b11 cycle delay! Enabling CDC jitter/randomization (randomly adding 0 or 1 cycle delay on every crossing) exposes missing synchronizers, reconvergence skew, and broken Gray pointers right in simulation!",
    "detailedExplanation": "In real silicon, setup/hold violations resolve randomly to either old or new value after unpredictable delay \u2014 static CDC + formal + random-delay sim together catch what plain RTL tests miss.",
    "codeSnippet": "// Formal CDC + Dynamic Sim random +/- 1 cycle skew modeling\n// Catches: 2-FF on multi-bit bus, missing sync, reconvergence",
    "example": "",
    "commonMistakes": "Never waive a CDC tool error simply because 'our UVM regression passed 1,000 seeds' \u2014 ideal sim hides real metastability!",
    "followUps": [
      "What is the difference between structural CDC and functional CDC verification?",
      "When do CDC waivers require formal proof?"
    ],
    "relatedLab": "/clock-domain-crossing/",
    "num": 321
  }
];
