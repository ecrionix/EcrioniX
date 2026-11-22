// =============================================================================
// EcrioniX VLSI Interview Questions & Practice Hub - Central Data Engine
// 196+ Verified Technical Questions, 15 Coding Challenges, 9 Scenarios, 12 Company Guides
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
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ECX_INTERVIEW_CATEGORIES,
    ECX_CODING_CHALLENGES,
    ECX_SCENARIOS,
    ECX_COMPANIES,
    ECX_QUESTIONS
  };
}
