/**
 * EcrioniX AI Labs - Interactive Tutorial Engine
 * Progress Tracking, LocalStorage Persistence, Copy Buttons, and Social Sharing
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'ecx_claude_desktop_tutorial_progress';
  const TOTAL_STEPS = 6;

  function getCompletedSteps() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? new Set(JSON.parse(data)) : new Set();
    } catch (e) {
      return new Set();
    }
  }

  function saveCompletedSteps(set) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  let completedSteps = getCompletedSteps();

  function showToast(message) {
    let toast = document.getElementById('tut-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'tut-toast';
      toast.className = 'tut-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg || 'Copied to clipboard!');
      }).catch(() => {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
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
    } catch (e) {
      showToast('Failed to copy');
    }
    document.body.removeChild(ta);
  }

  function updateProgress() {
    const count = completedSteps.size;
    const pct = Math.round((count / TOTAL_STEPS) * 100);

    const progressFill = document.getElementById('tut-progress-fill');
    const progressLabel = document.getElementById('tut-progress-label');

    if (progressFill) progressFill.style.width = pct + '%';
    if (progressLabel) progressLabel.textContent = `${count} of ${TOTAL_STEPS} Steps Completed (${pct}%)`;

    // Update pill styles
    for (let i = 1; i <= TOTAL_STEPS; i++) {
      const pill = document.querySelector(`.tut-step-pill[data-step="${i}"]`);
      const checkbox = document.querySelector(`.step-check[data-step="${i}"]`);
      if (pill) {
        if (completedSteps.has(i)) {
          pill.classList.add('completed');
        } else {
          pill.classList.remove('completed');
        }
      }
      if (checkbox) {
        checkbox.checked = completedSteps.has(i);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateProgress();

    // Checkbox toggles
    document.querySelectorAll('.step-check').forEach(cb => {
      cb.addEventListener('change', () => {
        const stepNum = parseInt(cb.getAttribute('data-step'), 10);
        if (cb.checked) {
          completedSteps.add(stepNum);
          showToast(`Step ${stepNum} marked as complete!`);
        } else {
          completedSteps.delete(stepNum);
          showToast(`Step ${stepNum} marked as incomplete.`);
        }
        saveCompletedSteps(completedSteps);
        updateProgress();
      });
    });

    // Start Tutorial Button
    const startBtn = document.getElementById('start-tutorial-btn');
    if (startBtn) {
      startBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const step1 = document.getElementById('step-1');
        if (step1) step1.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Step navigation buttons
    document.querySelectorAll('.step-nav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute('data-target');
        const targetEl = document.getElementById(targetId);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Copy buttons
    document.querySelectorAll('.copy-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const textToCopy = btn.getAttribute('data-copy');
        copyText(textToCopy, 'Copied to clipboard!');
      });
    });

    // Sharing feature
    const pageUrl = window.location.href.split('#')[0] || 'https://ecrionix.org/ai-labs/claude-desktop-third-party-inference/';
    const shareTitle = 'How to Unlock Claude Desktop Models Using Third-Party Inference (Free Token Setup)';
    const shareMessage = 'Learn how to configure Claude Desktop with third-party inference using this simple six-step EcrioniX tutorial.';

    // Native Web Share API
    const nativeShareBtn = document.getElementById('share-native-btn');
    if (nativeShareBtn) {
      if (navigator.share) {
        nativeShareBtn.style.display = 'inline-flex';
        nativeShareBtn.addEventListener('click', () => {
          navigator.share({
            title: shareTitle,
            text: shareMessage,
            url: pageUrl
          }).catch(() => {});
        });
      } else {
        nativeShareBtn.style.display = 'none';
      }
    }

    // Copy Link button
    const copyLinkBtn = document.getElementById('share-copy-btn');
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener('click', () => {
        copyText(pageUrl, 'Tutorial link copied to clipboard!');
      });
    }

    // WhatsApp Share
    const whatsappBtn = document.getElementById('share-whatsapp-btn');
    if (whatsappBtn) {
      whatsappBtn.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareMessage + ' ' + pageUrl)}`;
    }

    // Telegram Share
    const telegramBtn = document.getElementById('share-telegram-btn');
    if (telegramBtn) {
      telegramBtn.href = `https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(shareMessage)}`;
    }

    // LinkedIn Share
    const linkedinBtn = document.getElementById('share-linkedin-btn');
    if (linkedinBtn) {
      linkedinBtn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
    }
  });

})();
