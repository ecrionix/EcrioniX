# ECRIONIX DATABASE & APPLICATION SECURITY REMEDIATION PLAN
**Document ID:** `ECRIONIX-SECURITY-PLAN-2026-11`  
**Target:** Firebase Cloud Firestore & Client Security for https://ecrionix.org  
**Status:** Security Analysis & Proposed Remediation (Analysis Only — No Production Changes)  
**Date:** November 2026  

---

## 1. Security Review Scope & Guiding Principles

This security review covers:
1. Firebase Cloud Firestore security rules.
2. Administrative authorization patterns.
3. User data isolation and privacy.
4. Problem submission and testbench evaluation security.
5. In-browser client vulnerability exposure.

**STRICT RULE:** In accordance with project instructions, **zero production database rules or credentials will be altered during this phase**. All recommendations are prepared for testing in the Firebase Local Emulator prior to any production deployment.

---

## 2. Identified Vulnerabilities & Technical Risks

### Vulnerability 1: Hardcoded Superadmin UID String Literal
- **Location:** `firestore.rules` (Matches across `paymentRequests`, `users`, `chats`, `communityPosts`, `dailyChallenges`).
- **Code:**
  ```javascript
  request.auth.uid == 'aUH4VdmtHKZQbFqXJqCOcQRNVOG2'
  ```
- **Risk Analysis:**
  - Hardcoding a personal Firebase UID tightly couples security to a single user identity. If the admin’s account credentials are compromised, rotated, or if multi-admin delegation is required, production rules must be manually edited and re-deployed via Firebase CLI.
  - If the administrator logs in through another authentication provider (e.g. GitHub or different email), all administrative operations across the platform will be rejected.
- **Recommended Remediation:**
  - Transition to **Firebase Custom Auth Claims** (`request.auth.token.admin == true`) set via a privileged Firebase Admin SDK script.
  - Or implement a dynamic RBAC document check:
    ```javascript
    function isAdmin() {
      return request.auth != null && 
        exists(/databases/$(database)/documents/admins/$(request.auth.uid)) &&
        get(/databases/$(database)/documents/admins/$(request.auth.uid)).data.role == 'superadmin';
    }
    ```

---

### Vulnerability 2: Undefined Active Client Collections (Silent Write Denials)
- **Location:** `assets/feedback-widget.js` and `community/index.html`.
- **Finding:** Client scripts execute `db.collection('user_feedback').add(...)` and `db.collection('community_questions').add(...)`. However, neither collection is declared in `firestore.rules`.
- **Risk Analysis:** Under Firestore's default deny model, unauthenticated and authenticated users submitting feedback or questions receive silent `PERMISSION_DENIED` console errors unless an uncommitted rule fragment is active in the cloud project.
- **Recommended Remediation:**
  Add explicit, rate-limited rules:
  ```javascript
  match /user_feedback/{feedbackId} {
    allow create: if request.resource.data.feedbackText is string
                  && request.resource.data.feedbackText.size() <= 2000
                  && request.resource.data.timestamp is timestamp;
    allow read, update, delete: if isAdmin();
  }

  match /community_questions/{questionId} {
    allow read: if true;
    allow create: if request.auth != null 
                  && request.resource.data.authorId == request.auth.uid
                  && request.resource.data.title.size() <= 200;
    allow update, delete: if isAdmin() || (request.auth != null && request.auth.uid == resource.data.authorId);
  }
  ```

---

### Vulnerability 3: Plaintext Coding Problem Solutions in Browser Memory
- **Location:** `assets/problems-catalog.js` (1.47 MB).
- **Finding:** Complete reference Verilog solutions, private test vectors, and expected testbench signals are bundled directly inside the client JavaScript file delivered to all users.
- **Risk Analysis:** Anyone using Chrome DevTools (Console -> `window.PROBLEMS`) can read the exact code required to pass any of the 245 problems. For casual practice, this is a minor issue; for institutional assessments or placement hiring tests, this invalidates scoring integrity.
- **Architectural Reality:** GitHub Pages cannot securely hide source files because all hosted assets are public.
- **Recommended Remediation Strategy (2-Phase Roadmap):**
  - *Phase 1 (Client Obfuscation & Separation):* Strip the `"solution"` key from `assets/problems-catalog.js`. Keep only `slug`, `title`, `description`, `starterCode`, and `testbenchCode`. Solutions can be revealed only upon user request or successful test pass.
  - *Phase 2 (True Serverless Verification):* Deploy a stateless Cloudflare Worker or Firebase Cloud Function to evaluate Verilog code or verify test outputs securely on the server side.

---

## 3. Verification Test Cases for Local Firebase Emulator

Before applying any security rule changes to production, the following test matrix must pass in `@firebase/rules-unit-testing`:

1. **Test 1:** Anonymous user can read public `gate_golf_scores_*` (Expect: PASS).
2. **Test 2:** Anonymous user cannot write to `users` or `paymentRequests` (Expect: DENY).
3. **Test 3:** Authenticated user can read/write only their own user document `users/{uid}` (Expect: PASS).
4. **Test 4:** Authenticated user cannot view or alter another user's `problemAttempts` (Expect: DENY).
5. **Test 5:** Non-admin cannot update `paymentRequests` status to `'approved'` (Expect: DENY).
6. **Test 6:** Verified admin with custom claim can approve `paymentRequests` and delete community posts (Expect: PASS).
