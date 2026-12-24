/* EcrioniX — Scratch to UVM Pro Video Series Data (Complete 5-Episode Series!) */
window.UVM_PRO_SERIES = {
  channelName: "EcrioniX",
  channelUrl: "https://www.youtube.com/@ecrionix_science",
  seriesTitle: "Scratch to UVM Pro",
  episodes: [
    {
      num: 1,
      id: "ep01",
      status: "live",
      badge: "EP 01 • LIVE",
      title: "Your First SystemVerilog Testbench in 78 Seconds!",
      shortTitle: "DUT vs Testbench & Strict X-Checking",
      duration: "1:18",
      youtubeId: "OqEeprJAX78",
      youtubeUrl: "https://www.youtube.com/shorts/OqEeprJAX78",
      thumbnail: "https://i.ytimg.com/vi/OqEeprJAX78/hqdefault.jpg",
      topics: ["DUT vs Testbench", "logic", ".* Port Map", "!== vs !=", "$finish"],
      summary: "Kick off your verification journey with real SystemVerilog code: wrap a 4-bit adder DUT inside a testbench that drives inputs, observes outputs, and checks results with strict inequality (!==) so even unknown X states get caught immediately.",
      takeaways: [
        "Every testbench does 3 jobs around your DUT: drive inputs, observe outputs, and check the result.",
        "Use unified SystemVerilog logic signals and dot-star (.*) port connections for clean wiring.",
        "Always check with strict inequality (!==) instead of != so unknown X bugs never slip through silently."
      ],
      codeLabel: "Ep 01 Companion — 4-Bit Adder DUT + Strict-Check Testbench",
      code: `module adder4 (
  input  logic [3:0] a, b,
  output logic [4:0] sum
);
  assign sum = a + b;
endmodule

module tb_adder4;
  logic [3:0] a, b;
  logic [4:0] sum;

  adder4 dut (.*);

  initial begin
    $dumpfile("dump.vcd");
    $dumpvars(0, tb_adder4);

    a = 4'd3; b = 4'd5; #10;
    if (sum !== 5'd8)
      $display("FAIL: got %0d (expected 8 — check X/Z!)", sum);
    else
      $display("PASS: %0d + %0d = %0d", a, b, sum);

    $finish;
  end
endmodule`
    },
    {
      num: 2,
      id: "ep02",
      status: "live",
      badge: "EP 02 • LIVE",
      title: "SystemVerilog Interface & Clocking Blocks in 78s! (Zero Race Bugs)",
      shortTitle: "Interfaces & Race-Free Clocking",
      duration: "1:18",
      youtubeId: "KQ8dQ_2twOM",
      youtubeUrl: "https://youtu.be/KQ8dQ_2twOM",
      thumbnail: "https://i.ytimg.com/vi/KQ8dQ_2twOM/hqdefault.jpg",
      topics: ["interface", "modport", "clocking block", "#1step skew", "always_ff"],
      summary: "Stop passing dozens of loose wires into every testbench block! Bundle signals into an adder_if interface with modports and clocking blocks (input #1step / output #1) to eliminate testbench race conditions.",
      takeaways: [
        "Interfaces bundle hundreds of related signals into one reusable cable between DUT and TB.",
        "modport enforces clean signal directions for DUT vs driver/monitor.",
        "Clocking blocks sample right before the edge (#1step) and drive after (#1) to eliminate races."
      ],
      codeLabel: "Ep 02 Companion — adder_if Interface & Clocking Block",
      code: `interface adder_if (input logic clk);
  logic [3:0] a, b;
  logic [4:0] sum;

  clocking cb @(posedge clk);
    default input #1step output #1;
    output a, b;
    input  sum;
  endclocking

  modport dut (input clk, a, b, output sum);
  modport tb  (clocking cb);
endinterface`
    },
    {
      num: 3,
      id: "ep03",
      status: "live",
      badge: "EP 03 • LIVE",
      title: "SystemVerilog rand vs randc, Constraints & OOP in 57s!",
      shortTitle: "OOP & Constrained Randomization",
      duration: "0:57",
      youtubeId: "oNaiWyaxb4U",
      youtubeUrl: "https://www.youtube.com/shorts/oNaiWyaxb4U",
      thumbnail: "https://i.ytimg.com/vi/oNaiWyaxb4U/hqdefault.jpg",
      topics: ["rand vs randc", "constraint", "randomize()", "extends OOP"],
      summary: "Generate thousands of smart tests in 10 lines of SystemVerilog! Compare rand (repeats allowed) vs randc (cyclic — hits every value once), add constraint blocks, check randomize() return status, and inherit corner-case classes with extends.",
      takeaways: [
        "rand picks random values with repeats allowed; randc is cyclic and hits every value once before repeating.",
        "Always check txn.randomize() return status with $fatal if constraint solving fails.",
        "Use inheritance (class corner_txn extends adder_txn) to override or add corner-case constraints cleanly."
      ],
      codeLabel: "Ep 03 Companion — Constrained-Random Transaction + OOP",
      code: `class adder_txn;
  rand  logic [3:0] a;
  randc logic [3:0] b; // Cyclic: hits every value once

  constraint c_legal {
    a inside {[1:12]};
    (a + b) <= 15;
  }
endclass

class corner_txn extends adder_txn;
  constraint c_max { (a + b) == 15; }
endclass

// Always check randomize() status:
// if (!txn.randomize()) $fatal(1, "Randomize failed!");`
    },
    {
      num: 4,
      id: "ep04",
      status: "live",
      badge: "EP 04 • LIVE",
      title: "SV Mailbox, Scoreboard & fork..join vs join_any vs join_none!",
      shortTitle: "Mailboxes, Threads & Scoreboard",
      duration: "0:53",
      youtubeId: "WI98lY2MXBA",
      youtubeUrl: "https://www.youtube.com/shorts/WI98lY2MXBA",
      thumbnail: "https://i.ytimg.com/vi/WI98lY2MXBA/hqdefault.jpg",
      topics: ["mailbox", "put / get", "fork..join", "join_any", "join_none", "Scoreboard"],
      summary: "Build your first full layered testbench! Split verification into Generator, Driver, Monitor, and Scoreboard communicating safely over typed mailboxes, and run them concurrently using fork..join, join_any, and join_none.",
      takeaways: [
        "Layered TB splits cleanly into Generator, Driver (virtual interface), Monitor, and Scoreboard.",
        "Typed mailbox #(adder_txn) acts as a thread-safe FIFO using put() and blocking get().",
        "fork..join waits for all threads; join_any waits for the first; join_none spawns in the background immediately."
      ],
      codeLabel: "Ep 04 Companion — Typed Mailbox & Parallel fork..join_none",
      code: `mailbox #(adder_txn) gen2drv = new();
mailbox #(adder_txn) mon2scb = new();

// Launch Generator, Driver, Monitor & Scoreboard together:
fork
  gen.run(); // gen2drv.put(txn);
  drv.run(); // gen2drv.get(txn); -> drive virtual interface
  mon.run(); // sample DUT -> mon2scb.put(obs);
  scb.run(); // mon2scb.get(obs); -> compare actual vs expected
join_none`
    },
    {
      num: 5,
      id: "ep05",
      status: "live",
      badge: "EP 05 • FINALE",
      title: "Full UVM Architecture & Phases Explained in 64s! (Finale)",
      shortTitle: "UVM Hierarchy, Phases & Handshake",
      duration: "1:04",
      youtubeId: "__HwrgkY2nk",
      youtubeUrl: "https://www.youtube.com/shorts/__HwrgkY2nk",
      thumbnail: "https://i.ytimg.com/vi/__HwrgkY2nk/hqdefault.jpg",
      topics: ["uvm_object vs uvm_component", "TLM Analysis Port", "UVM Phases", "get_next_item / item_done"],
      summary: "The grand finale — tie everything together into industry-standard UVM architecture! Master uvm_object vs uvm_component, the test -> env -> agent -> driver/sequencer/monitor + scoreboard hierarchy, strict phase ordering, and the #1 driver handshake.",
      takeaways: [
        "uvm_object holds short-lived data (transactions, sequences); uvm_component forms the permanent TB hierarchy.",
        "UVM phases: build_phase (top-down), connect_phase (bottom-up), run_phase (parallel), report_phase (end).",
        "Core driver handshake: seq_item_port.get_next_item(req) -> drive vif -> seq_item_port.item_done()."
      ],
      codeLabel: "Ep 05 Companion — Classic UVM Driver Handshake",
      code: `class adder_driver extends uvm_driver #(adder_seq_item);
  \`uvm_component_utils(adder_driver)
  virtual adder_if vif;

  task run_phase(uvm_phase phase);
    forever begin
      seq_item_port.get_next_item(req);
      @(vif.cb);
      vif.cb.a <= req.a;
      vif.cb.b <= req.b;
      seq_item_port.item_done();
    end
  endtask
endclass`
    }
  ]
};
