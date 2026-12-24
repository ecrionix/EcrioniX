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
    liveCount: 5,
    latestTitle: "Ep 5 (Finale): Full UVM Architecture & Phases in 64s!",
    thumb: "https://i.ytimg.com/vi/__HwrgkY2nk/hqdefault.jpg",
    summary: "Complete 5-episode series: SystemVerilog testbenches, interfaces, clocking blocks, rand/randc OOP, mailboxes, scoreboards & full UVM architecture.",
    tags: ["Complete Series", "SystemVerilog", "UVM", "Phases"]
  },
  {
    id: "cdc",
    title: "CDC Mastery",
    category: "cdc",
    categoryLabel: "CDC & Timing",
    accent: "#0284c7",
    url: "/videos/cdc/",
    liveCount: 5,
    latestTitle: "Ep 5: NEVER Put a 2-FF Sync on a Multi-Bit Bus!",
    thumb: "https://i.ytimg.com/vi/MxhDWBKVaN4/hqdefault.jpg",
    summary: "Bite-sized visual breakdown of all 10 classic Clock Domain Crossing interview topics — metastability, 2-FF, pulse sync, edge detect & multi-bit skew.",
    tags: ["CDC", "Metastability", "2-FF Sync", "Multi-Bit"]
  }
];
