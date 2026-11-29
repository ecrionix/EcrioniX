# ECRIONIX STANDARDIZED PAGE TEMPLATE SPECIFICATIONS
**Document ID:** `ECRIONIX-TEMPLATES-SPEC-2026-11`  
**Target:** Design System & DOM Layout for https://ecrionix.org  
**Status:** Component Architecture Specification  
**Date:** November 2026  

---

## 1. Global Layout & Design System Principles

To ensure visual and architectural consistency across all 1,157 pages:
1. **Semantic HTML5:** `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`.
2. **CSS Custom Properties (Variables):** Strict adherence to `var(--bg)`, `var(--nav-bg)`, `var(--card-bg)`, `var(--text)`, `var(--accent)`, `var(--border)` for automatic Light and Dark mode transitions.
3. **Ad Safe Containers:** AdSense and EthicalAds units must never be injected inside interactive simulation workspaces, code editors, or navigation bars. They must reside only in designated `.ad-safe-container` wrappers before or after major editorial sections.
4. **Navigation Anchoring:** All sticky headers maintain `z-index: 99999` and solid background color to eliminate transparent bleed-through.

---

## 2. The Six Standardized Page Templates

### Template A: Discipline Landing Page (e.g. `/sta/`, `/verilog/`, `/digital-electronics/`)
- **Header:** Sticky Global Nav (`assets/global-nav.js`).
- **Breadcrumb Trail:** `Home > Learn > Discipline Name`.
- **Hero Section:**
  - Discipline Title + Badge (`FREE VLSI`).
  - 2-Sentence Overview of what the discipline covers.
  - Quick Info Badges: Total Modules, Lesson Count, Estimated Completion Time.
  - Action Controls: `[ 🚀 Start Learning From Lesson 1.1 ]` and `[ ⚡ Jump to Interactive Labs ]`.
- **Prerequisites Card:** Recommended prior knowledge with clickable links.
- **Structured Syllabus Grid:**
  - Collapsible/Expandable Module Accordions.
  - Numbered lesson items with estimated reading duration.
- **Interactive Practice Integration:** Carousel of related 3D labs, simulators, and coding problems.
- **Career & Interview Section:** Direct links to interview questions for this discipline.

---

### Template B: Course Landing Page (e.g. Modern Course Syllabus)
- **Header:** Global Nav.
- **Breadcrumbs:** `Home > Learn > [Discipline] > [Course Title]`.
- **Course Metadata Banner:**
  - Level: Beginner / Intermediate / Advanced.
  - Progress Tracker (Local storage powered learner progress bar).
- **Curriculum Outline:** Sequential list of chapters with checkmarks for completed lessons.
- **Instructor / Technical Reviewer Notes:** Verification standards and citation notes.

---

### Template C: Lesson Page (e.g. `/sta/module-1/lesson-1.1/`)
- **Header:** Global Nav.
- **Breadcrumbs:** `Home > Learn > [Discipline] > Module N > Lesson N.M`.
- **Layout:** 2-Column Responsive Layout:
  - **Left / Main Column (75%):**
    - Lesson Title & Subheading.
    - Table of Contents (`#toc`).
    - Core Theory & Physical Hardware Derivations.
    - Code Snippets (Syntax-highlighted Verilog block with Copy button).
    - SVG / Waveform diagrams.
    - Common RTL Pitfalls / Synthesis Warnings alert box (`> [!WARNING]`).
    - Embedded Practice Widget (Direct link to solve related Verilog problem).
    - Sequential Footer Navigation: `[ ← Previous Lesson ]` and `[ Next Lesson → ]`.
  - **Right Sidebar (25% on Desktop, Collapses Below on Mobile):**
    - Course Syllabus Tracker (Current module highlighted).
    - Related Interactive Lab Launcher card.
    - EthicalAds responsive safe slot (`data-ea-type="image"`).

---

### Template D: Interactive Lab Page (e.g. `/labs/fifo-visualizer/`, `/labs/3d-chip-explorer/`)
- **Header:** Compact Global Nav.
- **Breadcrumbs:** `Home > Practice > Labs > [Lab Name]`.
- **Lab Controls Header:**
  - Lab Title & One-line Purpose.
  - Control Panel: Start/Pause, Step Clock, Reset, Speed Slider, Preset Selector.
- **Interactive Canvas / Workspace:**
  - Full-width HTML5 Canvas or WebGL (Three.js) viewport.
  - Responsive coordinate mapping for mobile touch gestures.
  - **STRICT RULE:** Zero advertising allowed within the canvas bounding box.
- **Live Output Displays:** Waveform viewers, pointer registers, state machine transition indicators.
- **Theory & Instructions Tab:** Collapsible documentation explaining the underlying hardware mechanism.

---

### Template E: Engineering Article / Deep Dive (e.g. `/how-riscv-works/`, `/chiplets-ucie/`)
- **Header:** Global Nav.
- **Breadcrumbs:** `Home > Explore > [Category] > [Article Title]`.
- **Article Header:** Title, Publishing Date, Technical Reviewer, Estimated Reading Time.
- **Body Layout:**
  - Single-column high-legibility typography (max-width: 840px).
  - High-resolution SVG / ASCII architectural block diagrams.
  - Comparison tables (e.g., RISC-V vs ARM, FinFET vs GAA).
  - In-content ethical ad slot (`.ad-safe-container`) midway through article.
- **Footer:** "Related Engineering Deep Dives" and "Recommended Learning Paths".

---

### Template F: Guided Project Page (e.g. `/riscv-from-scratch/`, `/fpga-from-scratch/`)
- **Header:** Global Nav.
- **Breadcrumbs:** `Home > Build > [Category] > [Project Title]`.
- **Project Specifications Box:**
  - Target FPGA / Technology Node (e.g., Xilinx Artix-7, SKY130).
  - Languages Used: Verilog-2001, SystemVerilog.
  - Tools Required: Icarus Verilog, GTKWave, Yosys, OpenLane.
- **Step-by-Step Implementation Guide:**
  - Phase 1: Micro-architecture & Block Diagram.
  - Phase 2: Verilog Datapath Coding.
  - Phase 3: Control Unit State Machine.
  - Phase 4: Self-Checking Testbench.
  - Phase 5: Synthesis & FPGA Bitstream Generation.
- **Downloadable Artifacts:** GitHub repository / Zip archive link for clean reference files.
