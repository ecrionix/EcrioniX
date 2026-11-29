# ECRIONIX MASTER CONTENT REGISTRY ARCHITECTURE & SPECIFICATION
**Document ID:** `ECRIONIX-REGISTRY-SPEC-2026-11`  
**Target:** Unified Static Content Index for https://ecrionix.org  
**Status:** Architectural Design Complete / Implementation Blueprint  
**Date:** November 2026  

---

## 1. Context & The Need for a Single Source of Truth

Currently, EcrioniX suffers from three disconnected, competing data catalogs:
1. **`assets/ecrionix-catalog.json` (717 KB):** Holds 1,098 records used for `/explore/` search, but lacks prerequisite trees, cross-links to coding problems, and structured module sequencing.
2. **`assets/learning-paths-data.js` (42 KB):** Holds 7 hardcoded learning paths with custom progress-tracking arrays, isolated from the general catalog.
3. **`assets/problems-catalog.js` (1.47 MB):** Holds 245 Verilog problem definitions and solutions, completely disconnected from theory lessons and articles.

Whenever an author adds an article or course, they must update multiple files manually or risk leaving the content orphaned.

---

## 2. Comparison: Current Catalogs vs Unified Content Registry

| Feature | `ecrionix-catalog.json` | `learning-paths-data.js` | `problems-catalog.js` | **Unified Content Registry** |
| :--- | :--- | :--- | :--- | :--- |
| **Total Coverage** | 1,098 pages | 7 paths (79 items) | 245 problems | **All 1,157 pages & tools** |
| **Unique ID Scheme** | Sequential integer (`id: 1`) | String slug (`mod-1`) | String slug (`wire-passthrough`) | **Hierarchical Namespaced ID** (`lrn-sta-m01-l01`) |
| **Prerequisite Tracking** | ❌ None | ❌ None | ❌ None | ✅ Explicit Array of Prerequisite IDs |
| **Problem Cross-Linking** | ❌ None | ❌ None | Self-contained | ✅ Bidirectional (`relatedProblems: ["slug"]`) |
| **Lab/Simulator Linking** | ❌ None | ❌ None | ❌ None | ✅ Bidirectional (`relatedLabs: ["/labs/..."]`) |
| **Multi-Track Inclusion** | ❌ Duplicate record required | ❌ Hardcoded duplicates | ❌ None | ✅ Single canonical record referenced by ID |
| **SEO & Canonical Field**| ❌ None | ❌ None | ❌ None | ✅ Canonical URL, Meta Title, Description |
| **Bundle Architecture** | Monolithic 717 KB JSON | 42 KB JS Script | Monolithic 1.47 MB JS | **Chunked JSON by Discipline + Main Index** |

---

## 3. Unified Content Registry Schema (`assets/content-registry.json`)

```json
{
  "$schema": "https://ecrionix.org/schemas/content-registry-v1.json",
  "version": "1.0.0",
  "generatedAt": "2026-11-29T15:00:00Z",
  "totalItems": 1157,
  "items": [
    {
      "id": "lrn-cdc-gray-pointers",
      "slug": "gray-code-fundamentals",
      "url": "/clock-domain-crossing/gray-code-fundamentals/",
      "title": "Gray Code Pointer Conversion for Multi-Clock FIFOs",
      "pillar": "LEARN",
      "discipline": "Clock Domain Crossing",
      "subcategory": "Asynchronous FIFO Architecture",
      "level": "Intermediate",
      "type": "Lesson",
      "parentTrack": "track-cdc",
      "moduleIndex": 3,
      "lessonIndex": 2,
      "prerequisites": [
        "lrn-dig-binary-arithmetic",
        "lrn-cdc-metastability-intro"
      ],
      "relatedTopics": [
        "lrn-rtl-sync-fifo",
        "lrn-cdc-2ff-synchronizer"
      ],
      "relatedLabs": [
        "/labs/fifo-visualizer/"
      ],
      "relatedProblems": [
        "gray-code-converter",
        "fifo-async"
      ],
      "relatedProjects": [
        "prj-dual-clock-fifo"
      ],
      "seo": {
        "title": "Gray Code Pointers in Asynchronous FIFOs Explained | EcrioniX",
        "metaDescription": "Master Gray code conversion Karnaugh maps, 1-bit Hamming distance, and 2-FF pointer synchronization across asynchronous clock domains in Verilog.",
        "canonical": "https://ecrionix.org/clock-domain-crossing/gray-code-fundamentals/",
        "indexable": true
      }
    }
  ]
}
```

---

## 4. Multi-Track Referencing (Zero HTML Duplication)

To allow an article like *Asynchronous FIFO Architecture* to appear in both:
- **Track 4 (RTL Design)**
- **Track 7 (Clock Domain Crossing)**

We do **not** duplicate the HTML file on disk. Instead, learning track manifests in `assets/learning-paths-data.js` simply reference the canonical ID:

```javascript
const LEARNING_TRACKS = {
  "track-rtl-design": {
    "title": "RTL Design & Datapath Micro-Architecture",
    "modules": [
      {
        "title": "Advanced Memories & Buffer Management",
        "lessons": [
          "lrn-rtl-sync-fifo",
          "lrn-cdc-gray-pointers", // Reference by ID!
          "lrn-rtl-skid-buffers"
        ]
      }
    ]
  },
  "track-cdc": {
    "title": "Clock Domain Crossing Mastery",
    "modules": [
      {
        "title": "Multi-Bit Synchronization Techniques",
        "lessons": [
          "lrn-cdc-2ff-synchronizer",
          "lrn-cdc-gray-pointers", // Shared Reference!
          "lrn-cdc-handshake"
        ]
      }
    ]
  }
};
```

When a user visits `/clock-domain-crossing/gray-code-fundamentals/`, the client-side navigation engine checks the referring track from `localStorage` or URL query param (`?track=rtl-design`), seamlessly highlighting the appropriate course progression without duplicating files or cannibalizing Google search rankings.

---

## 5. Performance Chunking Strategy

To avoid loading a single massive 2.5 MB JSON file on mobile devices, the registry is split into:
1. **`assets/content-index.min.json` (~65 KB):** Lightweight index containing only `id`, `title`, `url`, `pillar`, `discipline`, `level`, and `type` for instant search and global navigation rendering.
2. **Discipline Chunks (Loaded on Demand):**
   - `assets/registry/learn-sta.json` (~28 KB)
   - `assets/registry/learn-cdc.json` (~32 KB)
   - `assets/registry/practice-problems.json` (~120 KB, metadata only without solutions)
   - `assets/registry/explore-chiplets.json` (~18 KB)
