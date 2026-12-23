/* EcrioniX — CDC Mastery Video Series Data
 * To add Episode 2+, set status: "live", add youtubeId, youtubeUrl & thumbnail.
 */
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
      youtubeUrl: "https://youtube.com/shorts/4xhA7v8XQao",
      thumbnail: "https://i.ytimg.com/vi/4xhA7v8XQao/hqdefault.jpg",
      topics: ["100 MHz -> 73 MHz", "Setup/Hold Window", "Metastability", "MTBF Formula", "t_r / tau"],
      summary: "Whenever a signal crosses between unrelated clocks (like 100 MHz to 73 MHz), drifting edges eventually violate setup/hold — balancing a flip-flop like a ball on a hill. Learn why you can never eliminate metastability completely, only push MTBF into millions of years.",
      takeaways: [
        "CDC happens when a signal moves from one clock domain to an unrelated clock domain.",
        "Classic interview trap: Can you eliminate metastability 100%? No — probability is never zero.",
        "Resolution time t_r sits inside the exponent of MTBF = exp(t_r / tau) / (f_clk · f_data · T_w)."
      ],
      codeLabel: "Preview — Classic 2-FF Synchronizer (Covered in Ep 02!)",
      code: `module sync_2ff (
  input  logic clk_dst,
  input  logic rst_n,
  input  logic async_in,
  output logic sync_out
);
  logic meta_q;

  always_ff @(posedge clk_dst or negedge rst_n) begin
    if (!rst_n) begin
      meta_q   <= 1'b0;
      sync_out <= 1'b0;
    end else begin
      meta_q   <= async_in; // Stage 1 absorbs metastability
      sync_out <= meta_q;   // Stage 2 samples settled value
    end
  end
endmodule`
    },
    {
      num: 2,
      id: "ep02",
      status: "planned",
      badge: "EP 02 • UP NEXT",
      title: "The 2-Flip-Flop Synchronizer: Turning Milliseconds into Centuries",
      shortTitle: "2-FF Synchronizer Deep Dive",
      duration: "TBD",
      youtubeId: "",
      youtubeUrl: "",
      thumbnail: "",
      topics: ["2-FF Sync", "Resolution Time", "MTBF Gain", "Single-Bit CDC"],
      summary: "Teased at the end of Episode 1: see how adding a second flip-flop multiplies MTBF exponentially from milliseconds to centuries — and when a 2-FF synchronizer is NOT enough.",
      takeaways: [
        "YouTube link will be added right here as soon as Episode 2 goes live!"
      ],
      codeLabel: "",
      code: ""
    }
  ]
};
