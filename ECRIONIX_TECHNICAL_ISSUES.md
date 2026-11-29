# ECRIONIX FORENSIC AUDIT — CODE QUALITY & TECHNICAL HEALTH
**Document ID:** `ECRIONIX-TECH-AUDIT-2026-11`  
**Target:** https://ecrionix.org  
**Audit Status:** READ-ONLY / Analysis Complete  
**Date:** November 2026  

---

## 1. Technical Health Executive Summary

EcrioniX features an impressive collection of interactive engineering tools, WebGL/Three.js silicon simulators, and a custom browser-based Verilog evaluation engine.

However, rapid feature development has accumulated significant architectural technical debt:
1. **16 Ghost Anomaly Directories:** Paths containing drive colon characters (e.g. `dEcrioniX-1...`).
2. **Monolithic Uncompressed JSON/JS Bundles:** `problems-catalog.js` (1.47 MB) and `ecrionix-catalog.json` (717 KB) loaded synchronously on client browsers.
3. **Hardcoded Security Identifiers:** Hardcoded admin UID `aUH4VdmtHKZQbFqXJqCOcQRNVOG2` embedded in Firestore security rules.
4. **Client-Exposed Problem Solutions:** Verilog reference solutions stored in plaintext within client-side JavaScript.
5. **Directory Naming Inconsistencies:** Concurrent existence of kebab-case and snake-case paths (`/rtl-design/` and `/rtl_design/`).
6. **Heavy CSS Specificity Chains:** Universal `!important` declarations in `site-theme.css` to combat ad injection and theme leakage.

---

## 2. Critical & High-Priority Technical Debt

### Issue 1: 16 Empty Anomaly "Ghost" Directories
- **Location:** Project root.
- **Paths:**
  - `.\dEcrioniX-1digital-electronics8-bit-cpu`
  - `.\dEcrioniX-1digital-electronicsadders`
  - `.\dEcrioniX-1digital-electronicsencoders-decoders`
  - `.\dEcrioniX-1digital-electronicsmultiplexers`
  - `.\dEcrioniX-1digital-electronicsshift-registers`
  - `.\dEcrioniX-1systemverilog`
  - `.\dEcrioniX-1toolsprotocol-lab`
  - `.\dEcrioniX-1verilogalways-assign`
  - `.\dEcrioniX-1verilogblocking-nonblocking`
  - `.\dEcrioniX-1verilogdata-types`
  - `.\dEcrioniX-1verilogif-case-statement`
  - `.\dEcrioniX-1verilogmodule-port-declaration`
  - `.\dEcrioniX-1verilogoperators`
  - `.\dEcrioniX-1verilogparameters`
  - `.\dEcrioniX-1verilogtestbench`
  - `.\decrionix-verilog-space`
- **Root Cause:** A generation script executed on Windows used an unescaped or misquoted absolute path (`d:\EcrioniX-1...`), causing the Windows filesystem to substitute the colon `:` with private-use unicode character `\uf03a` (``), creating empty orphan folders at repository root.
- **Impact:** Clutters directory tree, confuses developers, and risks file creation mistakes.
- **Severity:** High (Repository Hygiene).

---

### Issue 2: Massive Client-Side Data Payloads (2.2 MB Total)
- **Files:**
  - `assets/problems-catalog.js` — **1,475,178 bytes (1.47 MB)**
  - `assets/ecrionix-catalog.json` — **717,472 bytes (717 KB)**
- **Root Cause:** Rather than fetching problem statements on-demand via an API or paginated Firestore query, the entire database of 247 coding problems (including problem statements, diagrams, testbenches, and solutions) is loaded in one monolithic script on every page under `/problems/`.
- **Performance Impact:**
  - On mobile 3G/4G connections, downloading and parsing 1.47 MB of uncompressed JavaScript causes significant Total Blocking Time (TBT) and Largest Contentful Paint (LCP) delays.
- **Severity:** High (Performance & Core Web Vitals).

---

### Issue 3: Plaintext Reference Solutions in Client Code
- **Location:** `assets/problems-catalog.js`
- **Root Cause:** In the problem definition array, each problem object contains:
  ```javascript
  {
    "slug": "wire-passthrough",
    "starterCode": "...",
    "testbenchCode": "...",
    "solution": "module top_module ( input in, output out ); assign out = in; endmodule"
  }
  ```
- **Security / UX Impact:** Any student or interview candidate can inspect `window.PROBLEMS` or search page sources to copy the exact working solution without attempting the problem.
- **Severity:** Medium (Academic Integrity & Evaluation).

---

### Issue 4: Directory & Route Naming Inconsistencies
- **Evidence:**
  - `/rtl-design/` (kebab-case, modern directory, 11 HTML files)
  - `/rtl_design/` (snake_case, older directory, 16 HTML files)
  - `/pd-interview-questions/` vs `/physical-design-interview-questions/`
  - `/labs/` vs `/lab/` vs `/tools/`
- **Impact:** Users and search engines encounter fragmented routes for the same conceptual subject matter.
- **Severity:** Medium (Information Architecture).

---

### Issue 5: Hardcoded Security Credentials & Roles
- **Evidence:**
  - `firestore.rules`:
    ```javascript
    allow read: if request.auth.uid == 'aUH4VdmtHKZQbFqXJqCOcQRNVOG2';
    ```
- **Impact:** Hardcoding a developer's specific Firebase UID into production security rules prevents multi-admin delegation and breaks if the account is rotated.
- **Severity:** High (Security Architecture).

---

### Issue 6: Heavy CSS Specificity & `!important` Cascades
- **Location:** `assets/site-theme.css` and `assets/global-nav.css`
- **Evidence:** Over 45 declarations utilize `!important` to force z-indexes (`z-index: 99999 !important`), background colors (`background-color: var(--nav-bg) !important`), and ad container suppression.
- **Root Cause:** Google Auto Ads dynamically injects `<ins class="adsbygoogle">` wrappers directly into `<nav>` and `<header>` tags on live traffic, breaking navigation layout unless suppressed with high-specificity rules.
- **Severity:** Medium (Maintainability).

---

## 3. Severity Matrix Summary

| Vulnerability / Defect | Location | Severity | Category | Recommended Resolution |
| :--- | :--- | :--- | :--- | :--- |
| Hardcoded Superadmin UID | `firestore.rules` | **HIGH** | Security | Migrate to Custom Claims / RBAC |
| Monolithic 1.47MB Problem Bundle | `assets/problems-catalog.js` | **HIGH** | Performance | Lazy-load problem JSON by slug on demand |
| 16 Unicode Ghost Directories | Repository Root | **HIGH** | Hygiene | Safe cleanup of empty `d...` folders |
| Client-Exposed Problem Solutions | `assets/problems-catalog.js` | **MEDIUM** | Integrity | Store solutions in private backend/worker |
| Kebab vs Snake Directory Duplication | `/rtl-design/` vs `/rtl_design/` | **MEDIUM** | IA / Routing | Standardize on kebab-case with 301 redirects |
| Missing Meta Descriptions (173 pages) | Across legacy articles | **MEDIUM** | SEO | Batch generate targeted descriptions |
| Missing Canonical Tags (132 pages) | Older tutorial pages | **MEDIUM** | SEO | Inject self-referencing canonical links |
| Over-reliance on `!important` CSS | `assets/site-theme.css` | **LOW** | CSS Quality | Refactor component selectors |
