/* EcrioniX Video Series Hub Catalog
 * To add a brand-new video series (e.g. VMC, RTL, STA, Interview Prep):
 *   1. Create /videos/<slug>/index.html + episodes.js (copy from /videos/cdc/)
 *   2. Add one entry to window.ECRIONIX_VIDEO_SERIES below!
 */
window.ECRIONIX_VIDEO_SERIES = [
  {
    id: "uvm-pro",
    title: "Scratch to UVM Pro",
    category: "verification",
    categoryLabel: "Verification",
    accent: "#6d28d9",
    url: "/scratch-to-uvm-pro/",
    liveCount: 2,
    latestTitle: "Ep 2: SystemVerilog Interface & Clocking Blocks in 78s!",
    thumb: "https://i.ytimg.com/vi/KQ8dQ_2twOM/hqdefault.jpg",
    summary: "Master SystemVerilog testbenches, interfaces, clocking blocks, OOP & UVM one 78-second episode at a time — with runnable companion code.",
    tags: ["SystemVerilog", "UVM", "Testbench", "Clocking Blocks"]
  },
  {
    id: "cdc",
    title: "CDC Mastery",
    category: "cdc",
    categoryLabel: "CDC & Timing",
    accent: "#0284c7",
    url: "/videos/cdc/",
    liveCount: 1,
    latestTitle: "Ep 1: What Is CDC & Metastability?",
    thumb: "https://i.ytimg.com/vi/4xhA7v8XQao/hqdefault.jpg",
    summary: "Bite-sized visual breakdown of all 10 classic Clock Domain Crossing interview topics — starting with metastability & MTBF math.",
    tags: ["CDC", "Metastability", "MTBF", "2-FF Sync"]
  }
];
