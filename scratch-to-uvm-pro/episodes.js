/* EcrioniX — Scratch to UVM Pro Video Series Data
 * To add a new episode when the YouTube link is ready:
 *   1. Set status: "live"
 *   2. Add youtubeId: "<ID>" (from youtube.com/shorts/<ID> or youtu.be/<ID>)
 *   3. Add youtubeUrl: "https://youtube.com/shorts/<ID>"
 *   4. Add/update duration, summary, takeaways, and codeSnippet.
 */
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
      youtubeUrl: "https://youtube.com/shorts/OqEeprJAX78",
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

  adder4 dut (.*); // Clean dot-star port connection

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
      status: "planned",
      badge: "EP 03 • UP NEXT",
      title: "SystemVerilog Classes, OOP & Constrained Randomization",
      shortTitle: "OOP & Constrained-Random Stimulus",
      duration: "TBD",
      youtubeId: "",
      youtubeUrl: "",
      thumbnail: "",
      topics: ["SV Classes", "OOP", "rand / randc", "Constraints"],
      summary: "One directed test case is easy — real chips need thousands of randomized corner cases. Next in the series, we move into SystemVerilog classes, OOP fundamentals, and constrained-random verification.",
      takeaways: [
        "Teased at the end of Episode 2 — YouTube link will be added as soon as it goes live!"
      ],
      codeLabel: "",
      code: ""
    }
  ]
};
