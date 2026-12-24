/* EcrioniX — CDC Mastery Video Series Data (Episodes 1-5 Live + Ep 6 Next) */
window.CDC_VIDEO_SERIES = {
  channelName: "EcrioniX",
  channelUrl: "https://www.youtube.com/@ecrionix_science",
  seriesTitle: "CDC Mastery",
  episodes: [
    {
      num: 1,
      id: "ep01",
      status: "live",
      badge: "EP 01 • LIVE",
      title: "What Is CDC & Metastability? (Every RTL Interview Asks This!)",
      shortTitle: "CDC & Metastability + MTBF",
      duration: "1:21",
      youtubeId: "4xhA7v8XQao",
      youtubeUrl: "https://www.youtube.com/shorts/4xhA7v8XQao",
      thumbnail: "https://i.ytimg.com/vi/4xhA7v8XQao/hqdefault.jpg",
      topics: ["100 MHz -> 73 MHz", "Setup/Hold Window", "Metastability", "MTBF Formula", "t_r / tau"],
      summary: "Whenever a signal crosses between unrelated clocks (like 100 MHz to 73 MHz), drifting edges eventually violate setup/hold — balancing a flip-flop like a ball on a hill. Learn why you can never eliminate metastability completely, only push MTBF into millions of years.",
      takeaways: [
        "CDC happens when a signal moves from one clock domain to an unrelated clock domain.",
        "Classic interview trap: Can you eliminate metastability 100%? No — probability is never zero.",
        "Resolution time t_r sits inside the exponent of MTBF = exp(t_r / tau) / (f_clk · f_data · T_w)."
      ],
      codeLabel: "Quick Reference — Classic 2-FF Synchronizer",
      code: `module sync_2ff (
  input  logic clk_dst,
  input  logic rst_n,
  input  logic async_in,
  output logic sync_out
);
  (* ASYNC_REG = "TRUE" *) logic meta_q, sync_q;

  always_ff @(posedge clk_dst or negedge rst_n) begin
    if (!rst_n) {meta_q, sync_q} <= 2'b00;
    else begin
      meta_q <= async_in; // Stage 1 absorbs metastability
      sync_q <= meta_q;   // Stage 2 samples settled value
    end
  end
  assign sync_out = sync_q;
endmodule`
    },
    {
      num: 2,
      id: "ep02",
      status: "live",
      badge: "EP 02 • LIVE",
      title: "2-FF Synchronizer Explained: ms to Centuries MTBF!",
      shortTitle: "2-FF Sync & ASYNC_REG",
      duration: "0:46",
      youtubeId: "EjT6rwbz2lA",
      youtubeUrl: "https://www.youtube.com/shorts/EjT6rwbz2lA",
      thumbnail: "https://i.ytimg.com/vi/EjT6rwbz2lA/hqdefault.jpg",
      topics: ["2-FF Sync", "ASYNC_REG", "Zero Combo Between FFs", "3-FF Rule"],
      summary: "Two tiny back-to-back flip-flops in the destination clock domain give FF1 one full clock cycle of resolution time t_r before FF2 samples it — turning millisecond MTBF into centuries!",
      takeaways: [
        "Keep zero combinational logic between FF1 and FF2.",
        "Tag both flops with ASYNC_REG so placement keeps them side-by-side for maximum settling time.",
        "Use a 3-FF synchronizer at ultra-high frequencies or safety-critical silicon where 1 cycle is too short."
      ],
      codeLabel: "Ep 02 Companion — 2-FF Synchronizer with ASYNC_REG",
      code: `(* ASYNC_REG = "TRUE" *) logic ff1, ff2;
always_ff @(posedge clk_dst or negedge rst_n) begin
  if (!rst_n) begin
    ff1 <= 1'b0;
    ff2 <= 1'b0;
  end else begin
    ff1 <= async_sig; // May go metastable; settles for 1 period
    ff2 <= ff1;       // Clean synchronized output (no combo!)
  end
end`
    },
    {
      num: 3,
      id: "ep03",
      status: "live",
      badge: "EP 03 • LIVE",
      title: "Fast-to-Slow CDC Pulse Drop Bug & Toggle Sync Fix!",
      shortTitle: "Fast-to-Slow Toggle Pulse Sync",
      duration: "0:46",
      youtubeId: "XVo2HNks31I",
      youtubeUrl: "https://www.youtube.com/shorts/XVo2HNks31I",
      thumbnail: "https://i.ytimg.com/vi/XVo2HNks31I/hqdefault.jpg",
      topics: ["100 MHz -> 20 MHz", "Pulse Drop", "Toggle Sync", "XOR Edge"],
      summary: "A single-cycle 100 MHz pulse vanishes completely between 20 MHz clock edges! Convert the pulse into a toggle level (T-FF), pass it through a 2-FF sync, and XOR two delayed copies to recreate a clean 1-cycle slow pulse.",
      takeaways: [
        "Fast single-cycle pulses disappear silently between slow clock edges if fed directly to a 2-FF sync.",
        "Toggle Synchronizer = T-FF (source) -> 2-FF sync (dest) -> XOR edge detector (dest).",
        "Interview catch: source pulses must stay spaced >= 2 to 3 slow clock cycles apart."
      ],
      codeLabel: "Ep 03 Companion — Toggle Pulse Synchronizer",
      code: `// Source domain (clk_src):
always_ff @(posedge clk_src or negedge rst_n)
  if (!rst_n) src_tog <= 1'b0;
  else if (src_pulse) src_tog <= ~src_tog;

// Destination domain (clk_dst):
always_ff @(posedge clk_dst or negedge rst_n)
  if (!rst_n) {s1, s2, s3} <= 3'b000;
  else        {s1, s2, s3} <= {src_tog, s1, s2};

assign dst_pulse = s2 ^ s3; // Clean 1-cycle pulse!`
    },
    {
      num: 4,
      id: "ep04",
      status: "live",
      badge: "EP 04 • LIVE",
      title: "Slow-to-Fast CDC Double Sampling Bug & Edge Detector Fix!",
      shortTitle: "Slow-to-Fast Edge Detector",
      duration: "0:48",
      youtubeId: "NQFaD8uBjMM",
      youtubeUrl: "https://www.youtube.com/shorts/NQFaD8uBjMM",
      thumbnail: "https://i.ytimg.com/vi/NQFaD8uBjMM/hqdefault.jpg",
      topics: ["20 MHz -> 100 MHz", "Double Sampling", "Rising Edge", "Falling Edge"],
      summary: "When a slow 20 MHz pulse enters a fast 100 MHz domain, it stays high across multiple fast edges and gets counted repeatedly! Add a 3rd delay flop and compute q_sync & ~q_d for exactly one clean pulse.",
      takeaways: [
        "A slow pulse spans multiple fast clock edges — causing duplicate sampling bugs.",
        "Rising-edge 1-cycle pulse: q_sync & ~q_delayed.",
        "Falling-edge 1-cycle pulse: ~q_sync & q_delayed."
      ],
      codeLabel: "Ep 04 Companion — Sync + Rising/Falling Edge Detector",
      code: `always_ff @(posedge clk_fast or negedge rst_n) begin
  if (!rst_n) {ff1, q_sync, q_d} <= 3'b000;
  else        {ff1, q_sync, q_d} <= {slow_pulse, ff1, q_sync};
end

assign rising_pulse  =  q_sync & ~q_d; // 1 cycle on rising edge
assign falling_pulse = ~q_sync &  q_d; // 1 cycle on falling edge`
    },
    {
      num: 5,
      id: "ep05",
      status: "live",
      badge: "EP 05 • LIVE",
      title: "NEVER Put a 2-FF Synchronizer on a Multi-Bit Bus!",
      shortTitle: "Multi-Bit Skew & Data Incoherency",
      duration: "0:49",
      youtubeId: "MxhDWBKVaN4",
      youtubeUrl: "https://www.youtube.com/shorts/MxhDWBKVaN4",
      thumbnail: "https://i.ytimg.com/vi/MxhDWBKVaN4/hqdefault.jpg",
      topics: ["0111 -> 1000", "Data Incoherency", "Gray Code", "MUX Qualifier", "Async FIFO"],
      summary: "When a 4-bit counter transitions from 0111 to 1000, all 4 bits flip at once. Wire skew and random resolve times let the destination latch 1111 or 0000 — garbage data! Use Gray Code, MUX Qualifier, Req-Ack Handshake, or Async FIFO instead.",
      takeaways: [
        "Independent 2-FF syncs on multi-bit buses break bit coherency (0111->1000 can latch 1111 or 0000!).",
        "Use Gray Code for counters (only 1 bit flips per step).",
        "Use MUX Qualifier, Req-Ack Handshake, or Async FIFO for arbitrary multi-bit data."
      ],
      codeLabel: "Ep 05 Concept — Binary vs Gray Code Transition",
      code: `// BAD: 4 bits flip simultaneously (0111 -> 1000)
// Wire skew can latch 1111 (15) or 0000 (0)!

// GOOD for counters: Binary-to-Gray (only 1 bit flips!)
assign gray = bin ^ (bin >> 1);
// 7: 0111 -> gray 0100
// 8: 1000 -> gray 1100  (only bit 3 changes!)`
    },
    {
      num: 6,
      id: "ep06",
      status: "planned",
      badge: "EP 06 • UP NEXT",
      title: "Gray Code Synchronizer Deep Dive",
      shortTitle: "Gray Code Synchronizer",
      duration: "TBD",
      youtubeId: "",
      youtubeUrl: "",
      thumbnail: "",
      topics: ["Gray Code", "Pointer Sync", "Single-Bit Transition"],
      summary: "Teased at the end of Episode 5: how Gray code encoding makes multi-bit counter crossings completely immune to multi-bit incoherency.",
      takeaways: ["YouTube link will be added as soon as Episode 6 goes live!"],
      codeLabel: "",
      code: ""
    }
  ]
};
