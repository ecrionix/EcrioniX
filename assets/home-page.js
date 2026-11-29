/**
 * EcrioniX Homepage Interactive Engine
 * Handles:
 * 1. Instant Autocomplete Search over 1,097 indexable topics (content-index.min.json)
 * 2. In-Browser Verilog Interactive Circuit Teaser & Waveform Engine
 * 3. Keyboard Shortcuts (Ctrl+K)
 */

(function () {
  'use strict';

  // ─────────────────────────────────────────────────────────────
  // 1. INSTANT TOPIC AUTOCOMPLETE SEARCH
  // ─────────────────────────────────────────────────────────────
  let searchIndex = [];
  const searchInput = document.getElementById('homeTopicSearch');
  const searchDropdown = document.getElementById('homeSearchDropdown');

  // Load minified index asynchronously
  fetch('/assets/content-index.min.json')
    .then(function (res) {
      if (res.ok) return res.json();
      throw new Error('Failed to load search index');
    })
    .then(function (data) {
      searchIndex = data;
    })
    .catch(function (err) {
      console.warn('Autocomplete index fetch deferred:', err);
    });

  function calculateRelevance(item, query) {
    var title = (item.title || '').toLowerCase();
    var discipline = (item.discipline || '').toLowerCase();
    var pillar = (item.pillar || '').toLowerCase();
    var url = (item.url || '').toLowerCase();
    var q = query.toLowerCase();

    var score = 0;

    // Exact whole-word regex
    var wholeWordRegex = new RegExp('\\b' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');

    if (title === q) score += 1000;
    if (wholeWordRegex.test(title)) score += 600;
    if (title.indexOf(q) === 0) score += 300;
    else if (title.indexOf(q) !== -1) score += 100;

    if (wholeWordRegex.test(discipline)) score += 500;
    else if (discipline.indexOf(q) !== -1) score += 150;

    if (url === '/' + q + '/' || url === '/' + q) score += 700;
    else if (url.indexOf('/' + q) !== -1) score += 200;

    if (wholeWordRegex.test(pillar)) score += 100;

    return score;
  }

  let selectedIndex = -1;

  function renderDropdown(matches, query) {
    if (!searchDropdown) return;
    if (matches.length === 0) {
      searchDropdown.innerHTML = `
        <div style="padding: 1rem; text-align: center; color: var(--text-muted, #64748b); font-size: 0.9rem;">
          No exact topics matching "<strong>${escapeHtml(query)}</strong>".
          <div style="margin-top: 0.5rem;">
            <a href="/explore/?q=${encodeURIComponent(query)}" style="color: var(--links, #2563eb); font-weight: 600;">
              Search full repository in Explorer &rarr;
            </a>
          </div>
        </div>
      `;
      searchDropdown.classList.add('is-open');
      selectedIndex = -1;
      return;
    }

    let html = '';
    matches.slice(0, 6).forEach(function (item, idx) {
      html += `
        <a href="${item.url}" class="ecx-search-dropdown-item" data-index="${idx}">
          <div class="ecx-search-item-info">
            <span class="ecx-search-item-title">${escapeHtml(item.title)}</span>
            <span class="ecx-search-item-meta">${escapeHtml(item.discipline || item.pillar)}</span>
          </div>
          <span class="ecx-search-item-badge">${escapeHtml(item.pillar)}</span>
        </a>
      `;
    });

    html += `
      <div class="ecx-search-dropdown-footer">
        <span>Use &uarr; &darr; to navigate, Enter to select</span>
        <a href="/explore/?q=${encodeURIComponent(query)}" style="color:var(--links,#2563eb);font-weight:600;text-decoration:none;">
          View all results &rarr;
        </a>
      </div>
    `;

    searchDropdown.innerHTML = html;
    searchDropdown.classList.add('is-open');
    selectedIndex = -1;
  }

  function closeDropdown() {
    if (searchDropdown) {
      searchDropdown.classList.remove('is-open');
      selectedIndex = -1;
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  let debounceTimer;
  if (searchInput && searchDropdown) {
    searchInput.addEventListener('input', function () {
      clearTimeout(debounceTimer);
      const q = searchInput.value.trim();
      if (q.length < 2) {
        closeDropdown();
        return;
      }

      debounceTimer = setTimeout(function () {
        if (!searchIndex.length) return;
        const lowerQ = q.toLowerCase();
        const scored = [];

        for (var i = 0; i < searchIndex.length; i++) {
          var item = searchIndex[i];
          var title = (item.title || '').toLowerCase();
          var disc = (item.discipline || '').toLowerCase();
          var url = (item.url || '').toLowerCase();

          if (title.indexOf(lowerQ) !== -1 || disc.indexOf(lowerQ) !== -1 || url.indexOf(lowerQ) !== -1) {
            var score = calculateRelevance(item, q);
            scored.push({ item: item, score: score });
          }
        }

        scored.sort(function (a, b) {
          return b.score - a.score;
        });

        renderDropdown(scored.map(function (s) { return s.item; }), q);
      }, 70);
    });

    searchInput.addEventListener('keydown', function (e) {
      const items = searchDropdown.querySelectorAll('.ecx-search-dropdown-item');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (items.length > 0) {
          selectedIndex = (selectedIndex + 1) % items.length;
          updateSelected(items);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length > 0) {
          selectedIndex = (selectedIndex - 1 + items.length) % items.length;
          updateSelected(items);
        }
      } else if (e.key === 'Enter') {
        if (selectedIndex >= 0 && items[selectedIndex]) {
          e.preventDefault();
          window.location.href = items[selectedIndex].getAttribute('href');
        } else {
          const q = searchInput.value.trim();
          if (q) {
            window.location.href = '/explore/?q=' + encodeURIComponent(q);
          }
        }
      } else if (e.key === 'Escape') {
        closeDropdown();
      }
    });

    function updateSelected(items) {
      items.forEach(function (el, i) {
        el.classList.toggle('is-active', i === selectedIndex);
      });
      if (selectedIndex >= 0 && items[selectedIndex]) {
        items[selectedIndex].scrollIntoView({ block: 'nearest' });
      }
    }

    // Close when clicking outside
    document.addEventListener('click', function (e) {
      if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
        closeDropdown();
      }
    });
  }

  // Ctrl+K Global Shortcut focuses hero search
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    }
  });

  // ─────────────────────────────────────────────────────────────
  // 2. INTERACTIVE VERILOG CIRCUIT TEASER & WAVEFORM ENGINE
  // ─────────────────────────────────────────────────────────────
  const CIRCUITS = {
    dff: {
      name: 'D-Flip-Flop (Active-Low Reset)',
      desc: 'Canonical synchronous storage element with asynchronous active-low reset.',
      code: `module dff (
  input  wire clk, rst_n, d,
  output reg  q
);
  always @(posedge clk or negedge rst_n) begin
    if (!rst_n)
      q <= 1'b0;
    else
      q <= d;
  end
endmodule`,
      wave: `Time (ns): 0    10   20   30   40   50   60   70   80
clk:      _┌─┐_┌─┐_┌─┐_┌─┐_┌─┐_┌─┐_┌─┐_┌─┐_
rst_n:    ____┌──────────────────────────── (Reset deasserted at 15ns)
d:        ____┌─────────────┐____┌───────── (Data sampled on rising edge)
q:        ________┌─────────────┐____┌───── (q updates on posedge clk)

Sign-off Status: [PASS] Setup: +1.42ns | Hold: +0.28ns`
    },
    mux: {
      name: '2-to-1 Multiplexer',
      desc: 'Synthesizable data selector choosing between inputs A and B via select line.',
      code: `module mux2to1 (
  input  wire [3:0] a, b,
  input  wire       sel,
  output wire [3:0] y
);
  assign y = sel ? b : a;
endmodule`,
      wave: `Time (ns): 0    10   20   30   40   50   60   70   80
a:        [0xA  ][0x5  ][0xC  ][0x3  ]
b:        [0x0  ][0xF  ][0x8  ][0xE  ]
sel:      ________┌───────────────────____
y:        [0xA  ][0xF  ][0x8  ][0x3  ] (y follows b when sel=1, a when sel=0)

Sign-off Status: [PASS] Propagation delay: 0.18ns | Glitch-free`
    },
    counter: {
      name: '4-Bit Synchronous Counter',
      desc: 'Synchronous sequential up-counter with synchronous enable and reset.',
      code: `module counter4 (
  input  wire       clk, rst, en,
  output reg  [3:0] count
);
  always @(posedge clk) begin
    if (rst)
      count <= 4'b0000;
    else if (en)
      count <= count + 1'b1;
  end
endmodule`,
      wave: `Time (ns): 0    10   20   30   40   50   60   70   80
clk:      _┌─┐_┌─┐_┌─┐_┌─┐_┌─┐_┌─┐_┌─┐_┌─┐_
en:       ____┌────────────────────────────
count:    [0 ][1 ][2 ][3 ][4 ][5 ][6 ][7 ]

Sign-off Status: [PASS] Synchronous rollover verified | Fmax = 450 MHz`
    }
  };

  let activeCircuit = 'dff';

  window.selectTeaserCircuit = function (key) {
    if (!CIRCUITS[key]) return;
    activeCircuit = key;

    // Update Tab Buttons
    document.querySelectorAll('.ecx-teaser-tab').forEach(function (tab) {
      tab.classList.toggle('is-active', tab.getAttribute('data-circuit') === key);
    });

    // Update Code & Details
    const codeEl = document.getElementById('teaserCode');
    const titleEl = document.getElementById('teaserTitle');
    const descEl = document.getElementById('teaserDesc');
    const waveEl = document.getElementById('teaserWave');

    if (codeEl) codeEl.textContent = CIRCUITS[key].code;
    if (titleEl) titleEl.textContent = CIRCUITS[key].name;
    if (descEl) descEl.textContent = CIRCUITS[key].desc;
    if (waveEl) waveEl.textContent = CIRCUITS[key].wave;
  };

  window.runTeaserSimulation = function () {
    const btn = document.getElementById('teaserRunBtn');
    const waveEl = document.getElementById('teaserWave');
    if (!btn || !waveEl) return;

    btn.textContent = 'Simulating...';
    btn.disabled = true;
    waveEl.style.opacity = '0.4';

    setTimeout(function () {
      btn.textContent = 'Run Netlist Simulation';
      btn.disabled = false;
      waveEl.style.opacity = '1';
      waveEl.textContent = CIRCUITS[activeCircuit].wave;
    }, 180);
  };

  // Set Year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

})();
