/**
 * EcrioniX VLSI Interview Questions & Practice Hub - Client-Side Engine
 * Handles State, Filters, Practice Mode, RTL Playground, and localStorage
 */

(function () {
  'use strict';

  // --- LOCAL STORAGE STATE ---
  const STORAGE_COMPLETED = 'ecx_vlsi_completed_q';
  const STORAGE_BOOKMARKED = 'ecx_vlsi_bookmarked_q';

  function getStorageSet(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? new Set(JSON.parse(data)) : new Set();
    } catch (e) {
      return new Set();
    }
  }

  function saveStorageSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  const state = {
    completed: getStorageSet(STORAGE_COMPLETED),
    bookmarked: getStorageSet(STORAGE_BOOKMARKED),
    searchQuery: '',
    categoryFilter: window.ECX_PAGE_CATEGORY || 'all',
    difficultyFilter: 'all',
    experienceFilter: 'all',
    statusFilter: 'all',
    companyFilter: null,
    activeChallengeIdx: 0,
    activeChallengeTab: 'rtl', // 'rtl' | 'tb' | 'specs'
    // Practice Mode State
    practice: {
      active: false,
      deck: [],
      currentIdx: 0,
      timerSeconds: 0,
      timerInterval: null,
      revealed: false,
      score: { correct: 0, revision: 0, skipped: 0 }
    }
  };

  // --- TOAST NOTIFICATION ---
  function showToast(message) {
    let toast = document.getElementById('hub-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'hub-toast';
      toast.className = 'hub-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  // --- COPY HELPER ---
  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg || 'Copied to clipboard!');
      }).catch(() => {
        fallbackCopyText(text, successMsg);
      });
    } else {
      fallbackCopyText(text, successMsg);
    }
  }

  function fallbackCopyText(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg || 'Copied to clipboard!');
    } catch (err) {
      showToast('Failed to copy');
    }
    document.body.removeChild(ta);
  }

  // --- STATS UPDATE ---
  function updateHeroStats() {
    const totalQEl = document.getElementById('stat-total-q');
    const totalDomainsEl = document.getElementById('stat-total-domains');
    const totalCodingEl = document.getElementById('stat-total-coding');
    const totalCompletedEl = document.getElementById('stat-total-completed');

    if (totalQEl && typeof ECX_QUESTIONS !== 'undefined') {
      totalQEl.textContent = ECX_QUESTIONS.length + '+';
    }
    if (totalDomainsEl && typeof ECX_INTERVIEW_CATEGORIES !== 'undefined') {
      totalDomainsEl.textContent = ECX_INTERVIEW_CATEGORIES.length;
    }
    if (totalCodingEl && typeof ECX_CODING_CHALLENGES !== 'undefined') {
      totalCodingEl.textContent = ECX_CODING_CHALLENGES.length;
    }
    if (totalCompletedEl) {
      totalCompletedEl.textContent = state.completed.size;
    }
  }

  // --- CATEGORY GRID ---
  function renderCategoryGrid() {
    const grid = document.getElementById('hub-cat-grid');
    if (!grid || typeof ECX_INTERVIEW_CATEGORIES === 'undefined' || typeof ECX_QUESTIONS === 'undefined') return;

    // Calculate question counts per category
    const counts = {};
    ECX_QUESTIONS.forEach(q => {
      counts[q.category] = (counts[q.category] || 0) + 1;
    });

    grid.innerHTML = ECX_INTERVIEW_CATEGORIES.map(cat => {
      const qCount = counts[cat.slug] || 0;
      const sampleTopics = (cat.topics || []).slice(0, 4);
      return `
        <a href="/vlsi-interview-questions/${cat.slug}/" class="hub-cat-card" data-slug="${cat.slug}">
          <div class="hub-cat-top">
            <span class="hub-cat-icon">${cat.icon}</span>
            <span class="hub-cat-count">${qCount} Questions</span>
          </div>
          <h3 class="hub-cat-title">${cat.name}</h3>
          <p class="hub-cat-desc">${cat.desc}</p>
          <div class="hub-cat-topics">
            ${sampleTopics.map(t => `<span class="hub-topic-chip">${t}</span>`).join('')}
          </div>
        </a>
      `;
    }).join('');
  }

  // --- RTL CODING PLAYGROUND ---
  function renderPlayground() {
    const listEl = document.getElementById('hub-pg-list');
    const displayEl = document.getElementById('hub-pg-display');
    if (!listEl || !displayEl || typeof ECX_CODING_CHALLENGES === 'undefined' || !ECX_CODING_CHALLENGES.length) return;

    // Render challenge sidebar list
    listEl.innerHTML = ECX_CODING_CHALLENGES.map((ch, idx) => {
      const isActive = idx === state.activeChallengeIdx;
      const diffClass = ch.difficulty.toLowerCase();
      return `
        <li class="hub-pg-item ${isActive ? 'active' : ''}" data-idx="${idx}">
          <div class="hub-pg-item-title">${ch.num ? `#${ch.num}. ` : ''}${ch.title}</div>
          <div class="hub-pg-item-meta">
            <span class="badge-diff ${diffClass}">${ch.difficulty}</span>
            <span>${ch.category}</span>
          </div>
        </li>
      `;
    }).join('');

    // Attach click listeners to sidebar items
    listEl.querySelectorAll('.hub-pg-item').forEach(item => {
      item.addEventListener('click', () => {
        state.activeChallengeIdx = parseInt(item.getAttribute('data-idx'), 10);
        renderPlayground();
      });
    });

    // Render active challenge in display
    const ch = ECX_CODING_CHALLENGES[state.activeChallengeIdx];
    const diffClass = ch.difficulty.toLowerCase();

    let tabContent = '';
    if (state.activeChallengeTab === 'rtl') {
      tabContent = `
        <div class="hub-code-container">
          <div class="hub-code-bar">
            <span>Synthesizable Verilog HDL (${ch.id}.v)</span>
            <button class="hub-icon-btn" id="pg-copy-code" title="Copy Verilog RTL" aria-label="Copy Code">📋 Copy RTL</button>
          </div>
          <pre class="hub-code-pre"><code>${escapeHtml(ch.rtl)}</code></pre>
        </div>
      `;
    } else if (state.activeChallengeTab === 'tb') {
      tabContent = `
        <div class="hub-code-container">
          <div class="hub-code-bar">
            <span>Self-Checking Testbench (${ch.id}_tb.v)</span>
            <button class="hub-icon-btn" id="pg-copy-code" title="Copy Testbench" aria-label="Copy Code">📋 Copy TB</button>
          </div>
          <pre class="hub-code-pre"><code>${escapeHtml(ch.tb)}</code></pre>
        </div>
      `;
    } else {
      tabContent = `
        <div style="background:var(--hub-bg-alt);border:1px solid var(--hub-card-border);border-radius:var(--hub-radius);padding:1.25rem;margin-bottom:1.25rem;">
          <h4 style="margin:0 0 0.5rem;font-size:1rem;color:var(--hub-text-primary);">Design Specifications</h4>
          <p style="font-size:0.9rem;color:var(--hub-text-secondary);margin:0 0 1rem;">${ch.specs}</p>
          
          <h4 style="margin:0 0 0.5rem;font-size:1rem;color:var(--hub-text-primary);">Timing & Latency Requirements</h4>
          <p style="font-size:0.9rem;color:var(--hub-text-secondary);margin:0 0 1rem;">${ch.timing}</p>

          <h4 style="margin:0 0 0.5rem;font-size:1rem;color:var(--hub-text-primary);">Corner Cases Tested</h4>
          <p style="font-size:0.9rem;color:var(--hub-text-secondary);margin:0 0 1rem;">${ch.cornerCases}</p>

          <h4 style="margin:0 0 0.5rem;font-size:1rem;color:var(--hub-text-primary);">Expected Waveform Behavior</h4>
          <pre style="background:var(--hub-code-bg);color:var(--hub-code-text);padding:0.75rem;border-radius:var(--hub-radius-sm);font-family:var(--font-mono);font-size:0.8rem;overflow-x:auto;">${escapeHtml(ch.waveform)}</pre>
        </div>
      `;
    }

    displayEl.innerHTML = `
      <div class="hub-pg-header">
        <div>
          <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.35rem;">
            <span class="badge-diff ${diffClass}">${ch.difficulty}</span>
            <span style="font-size:0.75rem;color:var(--hub-text-muted);font-weight:700;text-transform:uppercase;">${ch.category}</span>
          </div>
          <h3 class="hub-pg-title">${ch.num ? `#${ch.num}. ` : ''}${ch.title}</h3>
        </div>
        <div class="hub-pg-actions">
          <a href="/labs/minigpu/" class="btn-primary" style="font-size:0.82rem;padding:0.45rem 0.85rem;" target="_blank" rel="noopener">
            🚀 Run Simulator
          </a>
        </div>
      </div>

      <div class="hub-pg-tabs">
        <button class="hub-pg-tab ${state.activeChallengeTab === 'rtl' ? 'active' : ''}" data-tab="rtl">Synthesizable RTL</button>
        <button class="hub-pg-tab ${state.activeChallengeTab === 'tb' ? 'active' : ''}" data-tab="tb">Self-Checking TB</button>
        <button class="hub-pg-tab ${state.activeChallengeTab === 'specs' ? 'active' : ''}" data-tab="specs">Specs & Waveform</button>
      </div>

      ${tabContent}

      <div style="font-size:0.88rem;color:var(--hub-text-secondary);line-height:1.55;background:var(--hub-bg-alt);border:1px solid var(--hub-card-border);border-radius:var(--hub-radius);padding:1rem;">
        <strong style="color:var(--hub-text-primary);">Architectural Insights:</strong> ${ch.explanation}
      </div>
    `;

    // Attach tab click events
    displayEl.querySelectorAll('.hub-pg-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.activeChallengeTab = tab.getAttribute('data-tab');
        renderPlayground();
      });
    });

    // Attach copy button
    const copyBtn = displayEl.querySelector('#pg-copy-code');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const textToCopy = state.activeChallengeTab === 'rtl' ? ch.rtl : ch.tb;
        copyTextToClipboard(textToCopy, `Copied ${state.activeChallengeTab.toUpperCase()} to clipboard!`);
      });
    }
  }

  // --- SCENARIO CARDS ---
  function renderScenarios() {
    const grid = document.getElementById('hub-scenarios-grid');
    if (!grid || typeof ECX_SCENARIOS === 'undefined') return;

    grid.innerHTML = ECX_SCENARIOS.map((scen, idx) => {
      return `
        <div class="hub-scenario-card" id="${scen.id}">
          <span class="hub-scenario-badge">Scenario #${idx + 1}</span>
          <h3 class="hub-scenario-title">${scen.title}</h3>
          <p class="hub-scenario-test"><strong style="color:var(--hub-text-primary);">Engineering Symptom:</strong> ${scen.whatTested}</p>
          <div class="hub-scenario-steps">
            <div style="font-weight:700;font-size:0.75rem;color:var(--hub-text-muted);text-transform:uppercase;letter-spacing:0.04em;">Root Cause Debug Sequence:</div>
            ${scen.debuggingSequence.map((step, sIdx) => `
              <div class="hub-scenario-step">
                <span class="hub-scenario-step-num">${sIdx + 1}.</span>
                <span>${step}</span>
              </div>
            `).join('')}
          </div>
          <div style="font-size:0.85rem;color:var(--hub-text-primary);background:var(--hub-primary-light);border-left:3px solid var(--hub-primary);padding:0.75rem 0.85rem;border-radius:0 var(--hub-radius-sm) var(--hub-radius-sm) 0;">
            <strong style="color:var(--hub-primary);">Verified Silicon Fix:</strong> ${scen.solution}
          </div>
        </div>
      `;
    }).join('');
  }

  // --- COMPANY GRID ---
  function renderCompanyGrid() {
    const grid = document.getElementById('hub-company-grid');
    if (!grid || typeof ECX_COMPANIES === 'undefined') return;

    grid.innerHTML = ECX_COMPANIES.map(co => {
      const rolesList = Array.isArray(co.roles)
        ? co.roles
        : (co.roles || '').split(',').map(s => s.trim()).filter(Boolean);
      return `
        <div class="hub-co-card" data-company="${co.name}">
          <h3 class="hub-co-name">${co.name}</h3>
          <div class="hub-co-roles">
            ${rolesList.map(r => `<span class="hub-role-badge">${r}</span>`).join('')}
          </div>
          <p class="hub-co-focus"><strong>Focus:</strong> ${co.focusAreas}</p>
          <div class="hub-co-btn">Filter Questions &rarr;</div>
        </div>
      `;
    }).join('');

    // Attach click to filter questions by company
    grid.querySelectorAll('.hub-co-card').forEach(card => {
      card.addEventListener('click', () => {
        const coName = card.getAttribute('data-company');
        filterByCompany(coName);
      });
    });
  }

  function filterByCompany(coName) {
    state.searchQuery = coName;
    const searchInput = document.getElementById('hub-search');
    if (searchInput) searchInput.value = coName;
    renderQuestionsList();
    const expSection = document.getElementById('questions-explorer');
    if (expSection) {
      expSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // --- QUESTIONS LIST RENDERING & FILTERS ---
  function filterQuestions() {
    if (typeof ECX_QUESTIONS === 'undefined') return [];

    return ECX_QUESTIONS.filter(q => {
      // Category filter
      if (state.categoryFilter !== 'all' && q.category !== state.categoryFilter) {
        return false;
      }
      // Difficulty filter
      if (state.difficultyFilter !== 'all' && q.difficulty.toLowerCase() !== state.difficultyFilter.toLowerCase()) {
        return false;
      }
      // Experience filter
      if (state.experienceFilter !== 'all' && q.experience !== state.experienceFilter) {
        return false;
      }
      // Status filter
      const isCompleted = state.completed.has(q.id);
      const isBookmarked = state.bookmarked.has(q.id);
      if (state.statusFilter === 'completed' && !isCompleted) return false;
      if (state.statusFilter === 'bookmarked' && !isBookmarked) return false;
      if (state.statusFilter === 'unsolved' && isCompleted) return false;

      // Search query
      if (state.searchQuery.trim()) {
        const sq = state.searchQuery.toLowerCase();
        const matchTitle = q.title.toLowerCase().includes(sq);
        const matchAnswer = q.directAnswer.toLowerCase().includes(sq);
        const matchExp = q.detailedExplanation.toLowerCase().includes(sq);
        const matchCat = q.categoryName.toLowerCase().includes(sq);
        const matchCode = (q.codeSnippet || '').toLowerCase().includes(sq);
        if (!matchTitle && !matchAnswer && !matchExp && !matchCat && !matchCode) {
          return false;
        }
      }

      return true;
    });
  }

  function renderQuestionsList() {
    const listEl = document.getElementById('hub-q-list');
    const resultCountEl = document.getElementById('hub-result-count');
    if (!listEl) return;

    const filtered = filterQuestions();
    if (resultCountEl) {
      if (window.ECX_PAGE_CATEGORY) {
        resultCountEl.textContent = `Showing ${filtered.length} Questions in this domain (${ECX_QUESTIONS.length} Total in Hub)`;
      } else {
        resultCountEl.textContent = `Showing ${filtered.length} of ${ECX_QUESTIONS.length} Questions`;
      }
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div style="text-align:center;padding:3rem 1rem;background:var(--hub-card-bg);border:1px solid var(--hub-card-border);border-radius:var(--hub-radius);">
          <div style="font-size:2rem;margin-bottom:0.5rem;">🔍</div>
          <h3 style="font-size:1.15rem;margin:0 0 0.5rem;color:var(--hub-text-primary);">No matching questions found</h3>
          <p style="font-size:0.9rem;color:var(--hub-text-secondary);margin:0 0 1rem;">Try adjusting your search terms or clearing active filters.</p>
          <button class="btn-secondary" id="hub-clear-filters-btn">Clear All Filters</button>
        </div>
      `;
      const clrBtn = document.getElementById('hub-clear-filters-btn');
      if (clrBtn) {
        clrBtn.addEventListener('click', resetFilters);
      }
      return;
    }

    listEl.innerHTML = filtered.map(q => {
      const isCompleted = state.completed.has(q.id);
      const isBookmarked = state.bookmarked.has(q.id);
      const diffClass = (q.difficulty || 'intermediate').toLowerCase();

      let codeHtml = '';
      if (q.codeSnippet) {
        codeHtml = `
          <div class="hub-code-container" style="margin:1rem 0;">
            <div class="hub-code-bar">
              <span>Code Snippet (Verilog / SystemVerilog)</span>
              <button class="hub-icon-btn copy-q-code" title="Copy Code" aria-label="Copy Code">📋 Copy Code</button>
            </div>
            <pre class="hub-code-pre"><code>${escapeHtml(q.codeSnippet)}</code></pre>
          </div>
        `;
      }

      let trapHtml = '';
      if (q.commonMistakes) {
        trapHtml = `
          <div class="hub-trap-box">
            <div class="hub-callout-title">⚠️ Common Interview Traps & Mistakes</div>
            <p>${q.commonMistakes}</p>
          </div>
        `;
      }

      let followUpsHtml = '';
      if (q.followUps && q.followUps.length > 0) {
        followUpsHtml = `
          <div class="hub-followups-box">
            <div class="hub-callout-title">🎯 Follow-Up Questions Asked by Interviewers</div>
            <ul>
              ${q.followUps.map(fu => `<li>${fu}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      return `
        <article class="hub-q-card ${isCompleted ? 'completed' : ''}" id="${q.id}" data-id="${q.id}">
          <div class="hub-q-header" role="button" tabindex="0" aria-expanded="false">
            <div class="hub-q-header-left">
              <div class="hub-q-meta">
                <span class="hub-q-id">#${q.id}</span>
                <span class="hub-badge ${diffClass}">${q.difficulty}</span>
                <span class="hub-badge cat">${q.categoryName}</span>
                <span class="hub-badge exp">${q.experience}</span>
              </div>
              <h3 class="hub-q-title">${q.title}</h3>
            </div>
            <div class="hub-q-header-right">
              <button class="hub-icon-btn bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" data-id="${q.id}" title="${isBookmarked ? 'Remove bookmark' : 'Bookmark question'}" aria-label="Bookmark">
                ${isBookmarked ? '★' : '☆'}
              </button>
              <span class="hub-chevron">▼</span>
            </div>
          </div>
          
          <div class="hub-q-body">
            <div class="hub-direct-answer">
              <div class="hub-callout-title">💡 Direct Interview Answer</div>
              <p>${q.directAnswer}</p>
            </div>

            <div class="hub-detailed-exp">
              <h4 style="font-size:0.95rem;font-weight:700;color:var(--hub-text-primary);margin:0 0 0.5rem;">Detailed Technical Explanation</h4>
              ${formatParagraphs(q.detailedExplanation)}
            </div>

            ${codeHtml}
            ${trapHtml}
            ${followUpsHtml}

            <div class="hub-q-footer">
              <button class="hub-complete-btn ${isCompleted ? 'active' : ''}" data-id="${q.id}">
                ${isCompleted ? '✓ Completed' : '○ Mark as Completed'}
              </button>
              ${q.relatedLab ? `<a href="${q.relatedLab}" class="hub-nav-link" style="font-size:0.82rem;" target="_blank">🔬 Practice in EcrioniX Lab &rarr;</a>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Attach card accordion toggle
    listEl.querySelectorAll('.hub-q-header').forEach(hdr => {
      hdr.addEventListener('click', (e) => {
        if (e.target.closest('.bookmark-btn')) return;
        const card = hdr.closest('.hub-q-card');
        const isOpen = card.classList.contains('open');
        card.classList.toggle('open');
        hdr.setAttribute('aria-expanded', !isOpen);
      });
    });

    // Attach bookmark toggle
    listEl.querySelectorAll('.bookmark-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qid = btn.getAttribute('data-id');
        if (state.bookmarked.has(qid)) {
          state.bookmarked.delete(qid);
          btn.classList.remove('bookmarked');
          btn.textContent = '☆';
          showToast('Bookmark removed');
        } else {
          state.bookmarked.add(qid);
          btn.classList.add('bookmarked');
          btn.textContent = '★';
          showToast('Question bookmarked');
        }
        saveStorageSet(STORAGE_BOOKMARKED, state.bookmarked);
      });
    });

    // Attach complete toggle
    listEl.querySelectorAll('.hub-complete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qid = btn.getAttribute('data-id');
        const card = btn.closest('.hub-q-card');
        if (state.completed.has(qid)) {
          state.completed.delete(qid);
          btn.classList.remove('active');
          btn.textContent = '○ Mark as Completed';
          card.classList.remove('completed');
          showToast('Marked as uncompleted');
        } else {
          state.completed.add(qid);
          btn.classList.add('active');
          btn.textContent = '✓ Completed';
          card.classList.add('completed');
          showToast('Marked as completed! Great work!');
        }
        saveStorageSet(STORAGE_COMPLETED, state.completed);
        updateHeroStats();
      });
    });

    // Attach code copy buttons reading actual code element
    listEl.querySelectorAll('.copy-q-code').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const codeContainer = btn.closest('.hub-code-container');
        if (codeContainer) {
          const codeEl = codeContainer.querySelector('code');
          if (codeEl) {
            copyTextToClipboard(codeEl.textContent, 'Code snippet copied!');
          }
        }
      });
    });
  }

  function resetFilters() {
    state.searchQuery = '';
    state.categoryFilter = window.ECX_PAGE_CATEGORY || 'all';
    state.difficultyFilter = 'all';
    state.experienceFilter = 'all';
    state.statusFilter = 'all';

    const searchInput = document.getElementById('hub-search');
    if (searchInput) searchInput.value = '';

    document.querySelectorAll('.hub-pill').forEach(pill => {
      const group = pill.closest('.hub-filter-group');
      if (!group) return;
      const type = group.getAttribute('data-filter-type');
      const val = pill.getAttribute('data-value');
      if (val === 'all' || (type === 'category' && val === state.categoryFilter)) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });

    renderQuestionsList();
  }

  // --- PRACTICE MODE ENGINE ---
  function openPracticeMode(catSlug) {
    if (typeof ECX_QUESTIONS === 'undefined' || !ECX_QUESTIONS.length) return;

    let pool = ECX_QUESTIONS;
    if (catSlug && catSlug !== 'all') {
      pool = pool.filter(q => q.category === catSlug);
    }
    if (!pool.length) pool = ECX_QUESTIONS;

    // Shuffle and pick 10 questions
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    state.practice.deck = shuffled.slice(0, 10);
    state.practice.currentIdx = 0;
    state.practice.revealed = false;
    state.practice.timerSeconds = 0;
    state.practice.score = { correct: 0, revision: 0, skipped: 0 };
    state.practice.active = true;

    // Start timer
    if (state.practice.timerInterval) clearInterval(state.practice.timerInterval);
    state.practice.timerInterval = setInterval(() => {
      state.practice.timerSeconds++;
      updatePracticeTimerDisplay();
    }, 1000);

    renderPracticeModal();

    const overlay = document.getElementById('hub-practice-modal');
    if (overlay) overlay.classList.add('open');
  }

  function closePracticeMode() {
    if (state.practice.timerInterval) {
      clearInterval(state.practice.timerInterval);
      state.practice.timerInterval = null;
    }
    state.practice.active = false;
    const overlay = document.getElementById('hub-practice-modal');
    if (overlay) overlay.classList.remove('open');
  }

  function updatePracticeTimerDisplay() {
    const timerEl = document.getElementById('practice-timer-text');
    if (!timerEl) return;
    const mins = Math.floor(state.practice.timerSeconds / 60);
    const secs = state.practice.timerSeconds % 60;
    timerEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  function renderPracticeModal() {
    const modalBody = document.getElementById('practice-modal-body');
    const modalFooter = document.getElementById('practice-modal-footer');
    const counterEl = document.getElementById('practice-q-counter');
    if (!modalBody || !modalFooter) return;

    const q = state.practice.deck[state.practice.currentIdx];
    if (counterEl) {
      counterEl.textContent = `Question ${state.practice.currentIdx + 1} of ${state.practice.deck.length}`;
    }

    const diffClass = (q.difficulty || 'intermediate').toLowerCase();

    let answerHtml = '';
    if (state.practice.revealed) {
      answerHtml = `
        <div style="margin-top:1.25rem;animation:fadeIn 0.2s ease;">
          <div class="hub-direct-answer" style="margin:0 0 1rem;">
            <div class="hub-callout-title">Direct Interview Answer</div>
            <p>${q.directAnswer}</p>
          </div>
          <div style="font-size:0.9rem;color:var(--hub-text-secondary);line-height:1.6;background:var(--hub-bg-alt);border:1px solid var(--hub-card-border);border-radius:var(--hub-radius);padding:1rem;">
            <strong style="color:var(--hub-text-primary);">Deep Dive Explanation:</strong>
            ${formatParagraphs(q.detailedExplanation)}
          </div>
        </div>
      `;
    }

    modalBody.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.75rem;">
        <span class="hub-badge ${diffClass}">${q.difficulty}</span>
        <span class="hub-badge cat">${q.categoryName}</span>
        <span class="hub-badge exp">${q.experience}</span>
      </div>
      <h3 style="font-size:1.35rem;font-weight:800;color:var(--hub-text-primary);margin:0 0 1rem;line-height:1.35;">${q.title}</h3>
      <div style="font-size:0.9rem;color:var(--hub-text-muted);font-style:italic;margin-bottom:1rem;">
        Take a moment to formulate your verbal answer before revealing the verified engineering answer below.
      </div>
      ${answerHtml}
    `;

    if (!state.practice.revealed) {
      modalFooter.innerHTML = `
        <button class="btn-secondary" id="practice-skip-btn">Skip Question</button>
        <button class="btn-primary" id="practice-reveal-btn">💡 Reveal Answer</button>
      `;
      document.getElementById('practice-reveal-btn').addEventListener('click', () => {
        state.practice.revealed = true;
        renderPracticeModal();
      });
      document.getElementById('practice-skip-btn').addEventListener('click', () => {
        state.practice.score.skipped++;
        advancePractice();
      });
    } else {
      modalFooter.innerHTML = `
        <div style="font-size:0.85rem;font-weight:700;color:var(--hub-text-muted);">Self Assessment:</div>
        <div style="display:flex;gap:0.5rem;">
          <button class="btn-secondary" id="practice-rev-btn" style="border-color:var(--hub-warning-border);color:var(--hub-warning)!important;">Need Revision ⚠️</button>
          <button class="btn-primary" id="practice-knew-btn" style="background:var(--hub-success);">I Knew This! ✓</button>
        </div>
      `;
      document.getElementById('practice-knew-btn').addEventListener('click', () => {
        state.practice.score.correct++;
        state.completed.add(q.id);
        saveStorageSet(STORAGE_COMPLETED, state.completed);
        updateHeroStats();
        advancePractice();
      });
      document.getElementById('practice-rev-btn').addEventListener('click', () => {
        state.practice.score.revision++;
        state.bookmarked.add(q.id);
        saveStorageSet(STORAGE_BOOKMARKED, state.bookmarked);
        showToast('Question saved to bookmarks for revision');
        advancePractice();
      });
    }
  }

  function advancePractice() {
    if (state.practice.currentIdx < state.practice.deck.length - 1) {
      state.practice.currentIdx++;
      state.practice.revealed = false;
      renderPracticeModal();
    } else {
      renderPracticeSummary();
    }
  }

  function renderPracticeSummary() {
    if (state.practice.timerInterval) {
      clearInterval(state.practice.timerInterval);
      state.practice.timerInterval = null;
    }
    const modalBody = document.getElementById('practice-modal-body');
    const modalFooter = document.getElementById('practice-modal-footer');
    const counterEl = document.getElementById('practice-q-counter');
    if (!modalBody || !modalFooter) return;

    if (counterEl) counterEl.textContent = 'Session Completed 🎉';

    const total = state.practice.deck.length;
    const correct = state.practice.score.correct;
    const rev = state.practice.score.revision;
    const skipped = state.practice.score.skipped;
    const pct = Math.round((correct / total) * 100);

    const mins = Math.floor(state.practice.timerSeconds / 60);
    const secs = state.practice.timerSeconds % 60;

    modalBody.innerHTML = `
      <div style="text-align:center;padding:1.5rem 0;">
        <div style="font-size:3rem;margin-bottom:0.5rem;">🏆</div>
        <h3 style="font-size:1.75rem;font-weight:800;color:var(--hub-text-primary);margin:0 0 0.5rem;">Practice Drill Finished!</h3>
        <p style="font-size:1rem;color:var(--hub-text-secondary);margin:0 0 1.5rem;">
          You reviewed <strong>${total} questions</strong> in <strong>${mins}m ${secs}s</strong>.
        </p>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;max-width:480px;margin:0 auto 1.5rem;">
          <div style="background:var(--hub-success-light);border:1px solid var(--hub-success-border);border-radius:var(--hub-radius);padding:1rem;">
            <div style="font-size:1.75rem;font-weight:800;color:var(--hub-success);">${correct}</div>
            <div style="font-size:0.75rem;font-weight:700;color:var(--hub-success);text-transform:uppercase;">Mastered</div>
          </div>
          <div style="background:var(--hub-warning-light);border:1px solid var(--hub-warning-border);border-radius:var(--hub-radius);padding:1rem;">
            <div style="font-size:1.75rem;font-weight:800;color:var(--hub-warning);">${rev}</div>
            <div style="font-size:0.75rem;font-weight:700;color:var(--hub-warning);text-transform:uppercase;">For Revision</div>
          </div>
          <div style="background:var(--hub-bg-alt);border:1px solid var(--hub-card-border);border-radius:var(--hub-radius);padding:1rem;">
            <div style="font-size:1.75rem;font-weight:800;color:var(--hub-text-muted);">${skipped}</div>
            <div style="font-size:0.75rem;font-weight:700;color:var(--hub-text-muted);text-transform:uppercase;">Skipped</div>
          </div>
        </div>

        <div style="font-size:1.15rem;font-weight:700;color:var(--hub-primary);">
          Score: ${pct}% Ready
        </div>
      </div>
    `;

    modalFooter.innerHTML = `
      <button class="btn-secondary" id="practice-close-summary-btn">Close</button>
      <button class="btn-primary" id="practice-restart-btn">Start Another Drill 🚀</button>
    `;

    document.getElementById('practice-close-summary-btn').addEventListener('click', closePracticeMode);
    document.getElementById('practice-restart-btn').addEventListener('click', () => {
      openPracticeMode(window.ECX_PAGE_CATEGORY || 'all');
    });
  }

  // --- UTILS ---
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatParagraphs(text) {
    if (!text) return '';
    return text.split('\n\n').map(p => {
      if (p.trim().startsWith('- ') || p.trim().startsWith('* ')) {
        const items = p.trim().split('\n').map(li => `<li>${li.replace(/^[-*]\s*/, '')}</li>`).join('');
        return `<ul>${items}</ul>`;
      }
      return `<p>${p.replace(/\n/g, '<br>')}</p>`;
    }).join('');
  }

  // --- INITIALIZATION ---
  document.addEventListener('DOMContentLoaded', () => {
    if (window.ECX_PAGE_CATEGORY) {
      state.categoryFilter = window.ECX_PAGE_CATEGORY;
    }

    updateHeroStats();
    renderCategoryGrid();
    renderPlayground();
    renderScenarios();
    renderCompanyGrid();
    renderQuestionsList();

    // Search bar input
    const searchInput = document.getElementById('hub-search');
    const clearBtn = document.getElementById('hub-search-clear');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (clearBtn) clearBtn.style.display = state.searchQuery ? 'block' : 'none';
        renderQuestionsList();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        state.searchQuery = '';
        clearBtn.style.display = 'none';
        renderQuestionsList();
      });
    }

    // Filter pills
    document.querySelectorAll('.hub-filter-group').forEach(group => {
      const type = group.getAttribute('data-filter-type');
      group.querySelectorAll('.hub-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          group.querySelectorAll('.hub-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          const val = pill.getAttribute('data-value');
          if (type === 'category') state.categoryFilter = val;
          if (type === 'difficulty') state.difficultyFilter = val;
          if (type === 'experience') state.experienceFilter = val;
          if (type === 'status') state.statusFilter = val;
          renderQuestionsList();
        });
      });
    });

    // Practice Mode Launcher Buttons
    document.querySelectorAll('.launch-practice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-cat') || window.ECX_PAGE_CATEGORY || 'all';
        openPracticeMode(cat);
      });
    });

    // Practice Modal Close Events
    const closeModalBtn = document.getElementById('practice-modal-close');
    if (closeModalBtn) closeModalBtn.addEventListener('click', closePracticeMode);
    const modalOverlay = document.getElementById('hub-practice-modal');
    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closePracticeMode();
      });
    }
  });

})();
