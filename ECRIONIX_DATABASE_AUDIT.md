# ECRIONIX FORENSIC AUDIT — DATABASE & BACKEND ARCHITECTURE
**Document ID:** `ECRIONIX-DB-AUDIT-2026-11`  
**Target:** https://ecrionix.org  
**Environment:** Client-Side Static Architecture + Google Firebase BaaS  
**Audit Status:** READ-ONLY / Analysis Complete  
**Date:** November 2026  

---

## 1. Executive Database Summary

EcrioniX does not use a traditional relational SQL database (e.g., PostgreSQL, MySQL) or a dedicated self-hosted server-side backend (Node.js/Django/Rails). Instead, it employs a **Serverless Backend-as-a-Service (BaaS)** architecture powered entirely by **Google Cloud Firebase**:
- **Authentication:** Firebase Authentication (Email/Password, Google OAuth).
- **Primary Database:** Google Cloud Firestore (Document-oriented NoSQL).
- **File & Blob Storage:** Firebase Cloud Storage (`ecrionix.firebasestorage.app`).
- **Static Content Storage:** Large static JavaScript & JSON catalogs (`ecrionix-catalog.json`, `problems-catalog.js`, `posts.json`).
- **Hosting / CDN:** GitHub Pages (`CNAME: ecrionix.org`) combined with Firebase Hosting hooks.

---

## 2. Firebase Configuration & Project Identifiers

The production Firebase configuration is loaded client-side across 130 files (including `/admin/index.html`, `/premium-course/index.html`, `/problems/index.html`, `/institution/index.html`, etc.):

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyCP8IvAhIpjVTSTgfAu7xTbTryWjwlI_h4",
  authDomain: "ecrionix.firebaseapp.com",
  projectId: "ecrionix",
  storageBucket: "ecrionix.firebasestorage.app",
  messagingSenderId: "859295895664",
  appId: "1:859295895664:web:893f744ee8ad871f9464b5"
};
```

---

## 3. Firestore Collections Schema & Data Model

From our deep scan of `firestore.rules` and the 130 client scripts, here is the complete active Firestore schema:

| Collection Name | Document ID Pattern | Schema / Key Fields | Read Access | Write / Update Access |
| :--- | :--- | :--- | :--- | :--- |
| `users` | `{uid}` | `uid`, `email`, `displayName`, `approvedCourses` (Array), `completedProblems` (Array), `createdAt`, `lastLogin`, `theme` | Self (`request.auth.uid == uid`) or Hardcoded Admin | Self (create/update) or Admin (delete) |
| `admins` | `{uid}` | `role: 'superadmin'`, `grantedAt` | Self (`uid == request.auth.uid`) | Self (admin only) |
| `paymentRequests` | Auto-generated ID | `userId`, `courseId`, `amount`, `status` (`'pending'`, `'approved'`, `'rejected'`), `utrNumber`, `proofUrl`, `createdAt` | Self (`resource.data.userId`) or Admin | Authenticated user creates own request; Admin updates status |
| `chats/{chatUserId}/messages` | Subcollection under `{chatUserId}` | `senderId`, `text`, `timestamp`, `isAdmin` | Self (`request.auth.uid == chatUserId`) or Admin | Self or Admin |
| `communityPosts` | `{postId}` | `authorId`, `title`, `content`, `likes` (Array), `dislikes` (Array), `pollVotes`, `createdAt` | Authenticated users with `approvedCourses.size() > 0` or Admin | Authenticated users with approved courses; voters can update reaction keys |
| `dailyChallenges/{challengeId}` | `{challengeId}` | `title`, `problemSlug`, `date`, `hints`, `difficulty` | Public (any signed-in user) | Admin only |
| `dailyChallenges/{id}/comments` | `{commentId}` | `authorId`, `authorName`, `comment`, `likes`, `createdAt` | Any signed-in user | Author creates; author/admin updates reactions |
| `leaderboard` | `{uid}` | `uid`, `displayName`, `solvedCount`, `score`, `lastSolvedAt` | Any signed-in user | Self update (`request.auth.uid == uid`) |
| `problemAttempts` | `{uid}_{slug}` | `uid`, `slug`, `code`, `status` (`'AC'`, `'WA'`), `testcasesPassed`, `timestamp` | Get allowed for self (`resource.data.uid == uid`); List denied | Self creates/updates own attempt |
| `gate_golf_scores_popcount8` | `{uid}` | `uid`, `score` (integer, gates used), `timestamp` | Public read (`true`) | Authenticated self (`uid == request.auth.uid`) |
| `gate_golf_comments_popcount8` | Auto ID | `uid`, `comment`, `timestamp` | Public read (`true`) | Authenticated user |
| `gate_golf_scores_share_mult8` | `{uid}` | `uid`, `score`, `timestamp` | Public read (`true`) | Authenticated self |
| `gate_golf_comments_share_mult8` | Auto ID | `uid`, `comment`, `timestamp` | Public read (`true`) | Authenticated user |
| `user_feedback` | Auto ID | `pageUrl`, `sentiment`, `feedbackText`, `userAgent`, `timestamp` | *Missing rule in firestore.rules* | Written from `assets/feedback-widget.js` |
| `community_questions` | Auto ID | `title`, `body`, `author`, `tags`, `timestamp` | *Missing rule in firestore.rules* | Written from `/community/index.html` |

---

## 4. Static & File-Based Data Stores

In addition to Cloud Firestore, substantial application data is served through client-side files:
1. **`assets/ecrionix-catalog.json` (717 KB):**
   - Contains **1,098 catalog records**.
   - Fields: `id`, `title`, `url`, `category`, `subcategory`, `type`, `difficulty`, `desc`, `tags`.
   - Used by `/explore/` search engine and filter UI.
2. **`assets/problems-catalog.js` (1.47 MB):**
   - Contains **247 Verilog coding problem specifications**.
   - Fields: `slug`, `title`, `difficulty`, `category`, `track`, `description`, `testbenchCode`, `starterCode`, `solution`.
3. **`assets/learning-paths-data.js` (42 KB):**
   - Contains structured curriculums for 7 learning tracks.
4. **`posts.json` (612 B):**
   - Legacy blog/news metadata array containing 3 sample records.

---

## 5. Security & Architectural Risk Findings

### 5.1. Critical Hardcoded Admin UID
In `firestore.rules`, administrative authorization relies on a hardcoded string literal:
```javascript
request.auth.uid == 'aUH4VdmtHKZQbFqXJqCOcQRNVOG2'
```
- **Architectural Risk:** If the administrator changes Google accounts or recreates their profile, administrative access across `/admin/`, `paymentRequests`, `communityPosts`, and `dailyChallenges` is severed until the rules file is re-deployed via Firebase CLI.
- **Recommendation:** Migrate to Firebase Custom Auth Claims (`request.auth.token.admin == true`) or an RBAC document lookup in `/admins/$(request.auth.uid)`.

### 5.2. Missing Rules for Active Client Collections
Client scripts in `assets/feedback-widget.js` and `/community/index.html` attempt to write to `user_feedback` and `community_questions`. Because these collections are not declared in `firestore.rules`, Firestore's default deny policy rejects client write requests in production unless an admin or test-mode catch-all is active on the Firebase project.

### 5.3. Plaintext Problem Solutions in Client-Side JS
In `assets/problems-catalog.js` (1.47 MB), full Verilog testbenches, reference solutions, and test vector inputs are bundled directly into the client-side JavaScript file downloaded by the browser. Anyone opening Chrome DevTools can read the exact solutions to all 247 problems.
