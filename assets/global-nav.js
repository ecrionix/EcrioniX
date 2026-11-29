/**
 * EcrioniX Global Responsive Navigation System
 * Handles Five-Pillar Desktop Mega-Menu, Mobile Slide-Over Drawer, Accordions,
 * Keyboard Shortcuts (Ctrl+K), and Active Path Detection.
 */

(function () {
  'use strict';

  // Navigation Template containing the Five Pillars & 13 Technical Domains
  const NAV_HTML = `
  <div class="ecx-nav-container">
    <a href="/" class="ecx-brand" aria-label="EcrioniX Home">
      Ecrioni<span>X</span>
      <span class="ecx-brand-tag">Free VLSI</span>
    </a>

    <!-- Desktop Navigation Menu -->
    <ul class="ecx-menu" role="menubar">
      <!-- 1. LEARN Pillar -->
      <li class="ecx-item">
        <button class="ecx-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
          <span>Learn</span>
          <span class="ecx-dropdown-arrow"></span>
        </button>
        <div class="ecx-dropdown ecx-mega-4col" role="menu">
          <div class="ecx-col">
            <div class="ecx-col-header">Frontend &amp; RTL</div>
            <a href="/digital-electronics/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">⎍</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">VLSI Fundamentals</span>
                <span class="ecx-card-desc">Gates, Boolean logic &amp; FSMs</span>
              </div>
            </a>
            <a href="/verilog/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">⚡</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Verilog HDL</span>
                <span class="ecx-card-desc">Synthesizable digital modeling</span>
              </div>
            </a>
            <a href="/systemverilog/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">⚙️</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">SystemVerilog</span>
                <span class="ecx-card-desc">OOP, Interfaces &amp; Assertions</span>
              </div>
            </a>
            <a href="/rtl-design/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🛠️</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">RTL Design Lab</span>
                <span class="ecx-card-desc">Pipelines, Arbiters &amp; Handshakes</span>
              </div>
            </a>
          </div>

          <div class="ecx-col">
            <div class="ecx-col-header">Verification &amp; CDC</div>
            <a href="/verification/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">✔</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Verification &amp; UVM</span>
                <span class="ecx-card-desc">Testbenches, Drivers &amp; Scoreboards</span>
              </div>
            </a>
            <a href="/clock-domain-crossing/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🔄</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Design Verification &amp; CDC</span>
                <span class="ecx-card-desc">Synchronizers, MTBF &amp; Async FIFO</span>
              </div>
            </a>
            <a href="/dft/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🔍</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">DFT &amp; Testing</span>
                <span class="ecx-card-desc">Scan chains, ATPG, MBIST &amp; JTAG</span>
              </div>
            </a>
          </div>

          <div class="ecx-col">
            <div class="ecx-col-header">Backend &amp; Silicon</div>
            <a href="/sta/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">⏱️</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Static Timing Analysis</span>
                <span class="ecx-card-desc">Setup/Hold, SDC &amp; Timing closure</span>
              </div>
            </a>
            <a href="/physical-design/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">▦</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Physical Design</span>
                <span class="ecx-card-desc">Floorplan, Placement, CTS &amp; Routing</span>
              </div>
            </a>
            <a href="/vlsi-design-flow/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🏭</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">ASIC Flow</span>
                <span class="ecx-card-desc">RTL-to-GDSII tapeout guide</span>
              </div>
            </a>
            <a href="/semiconductors/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">⚛</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Semiconductors</span>
                <span class="ecx-card-desc">MOSFET, FinFET &amp; GAA Physics</span>
              </div>
            </a>
          </div>

          <div class="ecx-col">
            <div class="ecx-col-header">Architecture &amp; Systems</div>
            <a href="/riscv-from-scratch/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">💻</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">RISC-V RV32I Core</span>
                <span class="ecx-card-desc">Pipelined CPU architecture</span>
              </div>
            </a>
            <a href="/arm-architecture/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">📱</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">ARM Architecture</span>
                <span class="ecx-card-desc">Cortex-M registers &amp; assembly</span>
              </div>
            </a>
            <a href="/ai-chip-design/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🧠</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">AI Chip Architecture</span>
                <span class="ecx-card-desc">Systolic arrays &amp; TPU design</span>
              </div>
            </a>
            <a href="/courses/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🎓</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">All Courses Overview</span>
                <span class="ecx-card-desc">17 Free structured roadmaps</span>
              </div>
            </a>
          </div>
        </div>
      </li>

      <!-- 2. PRACTICE Pillar -->
      <li class="ecx-item">
        <button class="ecx-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
          <span>Practice</span>
          <span class="ecx-dropdown-arrow"></span>
        </button>
        <div class="ecx-dropdown ecx-mega-3col" role="menu">
          <div class="ecx-col">
            <div class="ecx-col-header">Code Judge</div>
            <a href="/problems/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">⚡</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Verilog Practice Judge</span>
                <span class="ecx-card-desc">247+ interactive HDL problems</span>
              </div>
            </a>
            <a href="/weekly-challenge/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🏆</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Weekly Challenge</span>
                <span class="ecx-card-desc">Circuit problem of the week</span>
              </div>
            </a>
          </div>

          <div class="ecx-col">
            <div class="ecx-col-header">Simulators &amp; Tools</div>
            <a href="/tools/verilog-simulator/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">⚡</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Verilog Simulator</span>
                <span class="ecx-card-desc">Online IDE &amp; VCD waveforms</span>
              </div>
            </a>
            <a href="/tools/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🔧</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">All Engineering Tools</span>
                <span class="ecx-card-desc">30+ calculators, K-Map &amp; timing</span>
              </div>
            </a>
            <a href="/lab/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">💻</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">RISC-V Assembly Lab</span>
                <span class="ecx-card-desc">Instruction simulator &amp; memory</span>
              </div>
            </a>
          </div>

          <div class="ecx-col">
            <div class="ecx-col-header">Interactive Silicon Labs</div>
            <a href="/labs/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🔬</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Interactive Labs</span>
                <span class="ecx-card-desc">3D MOSFET &amp; Silicon Explorer</span>
              </div>
            </a>
            <a href="/protocols/ucie/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🧩</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">UCIe 3D Chiplet Lab</span>
                <span class="ecx-card-desc">Die-to-die interconnect visualizer</span>
              </div>
            </a>
          </div>
        </div>
      </li>

      <!-- 3. BUILD Pillar -->
      <li class="ecx-item">
        <button class="ecx-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
          <span>Build</span>
          <span class="ecx-dropdown-arrow"></span>
        </button>
        <div class="ecx-dropdown ecx-mega-2col" role="menu">
          <div class="ecx-col">
            <div class="ecx-col-header">CPUs &amp; Accelerators</div>
            <a href="/digital-electronics/8-bit-cpu/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🖩</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">8-Bit CPU From Scratch</span>
                <span class="ecx-card-desc">ALU, Sequencer &amp; Microcode</span>
              </div>
            </a>
            <a href="/riscv-accelerator/day-01/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🧠</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Neural Network Accelerator</span>
                <span class="ecx-card-desc">Matrix Multiply engine on FPGA</span>
              </div>
            </a>
            <a href="/fpga-from-scratch/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🎛️</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">FPGA From Scratch</span>
                <span class="ecx-card-desc">Hardware prototyping series</span>
              </div>
            </a>
          </div>

          <div class="ecx-col">
            <div class="ecx-col-header">Real-World Projects</div>
            <a href="/projects/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🛠️</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">All Engineering Projects</span>
                <span class="ecx-card-desc">Synthesizable tapeout IPs</span>
              </div>
            </a>
            <a href="/open-source/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🌐</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Open Source Silicon Hub</span>
                <span class="ecx-card-desc">25+ EDA tools: Yosys &amp; OpenLane</span>
              </div>
            </a>
          </div>
        </div>
      </li>

      <!-- 4. EXPLORE Pillar -->
      <li class="ecx-item">
        <button class="ecx-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
          <span>Explore</span>
          <span class="ecx-dropdown-arrow"></span>
        </button>
        <div class="ecx-dropdown ecx-mega-2col" role="menu">
          <div class="ecx-col">
            <div class="ecx-col-header">Protocols &amp; Chiplets</div>
            <a href="/protocols/ucie/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🧩</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Protocols &amp; Interfaces</span>
                <span class="ecx-card-desc">AXI, APB, PCIe, UCIe &amp; CXL</span>
              </div>
            </a>
            <a href="/chiplets-ucie/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">📦</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Chiplets &amp; Advanced Packaging</span>
                <span class="ecx-card-desc">2.5D/3D integration &amp; HBM</span>
              </div>
            </a>
            <a href="/risc-v-vs-arm/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">⚔️</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">RISC-V vs ARM In-Depth</span>
                <span class="ecx-card-desc">ISA differences &amp; benchmarks</span>
              </div>
            </a>
          </div>

          <div class="ecx-col">
            <div class="ecx-col-header">Central Directory</div>
            <a href="/explore/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🔍</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Resource Explorer</span>
                <span class="ecx-card-desc">Browse all 1,157 topics with fast search</span>
              </div>
            </a>
          </div>
        </div>
      </li>

      <!-- 5. RESOURCES Pillar -->
      <li class="ecx-item">
        <button class="ecx-dropdown-trigger" aria-haspopup="true" aria-expanded="false">
          <span>Resources</span>
          <span class="ecx-dropdown-arrow"></span>
        </button>
        <div class="ecx-dropdown ecx-mega-2col" role="menu">
          <div class="ecx-col">
            <div class="ecx-col-header">Interviews &amp; Prep</div>
            <a href="/interview/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">💼</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Interview Preparation</span>
                <span class="ecx-card-desc">Top silicon company Q&amp;A banks</span>
              </div>
            </a>
            <a href="/sta/mcq/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">❓</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">STA Quiz &amp; MCQs</span>
                <span class="ecx-card-desc">Tricky timing path questions</span>
              </div>
            </a>
          </div>

          <div class="ecx-col">
            <div class="ecx-col-header">Roadmaps &amp; Community</div>
            <a href="/learning-paths/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">🗺️</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Learning Paths</span>
                <span class="ecx-card-desc">Zero-to-Hero engineering roadmaps</span>
              </div>
            </a>
            <a href="/store/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">📖</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Free Engineering Library</span>
                <span class="ecx-card-desc">Cheat sheets, manuals &amp; SDC guides</span>
              </div>
            </a>
            <a href="/community/" class="ecx-card-link" role="menuitem">
              <span class="ecx-card-icon">💬</span>
              <div class="ecx-card-content">
                <span class="ecx-card-title">Q&amp;A Community</span>
                <span class="ecx-card-desc">Ask doubts &amp; discuss with engineers</span>
              </div>
            </a>
          </div>
        </div>
      </li>
    </ul>

    <!-- Actions -->
    <div class="ecx-actions">
      <a href="/explore/" class="ecx-btn-search" title="Search all 1,157 topics (Ctrl+K)">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <span>Search</span>
        <kbd class="ecx-kbd">Ctrl+K</kbd>
      </a>

      <div id="themeToggleSlot"></div>

      <button class="ecx-hamburger" id="ecxHamburger" aria-label="Toggle navigation menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
  `;

  // Mobile Slide-Over Drawer Template
  const DRAWER_HTML = `
  <div class="ecx-mobile-backdrop" id="ecxMobileBackdrop"></div>
  <aside class="ecx-mobile-drawer" id="ecxMobileDrawer" aria-label="Mobile Navigation Drawer">
    <div class="ecx-drawer-header">
      <a href="/" class="ecx-brand">
        Ecrioni<span>X</span>
        <span class="ecx-brand-tag">Free VLSI</span>
      </a>
      <button class="ecx-drawer-close" id="ecxDrawerClose" aria-label="Close menu">&times;</button>
    </div>

    <div class="ecx-drawer-body">
      <!-- Search Input -->
      <div class="ecx-drawer-search">
        <span class="ecx-drawer-search-icon">🔍</span>
        <input type="text" id="ecxDrawerSearchInput" placeholder="Search 1,157 topics, labs, problems..." aria-label="Search resources">
      </div>

      <!-- 1. LEARN Accordion -->
      <div class="ecx-accordion-group">
        <button class="ecx-accordion-header" aria-expanded="false">
          <span>📘 1. Learn (Courses)</span>
          <span class="ecx-accordion-icon">▼</span>
        </button>
        <div class="ecx-accordion-body">
          <a href="/digital-electronics/" class="ecx-drawer-link">⎍ VLSI Fundamentals</a>
          <a href="/verilog/" class="ecx-drawer-link">⚡ Verilog HDL</a>
          <a href="/systemverilog/" class="ecx-drawer-link">⚙️ SystemVerilog</a>
          <a href="/rtl-design/" class="ecx-drawer-link">🛠️ RTL Design Lab</a>
          <a href="/verification/" class="ecx-drawer-link">✔ Verification &amp; UVM</a>
          <a href="/clock-domain-crossing/" class="ecx-drawer-link">🔄 DV &amp; CDC</a>
          <a href="/sta/" class="ecx-drawer-link">⏱️ Static Timing Analysis (STA)</a>
          <a href="/physical-design/" class="ecx-drawer-link">▦ Physical Design</a>
          <a href="/dft/" class="ecx-drawer-link">🔍 DFT &amp; Testing</a>
          <a href="/semiconductors/" class="ecx-drawer-link">⚛ Semiconductor Physics</a>
          <a href="/riscv-from-scratch/" class="ecx-drawer-link">💻 RISC-V RV32I Processor</a>
          <a href="/arm-architecture/" class="ecx-drawer-link">📱 ARM Architecture</a>
          <a href="/courses/" class="ecx-drawer-link" style="font-weight:600;color:var(--ecx-primary);">🎓 All 17 Courses →</a>
        </div>
      </div>

      <!-- 2. PRACTICE Accordion -->
      <div class="ecx-accordion-group">
        <button class="ecx-accordion-header" aria-expanded="false">
          <span>💻 2. Practice (Code &amp; Labs)</span>
          <span class="ecx-accordion-icon">▼</span>
        </button>
        <div class="ecx-accordion-body">
          <a href="/tools/verilog-simulator/" class="ecx-drawer-link">⚡ Online Verilog Simulator</a>
          <a href="/problems/" class="ecx-drawer-link">💻 Verilog Practice Judge (247 Problems)</a>
          <a href="/weekly-challenge/" class="ecx-drawer-link">🏆 Weekly Circuit Challenge</a>
          <a href="/tools/" class="ecx-drawer-link">🔧 Simulators &amp; Tools (30+)</a>
          <a href="/labs/" class="ecx-drawer-link">🔬 Interactive Labs (3D Silicon)</a>
          <a href="/lab/" class="ecx-drawer-link">📟 RISC-V Assembly Simulator</a>
        </div>
      </div>

      <!-- 3. BUILD Accordion -->
      <div class="ecx-accordion-group">
        <button class="ecx-accordion-header" aria-expanded="false">
          <span>🔨 3. Build (Projects)</span>
          <span class="ecx-accordion-icon">▼</span>
        </button>
        <div class="ecx-drawer-body-inner ecx-accordion-body">
          <a href="/digital-electronics/8-bit-cpu/" class="ecx-drawer-link">🖩 8-Bit CPU From Scratch</a>
          <a href="/riscv-accelerator/day-01/" class="ecx-drawer-link">🧠 Neural Network Accelerator</a>
          <a href="/fpga-from-scratch/" class="ecx-drawer-link">🎛️ FPGA From Scratch</a>
          <a href="/projects/" class="ecx-drawer-link">🛠️ All Engineering Projects</a>
          <a href="/open-source/" class="ecx-drawer-link">🌐 Open Source Silicon Hub</a>
        </div>
      </div>

      <!-- 4. EXPLORE Accordion -->
      <div class="ecx-accordion-group">
        <button class="ecx-accordion-header" aria-expanded="false">
          <span>🔬 4. Explore (Deep Dives)</span>
          <span class="ecx-accordion-icon">▼</span>
        </button>
        <div class="ecx-accordion-body">
          <a href="/explore/" class="ecx-drawer-link" style="font-weight:600;color:var(--ecx-primary);">🔍 Resource Explorer (1,157 Topics)</a>
          <a href="/protocols/ucie/" class="ecx-drawer-link">🧩 Protocols &amp; Interfaces</a>
          <a href="/chiplets-ucie/" class="ecx-drawer-link">📦 Chiplets &amp; Packaging</a>
          <a href="/risc-v-vs-arm/" class="ecx-drawer-link">⚔️ RISC-V vs ARM In-Depth</a>
        </div>
      </div>

      <!-- 5. RESOURCES Accordion -->
      <div class="ecx-accordion-group">
        <button class="ecx-accordion-header" aria-expanded="false">
          <span>📑 5. Resources (Interviews)</span>
          <span class="ecx-accordion-icon">▼</span>
        </button>
        <div class="ecx-accordion-body">
          <a href="/interview/" class="ecx-drawer-link">💼 Interview Preparation</a>
          <a href="/sta/mcq/" class="ecx-drawer-link">❓ STA Quiz &amp; MCQs</a>
          <a href="/learning-paths/" class="ecx-drawer-link">🗺️ Learning Roadmaps</a>
          <a href="/store/" class="ecx-drawer-link">📖 Free Engineering Library</a>
          <a href="/community/" class="ecx-drawer-link">💬 Q&amp;A Community</a>
        </div>
      </div>
    </div>
  </aside>
  `;

  function initGlobalNav() {
    let header = document.querySelector('header.ecx-nav-header');
    const slot = document.getElementById('ecx-nav-slot');

    if (!header && slot) {
      header = document.createElement('header');
      header.className = 'ecx-nav-header';
      header.innerHTML = NAV_HTML;
      slot.replaceWith(header);
    } else if (header && header.children.length === 0) {
      header.innerHTML = NAV_HTML;
    }

    // Append mobile drawer if not present
    if (!document.getElementById('ecxMobileDrawer')) {
      const drawerContainer = document.createElement('div');
      drawerContainer.innerHTML = DRAWER_HTML;
      document.body.appendChild(drawerContainer);
    }

    const hamburger = document.getElementById('ecxHamburger');
    const drawer = document.getElementById('ecxMobileDrawer');
    const backdrop = document.getElementById('ecxMobileBackdrop');
    const closeBtn = document.getElementById('ecxDrawerClose');
    const drawerSearch = document.getElementById('ecxDrawerSearchInput');

    function openDrawer() {
      if (drawer && backdrop) {
        drawer.classList.add('is-open');
        backdrop.classList.add('is-open');
        if (hamburger) {
          hamburger.classList.add('is-active');
          hamburger.setAttribute('aria-expanded', 'true');
        }
        document.body.style.overflow = 'hidden';
        document.body.classList.add('ecx-drawer-open');
      }
    }

    function closeDrawer() {
      if (drawer && backdrop) {
        drawer.classList.remove('is-open');
        backdrop.classList.remove('is-open');
        if (hamburger) {
          hamburger.classList.remove('is-active');
          hamburger.setAttribute('aria-expanded', 'false');
        }
        document.body.style.overflow = '';
        document.body.classList.remove('ecx-drawer-open');
      }
    }

    if (hamburger) {
      hamburger.addEventListener('click', function () {
        if (drawer && drawer.classList.contains('is-open')) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    // Escape key closes drawer
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
      // Ctrl+K / Cmd+K search shortcut
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        window.location.href = '/explore/';
      }
    });

    // Drawer Search Input
    if (drawerSearch) {
      drawerSearch.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          const q = drawerSearch.value.trim();
          window.location.href = q ? '/explore/?q=' + encodeURIComponent(q) : '/explore/';
        }
      });
    }

    // Accordions in mobile drawer
    const accordions = document.querySelectorAll('.ecx-accordion-group');
    accordions.forEach(function (group) {
      const btn = group.querySelector('.ecx-accordion-header');
      if (btn) {
        btn.addEventListener('click', function () {
          const isOpen = group.classList.contains('is-open');
          accordions.forEach(function (g) {
            if (g !== group) {
              g.classList.remove('is-open');
              const b = g.querySelector('.ecx-accordion-header');
              if (b) b.setAttribute('aria-expanded', 'false');
            }
          });
          if (isOpen) {
            group.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
          } else {
            group.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      }
    });

    // Close drawer when any link is clicked
    const drawerLinks = document.querySelectorAll('.ecx-drawer-link');
    drawerLinks.forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    // Highlight active link
    const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const allLinks = document.querySelectorAll('.ecx-link, .ecx-card-link, .ecx-drawer-link');
    allLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (href) {
        const cleanHref = href.replace(/\/+$/, '') || '/';
        if (cleanHref === currentPath && cleanHref !== '/') {
          link.classList.add('is-active');
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalNav);
  } else {
    initGlobalNav();
  }
})();
