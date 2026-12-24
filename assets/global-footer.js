/**
 * EcrioniX Unified Global Footer (v1)
 * Keeps one consistent footer (navigation, legal, YouTube & Instagram CTAs)
 * across all public EcrioniX pages while skipping IDE status bars, admin,
 * institution portals, and custom festive pages.
 */
(function () {
  'use strict';

  if (window.__ecxGlobalFooterLoaded) return;
  window.__ecxGlobalFooterLoaded = true;

  var EXCLUDED_PATH_PREFIXES = [
    '/admin',
    '/institution',
    '/happy-christmas',
    '/happy-diwali',
    '/tools/verilog-simulator',
    '/tools/logic-sim',
    '/tools/8051-emulator',
    '/tools/gls',
    '/tools/rtl-to-gds',
    '/labs/3d-chip-explorer',
    '/labs/ucie-chiplet-explorer'
  ];

  var EXCLUDED_CLASSES = [
    'ide-statusbar',
    'panel-bottom',
    'bottom-dock',
    'editor-status-bar',
    'app-statusbar',
    'x-footer',
    'diwali-footer',
    'ecx-footer',
    'ecx-global-footer'
  ];

  function isExcludedPath() {
    var p = (window.location.pathname || '/').toLowerCase();
    for (var i = 0; i < EXCLUDED_PATH_PREFIXES.length; i++) {
      var pref = EXCLUDED_PATH_PREFIXES[i];
      if (p === pref || p.indexOf(pref + '/') === 0) return true;
    }
    return false;
  }

  function ensureStylesheet() {
    if ([].some.call(document.querySelectorAll('link[rel="stylesheet"]'), function (l) {
      return (l.getAttribute('href') || '').indexOf('global-footer.css') !== -1;
    })) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/assets/global-footer.css?v=2';
    document.head.appendChild(link);
  }

  function findTargetFooter() {
    var list = document.querySelectorAll('footer');
    for (var i = list.length - 1; i >= 0; i--) {
      var el = list[i];
      if (el.getAttribute('data-ecx-no-global-footer') === 'true') return null;
      if (el.closest('article, aside, dialog, .modal')) continue;
      for (var j = 0; j < EXCLUDED_CLASSES.length; j++) {
        if (el.classList.contains(EXCLUDED_CLASSES[j])) return null;
      }
      return el;
    }
    return null;
  }

  function buildFooter() {
    var year = new Date().getFullYear();
    var footer = document.createElement('footer');
    footer.className = 'ecx-global-footer';
    footer.setAttribute('data-ecx-global-footer', '1');
    footer.setAttribute('role', 'contentinfo');

    footer.innerHTML =
      '<div class="ecx-gf-inner">' +
        '<div class="ecx-gf-grid">' +
          '<div class="ecx-gf-brand-col">' +
            '<a href="/" class="ecx-gf-logo" aria-label="EcrioniX Home">Ecrioni<span>X</span></a>' +
            '<p class="ecx-gf-tagline">' +
              'The open-access engineering learning platform dedicated to making semiconductor design, VLSI, and computer architecture accessible to every aspiring engineer worldwide.' +
            '</p>' +
            '<div class="ecx-gf-social" aria-label="EcrioniX social channels">' +
              '<a href="https://www.youtube.com/@ecrionix_science" target="_blank" rel="noopener noreferrer" class="ecx-gf-pill ecx-gf-pill--yt">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z"/></svg>' +
                '<span>Subscribe on YouTube</span>' +
              '</a>' +
              '<a href="https://www.instagram.com/ecrionix/" target="_blank" rel="noopener noreferrer" class="ecx-gf-pill ecx-gf-pill--ig">' +
                '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>' +
                '<span>Follow on Instagram</span>' +
              '</a>' +
            '</div>' +
          '</div>' +

          '<div class="ecx-gf-col">' +
            '<h4>Learn</h4>' +
            '<ul class="ecx-gf-links">' +
              '<li><a href="/digital-electronics/">VLSI Fundamentals</a></li>' +
              '<li><a href="/verilog/">Verilog HDL</a></li>' +
              '<li><a href="/systemverilog/">SystemVerilog</a></li>' +
              '<li><a href="/rtl-design/">RTL Design Lab</a></li>' +
              '<li><a href="/clock-domain-crossing/">CDC &amp; RDC</a></li>' +
              '<li><a href="/sta/">Static Timing Analysis</a></li>' +
              '<li><a href="/physical-design/">Physical Design</a></li>' +
              '<li><a href="/courses/">All 17 Courses</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="ecx-gf-col">' +
            '<h4>Practice &amp; Build</h4>' +
            '<ul class="ecx-gf-links">' +
              '<li><a href="/problems/">Verilog Problem Judge</a></li>' +
              '<li><a href="/weekly-challenge/">Weekly Challenge</a></li>' +
              '<li><a href="/tools/">Simulators &amp; Tools</a></li>' +
              '<li><a href="/sand-to-silicon/">Sand to Silicon Lab</a></li>' +
              '<li><a href="/labs/">3D Interactive Labs</a></li>' +
              '<li><a href="/riscv-from-scratch/">RISC-V RV32I Core</a></li>' +
              '<li><a href="/digital-electronics/8-bit-cpu/">8-Bit CPU Build</a></li>' +
              '<li><a href="/projects/">All Projects</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="ecx-gf-col">' +
            '<h4>Resources</h4>' +
            '<ul class="ecx-gf-links">' +
              '<li><a href="/videos/">Video Series Hub (10)</a></li>' +
              '<li><a href="/interview/">Interview Question Banks</a></li>' +
              '<li><a href="/learning-paths/">Learning Roadmaps</a></li>' +
              '<li><a href="/protocols/ucie/">UCIe &amp; Protocols</a></li>' +
              '<li><a href="/open-source/">Open Source Silicon Hub</a></li>' +
              '<li><a href="/store/">Free Engineering Library</a></li>' +
              '<li><a href="/explore/">Resource Explorer (1,157)</a></li>' +
            '</ul>' +
          '</div>' +

          '<div class="ecx-gf-col">' +
            '<h4>Platform</h4>' +
            '<ul class="ecx-gf-links">' +
              '<li><a href="/about/">About EcrioniX</a></li>' +
              '<li><a href="/community/">Q&amp;A Community</a></li>' +
              '<li><a href="/institution/">Institutional Portal</a></li>' +
              '<li><a href="/legal/privacy.html">Privacy Policy</a></li>' +
              '<li><a href="/legal/terms.html">Terms of Use</a></li>' +
              '<li><a href="/contact/">Contact Us</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +

        '<div class="ecx-gf-bottom">' +
          '<div>&copy; <span id="year">' + year + '</span> EcrioniX. 100% Free &amp; Open Access Semiconductor Engineering Education.</div>' +
          '<div>Designed for engineers across India, Singapore, USA, and globally.</div>' +
        '</div>' +
      '</div>';

    return footer;
  }

  function applyGlobalFooter() {
    if (isExcludedPath()) return;
    if (document.querySelector('footer.ecx-global-footer')) return;

    var target = findTargetFooter();
    if (!target) return;

    ensureStylesheet();
    var hadYear = !!target.querySelector('#year');
    var replacement = buildFooter();
    if (!hadYear) {
      var yr = replacement.querySelector('#year');
      if (yr) yr.removeAttribute('id');
    }
    target.parentNode.replaceChild(replacement, target);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyGlobalFooter);
  } else {
    applyGlobalFooter();
  }
})();
