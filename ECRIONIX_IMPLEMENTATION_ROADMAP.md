# ECRIONIX MASTER RESTRUCTURING IMPLEMENTATION ROADMAP
**Document ID:** `ECRIONIX-ROADMAP-2026-11`  
**Target:** 12-Stage Execution Strategy for https://ecrionix.org  
**Status:** Comprehensive Execution Blueprint (Awaiting Human Approval Before Execution)  
**Date:** November 2026  

---

## 1. Guiding Engineering Principles
1. **Zero Downtime & Zero Broken URLs:** Every legacy route must remain accessible directly or via meta-refresh redirect.
2. **Vanilla Architecture:** Maintain pure HTML5, CSS3, and ES6 JavaScript. No framework migrations.
3. **Staged Independence:** Each of the 12 stages must be independently verifiable and reversible without breaking unrelated platform features.
4. **Content Accessibility:** All educational resources remain 100% free with intact Google AdSense and EthicalAds monetization.

---

## 2. The 12-Stage Master Execution Matrix

```
[ Stage 1: Verification & Mapping ] ────► [ Stage 2: Unified Registry ] ────► [ Stage 3: Global Nav & Home ]
                                                                                         │
┌────────────────────────────────────────────────────────────────────────────────────────┘
▼
[ Stage 4: 17 Discipline Hubs ] ────► [ Stage 5: Template Rollout ] ────► [ Stage 6: Duplicate Consolidate ]
                                                                                         │
┌────────────────────────────────────────────────────────────────────────────────────────┘
▼
[ Stage 7: Labs & Projects Link ] ────► [ Stage 8: SEO & Sitemap ] ────► [ Stage 9: Performance Chunking ]
                                                                                         │
┌────────────────────────────────────────────────────────────────────────────────────────┘
▼
[ Stage 10: Security Testing ] ────► [ Stage 11: Regression Suite ] ────► [ Stage 12: Production Signoff ]
```

---

### STAGE 1: Audit Verification & Master Route Mapping
- **Scope:** Complete verification of all 1,157 HTML pages, 332 tools, and 245 problems. Establish baseline Git snapshot.
- **Files Affected:** `ECRIONIX_VERIFIED_ARCHITECTURE.md`, `ECRIONIX_URL_MIGRATION_MATRIX.csv`.
- **Expected Outcome:** Single authoritative route table linking every physical file to its 5-pillar parent.
- **Risks:** Misclassifying specialized tools or omitting sub-pages.
- **Test Cases:** Automated Python assertion ensuring all 1,157 files exist in the matrix.
- **Rollback Procedure:** Git commit revert to pre-audit tag.

---

### STAGE 2: Unified Content Registry Architecture
- **Scope:** Construct `assets/content-registry.json` and generate lightweight `assets/content-index.min.json`.
- **Files Affected:** `assets/content-registry.json`, `assets/explorer-app.js`.
- **Expected Outcome:** Single data source of truth replacing fragmented catalogs without touching HTML files.
- **Risks:** Breaking search functionality in `/explore/`.
- **Test Cases:** Search query tests for "CDC", "STA", "RISC-V", "UCIe" returning accurate counts.
- **Rollback:** Restore original `assets/ecrionix-catalog.json`.

---

### STAGE 3: Homepage & Global Five-Pillar Navigation
- **Scope:** Upgrade `index.html`, `assets/global-nav.js`, and `assets/global-nav.css`.
- **Files Affected:** `index.html`, `assets/global-nav.js`, `assets/global-nav.css`, `assets/site-theme.css`.
- **Expected Outcome:** Five clean mega-menus (Learn, Practice, Build, Explore, Resources), resolved 1024px-1280px collision, and "Start from Zero" beginner onboarding hero.
- **Risks:** CSS bleed or mega-menu visual overflow.
- **Test Cases:** Playwright desktop and mobile browser tests across Light and Dark themes.
- **Rollback:** `git checkout assets/global-nav.* index.html`.

---

### STAGE 4: The 17 Discipline Landing Pages (Pillar 1)
- **Scope:** Build or standardize the 17 core discipline hub pages under `/discipline/`.
- **Files Affected:** `/digital-electronics/`, `/verilog/`, `/systemverilog/`, `/rtl-design/`, `/sta/`, `/clock-domain-crossing/`, `/physical-design/`, `/dft/`, `/verification/`, etc.
- **Expected Outcome:** Standardized Template A landing pages showing prerequisites, structured syllabus accordions, related interactive labs, and interview question links.
- **Risks:** Missing prerequisites or broken lesson anchor links.
- **Test Cases:** Validate every syllabus link resolves to a valid status 200 lesson.
- **Rollback:** Retain backup copy of existing discipline index files.

---

