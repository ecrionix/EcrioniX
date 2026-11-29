# ECRIONIX UNIFIED FIVE-PILLAR NAVIGATION & UX ARCHITECTURE
**Document ID:** `ECRIONIX-NAV-SPEC-2026-11`  
**Target:** Global Navigation Redesign for https://ecrionix.org  
**Status:** Architectural Specification Complete  
**Date:** November 2026  

---

## 1. Information Architecture & The Five Pillars

To eliminate the cluttered, deeply nested dropdowns currently in production, the entire platform is organized into **Five Master Pillars**:

```
                                  [ECRIONIX LOGO]
        ┌─────────────┬─────────────┬───────────┬────────────┬─────────────┐
        │             │             │           │            │             │
     1. LEARN      2. PRACTICE   3. BUILD    4. EXPLORE   5. RESOURCES   [SEARCH / THEME]
        │             │             │           │            │
    Structured    Interactive   Real-World  Architecture  Interview Qs,
     Courses &     Labs & Code  Engineering  Deep Dives &  Cheat Sheets &
    Curriculums    Challenges    Projects    Visualizers    Syllabus
```

---

## 2. Desktop Navigation Specification

### 2.1. Header Bar Layout (Fixed/Sticky Height: 64px)
```
[Logo: EcrioniX] [FREE VLSI]  |  [Learn ▾] [Practice ▾] [Build ▾] [Explore ▾] [Resources ▾]  |  [Search 🔍] [Theme 🌓] [Account 👤]
```

### 2.2. Mega-Menu Dropdown Contents

#### 1. LEARN Mega-Menu (Grouped into 4 Logical Clusters)
- **Frontend & RTL:** Digital Electronics · Verilog HDL · SystemVerilog · RTL Design
- **Verification & Testing:** Functional Verification (UVM) · Clock Domain Crossing (CDC) · Design for Testability (DFT)
- **Backend & Silicon:** Static Timing Analysis (STA) · ASIC Design Flow · Physical Design · Semiconductor Fundamentals
- **Architecture & Systems:** Computer Architecture (RISC-V/ARM) · Embedded Systems · FPGA Design · Chiplets (UCIe) · CXL · AI Chip Architecture

#### 2. PRACTICE Mega-Menu
- **Code Judge:** Verilog Coding Challenges (245 Problems) · Daily Circuit Challenge · Gate Golf
- **Interactive Silicon Labs:** 3D Semiconductor Chip Explorer · 3D MOSFET Visualizer · UCIe 3D Chiplet Lab
- **Circuit & Protocol Simulators:** FIFO Visualizer Online · AXI4 Handshake Lab · MiniGPU 2D Graphics Simulator · 8051 Simulator · ARM Cortex-M3 Emulator
- **Calculators & Utilities:** STA Slack Calculator · Resistor & Timing Calculators

#### 3. BUILD Mega-Menu
- **CPUs & Cores:** 5-Stage Pipelined RISC-V RV32I Processor · 8-bit Microprocessor From Scratch
- **Accelerators & AI:** Neural Network Accelerator on FPGA · Custom RoCC Co-Processor
- **Protocols & Bridges:** AXI4-Lite to APB Bridge · Dual-Clock Asynchronous FIFO
- **FPGA Projects:** Seven-Segment Driver · UART Transceiver · VGA/HDMI Controller

#### 4. EXPLORE Mega-Menu
- **Semiconductor Technology:** Transistor Scaling (Planar to FinFET & GAA) · How TSMC Makes a Chip · Inside an iPhone Processor
- **Processor Architecture:** How RISC-V Works · RISC-V vs ARM Architecture · Shakti Processor
- **Future Silicon:** High Bandwidth Memory (HBM3) · Optical Photonics · Quantum Computing Explained · AI Boom & Semiconductor Economics

#### 5. RESOURCES Mega-Menu
- **Interview Question Banks:** VLSI Interview Questions · Physical Design Questions · STA Questions · Verilog Interview Guide
- **Engineering Cheat Sheets:** Synopsys Design Constraints (SDC) Syntax · Synthesizable Verilog 2001 Summary · IEEE 1364 Quick Reference
- **Academic Curriculums:** B.Tech / M.Tech VLSI Syllabus Mapping · University Lab Manuals
- **Platform Documentation:** Editorial Guidelines · Open-Source Silicon Tools · Institutional Portal (`/institution/`)

---

## 3. Resolving the 1024px–1280px Breakpoint Collision

- **Problem:** Currently, 5 text links + "Explore All (1,100+)" button + theme switch cause horizontal line wrapping and overflow on laptops.
- **Solution:**
  - Replace the verbose "Explore All (1,100+)" button with an integrated Search Icon button `[ 🔍 Search / Ctrl+K ]`.
  - Set compact padding (`padding: 0 10px`) on top-level pillar triggers.
  - Automatically switch to the responsive mobile/tablet drawer at `<= 1100px` rather than waiting for 768px.

---

## 4. Mobile Drawer Specification (`assets/global-nav.js`)

- **Trigger:** Accessible 48px hamburger touch target (`#ecxHamburger`).
- **Drawer Structure:**
  - Top header with logo, theme switch, and explicit Close (✕) button.
  - Live filter input: `[ Search 1,157 topics, labs, problems... ]` with instant debounce filtering.
  - 5 High-Level Accordions matching the Five Pillars.
  - Tapping an accordion smoothly expands its sub-links.
  - Bottom sticky padding: **84px minimum bottom margin** to prevent bottom mobile AdSense anchor banners from obscuring navigation buttons.

---

## 5. Re-Architected Homepage Experience

The homepage (`index.html`) must orient a first-time visitor in **under 5 seconds**:

```
[ Hero Section ]
Title: Master Semiconductor Engineering From Silicon to Software.
Subtitle: 1,157 Free Lessons, 245 Verilog Coding Problems, and 332 Interactive 3D Labs.
CTAs: [ 🚀 Start Learning (Zero to Hero) ]  [ ⚡ Practice Verilog Judge ]

[ "Choose Your Starting Point" Onboarding Funnel ]
├── 🟢 Complete Beginner: Digital Electronics & Boolean Logic
├── 🔵 ECE / VLSI College Student: Verilog HDL & Interview Preparation
├── 🟣 RTL & Verification Engineer: CDC, UVM, and AXI Protocol Labs
└── 🔴 Physical Design & Silicon Specialist: STA Timing Closure & 3D Chiplet Explorer

[ The Five Pillars Grid ]
[ 📘 LEARN ]        [ 💻 PRACTICE ]     [ 🔨 BUILD ]       [ 🔬 EXPLORE ]      [ 📑 RESOURCES ]
17 Structured       245 Problems &      8 Production       3D Silicon &         Interview Guides
Curriculums         3D Simulators       Tapeout Projects   Chiplet Packaging    & SDC Cheat Sheets

[ Interactive Feature Spotlight: 3D Silicon Explorer & FIFO Visualizer ]
[ Daily Challenge of the Day Widget with Live Scoreboard ]
[ Footer: Deep Internal Linking across all 17 Disciplines ]
```