### STAGE 5: Course & Lesson Template Standardization
- **Scope:** Standardize lesson templates using Template C (Breadcrumbs, Main column, Right sidebar syllabus tracker, Prev/Next footer buttons).
- **Files Affected:** Sub-lessons across `/sta/`, `/clock-domain-crossing/`, `/rtl-design/`.
- **Expected Outcome:** Unified reading experience modeled after the `/sta/` reference standard.
- **Risks:** Ad injection overlapping lesson text.
- **Test Cases:** Verify sticky sidebar collapsing smoothly below 768px; verify ad container bounds.
- **Rollback:** Roll back lesson template batch by directory.

---

### STAGE 6: Duplicate Content Consolidation & Cross-Linking
- **Scope:** Implement the migration matrix for the 8 priority duplicate clusters (CDC, STA, FIFO, AI Chips, RISC-V, etc.).
- **Files Affected:** 8 authoritative hubs and their associated sub-lessons.
- **Expected Outcome:** Clear designated Pillar authorities with contextual cross-links; zero duplicated code; preservation of all existing URLs.
- **Risks:** Decreasing search ranking if internal links are removed too abruptly.
- **Test Cases:** Crawl verification ensuring zero 404 errors; canonical validation on all sub-lessons.
- **Rollback:** Revert content link changes via Git commit history.

---

### STAGE 7: Labs, Simulators & Projects Deep Integration
- **Scope:** Integrate all 332 interactive tools and guided projects into their respective theory lessons.
- **Files Affected:** `/labs/`, `/tools/`, `/problems/`, `/fpga-from-scratch/`, `/riscv-from-scratch/`.
- **Expected Outcome:** Seamless bidirectional flow: Theory lessons launch interactive labs; labs provide back-links to theory chapters.
- **Risks:** Canvas coordinate distortion when embedded inside tabbed components.
- **Test Cases:** Interactive smoke test of Three.js 3D Chip Explorer, MOSFET Explorer, and FIFO Visualizer.
- **Rollback:** Revert lab embed markup.

---

### STAGE 8: SEO, Sitemap Update & Internal Linking Repair
- **Scope:** Add the 155 missing indexable pages to `sitemap.xml`; inject missing meta descriptions (173 pages) and canonicals (135 pages); connect the 182 orphan pages.
- **Files Affected:** `sitemap.xml`, `<head>` tags of targeted HTML files.
- **Expected Outcome:** 100% canonical and meta description coverage; elimination of crawl traps.
- **Risks:** Submitting private or incomplete pages to sitemap.
- **Test Cases:** XML sitemap syntax validator; link crawler checking for 0 orphan pages.
- **Rollback:** Restore previous `sitemap.xml`.

---

### STAGE 9: Performance Optimization & Data Chunking
- **Scope:** Split `assets/problems-catalog.js` (1.47 MB) and `assets/ecrionix-catalog.json` (717 KB) into on-demand JSON chunks.
- **Files Affected:** `assets/problem-page.js`, `assets/problems-catalog.js`, `assets/explorer-app.js`.
- **Expected Outcome:** Mobile initial payload reduced from 2.2 MB to < 100 KB, boosting Lighthouse performance scores above 90.
- **Risks:** Async fetch race condition when loading problem testbench code.
- **Test Cases:** Load `/problems/wire-passthrough/` on simulated 3G network; verify judge evaluates code correctly.
- **Rollback:** Revert to synchronous bundle loading.

---

### STAGE 10: Security Remediation (Emulator Testing)
- **Scope:** Test RBAC dynamic admin lookup and explicit rules for `user_feedback` in Firebase Local Emulator.
- **Files Affected:** `firestore.rules`.
- **Expected Outcome:** Tested security rules eliminating hardcoded superadmin UID string literals.
- **Risks:** Accidental write blockage if rule assertions fail.
- **Test Cases:** `@firebase/rules-unit-testing` passing all 6 authorization test scenarios.
- **Rollback:** Keep production `firestore.rules` active until fully signed off.

---

### STAGE 11: Complete Automated Regression Suite
- **Scope:** Full-site automated regression test suite across desktop, tablet, and mobile browsers.
- **Testing Checklist:**
  - 100% of all 1,157 URLs return HTTP 200.
  - Zero broken images, SVG diagrams, or Three.js WebGL runtime errors.
  - Dark and Light mode theme switching works instantly without flicker.
  - Problem judge evaluates and grades Verilog solutions accurately.
  - Google Analytics 4 and EthicalAds tags fire correctly without layout shift.
- **Outcome:** Comprehensive QA certification report.

---

### STAGE 12: Production Release Preparation & Signoff
- **Scope:** Final human review, documentation tagging, and production git tag release.
- **Deliverables:** Verified release notes, Git changelog, and live monitoring schedule.
- **Final Signoff:** Human Architect and Administrator approval required before merging to production.
