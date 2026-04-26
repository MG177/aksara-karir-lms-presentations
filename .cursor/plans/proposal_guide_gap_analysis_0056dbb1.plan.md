---
name: Proposal Guide Gap Analysis
overview: Map the proposal guide sections (A–K) to the current WIWOKDETOK proposal site, identify missing content, and propose new sections/layouts that fit the existing design system.
todos: []
isProject: false
---

# Proposal Guide Gap Analysis & Implementation Plan

## Current vs Proposal Guide Mapping

```mermaid
flowchart TB
    subgraph covered [Covered Sections]
        A[Title Page]
        B1[Background: Problem]
        B2[Background: Comparison]
        C1[Objectives]
        C2[Solutions]
        D[Website Boundaries]
        E[Features & Uniqueness]
        F[Technology]
        G[Implementation & Testing]
        H[Design Assets]
        I1[Attachments]
        I2[GitHub Repo]
        J[Demo Video Placeholder]
    end

    subgraph gaps [Gaps to Address]
        B3[Impact of Website]
        C3[Benefits]
        F2[API/Integrations]
        G2[Feedback Methods]
        H2[Wireframe/User Flow]
    end
```



---

## Section-by-Section Analysis

### A. Title Page — **COMPLETE**

[HeroSection.tsx](components/HeroSection.tsx) covers all requirements:

- Website title: "The Talk & The Walk" / WIWOKDETOK
- Team members: Meilyan Siwy, Oxilia Kosegeran
- Institution: Klabat University
- Category: Web App

---

### B. Background — **PARTIAL**


| Subsection                       | Status      | Current Location                                    |
| -------------------------------- | ----------- | --------------------------------------------------- |
| Main Problem                     | OK          | [ProblemSection.tsx](components/ProblemSection.tsx) |
| Urgency                          | OK          | ProblemSection intro                                |
| Comparison with Similar Websites | OK          | ProblemSection competitor table                     |
| **Impact of the Website**        | **MISSING** | —                                                   |


**Gap:** No explicit "Impact of the Website" — expected positive changes for users/community (e.g., increased accountability, citizen empowerment, environmental transparency).

**Fix:** Add an "Impact" subsection to ProblemSection or create a short `ImpactSection` with bullet points (user trust, policy pressure, community verification, legal empowerment).

---

### C. Objectives, Benefits, Solutions — **PARTIAL**


| Subsection   | Status      | Current Location                                                 |
| ------------ | ----------- | ---------------------------------------------------------------- |
| Objectives   | OK          | [SolutionsSection.tsx](components/SolutionsSection.tsx)          |
| **Benefits** | **MISSING** | —                                                                |
| Solutions    | OK          | SolutionsSection (Talk Ledger, Bang Jaga, Walk-o-Meter, Profile) |


**Gap:** No explicit "Benefits" for users, institutions, community.

**Fix:** Add a "Benefits" block to SolutionsSection (or a small grid) — e.g. "For citizens: verify promises locally", "For institutions: data-driven oversight", "For community: collective evidence".

---

### D. Website Boundaries — **COMPLETE**

[ScopeSection.tsx](components/ScopeSection.tsx) covers Primary Users, Core Functions, Limitations, Supported Platforms (Desktop, Mobile).

---

### E. Website Features & Uniqueness — **COMPLETE**

SolutionsSection + [UniquenessSection.tsx](components/UniquenessSection.tsx) cover Key Features, Uniqueness, Innovation (Walk-o-Meter score, RAG, 7 levels).

---

### F. Technology — **PARTIAL**


| Subsection                        | Status   | Current Location                                        |
| --------------------------------- | -------- | ------------------------------------------------------- |
| Frontend                          | OK       | [TechStackSection.tsx](components/TechStackSection.tsx) |
| Backend                           | OK       | TechStackSection                                        |
| Database                          | OK       | TechStackSection                                        |
| **API / Additional Integrations** | **WEAK** | MapLibre, Resend listed but not as "API"                |


**Gap:** Proposal requires explicit "API name, functions, and data used" for third-party services.

**Fix:** Add an "API & Integrations" subsection to TechStackSection: MapLibre (map tiles, GeoJSON), Google Gemini (chat, embeddings), Resend (email), OpenStreetMap (tiles), Supabase REST/Realtime.

---

### G. Implementation & Testing — **PARTIAL**


| Subsection                      | Status      | Current Location                                    |
| ------------------------------- | ----------- | --------------------------------------------------- |
| Website testing process         | OK          | [TestingSection.tsx](components/TestingSection.tsx) |
| **Feedback collection methods** | **MISSING** | —                                                   |


**Gap:** Proposal asks for "questionnaires, user testing, internal evaluation, bug reporting".

**Fix:** Add a small "Feedback Methods" block to TestingSection: e.g. in-app feedback, bug reports, user testing sessions, internal QA.

---

### H. Mockup Website — **PARTIAL**


| Subsection    | Status      | Current Location                                                        |
| ------------- | ----------- | ----------------------------------------------------------------------- |
| Mockup UI/UX  | OK          | [DesignAssetsSection.tsx](components/DesignAssetsSection.tsx) — imagery |
| **Wireframe** | **MISSING** | —                                                                       |
| **User Flow** | **MISSING** | —                                                                       |


**Gap:** Proposal requires wireframe and user flow. DesignAssetsSection has hero/environmental images, not wireframes or flows.

**Fix:** Add a subsection to DesignAssetsSection (or new `WireframeSection`): wireframe images + user flow diagram (e.g. Mermaid or image: Guest → Browse → Auth → Vote/Report → Bang Jaga → Share to Map).

---

### I. Attachment — **PARTIAL**


| Subsection                                | Status      | Current Location                                            |
| ----------------------------------------- | ----------- | ----------------------------------------------------------- |
| PRD / docs                                | OK          | [AttachmentsSection.tsx](components/AttachmentsSection.tsx) |
| Research results, survey data, references | **MISSING** | —                                                           |


**Gap:** Proposal asks for "research results, survey data, references" as supporting documents.

**Fix:** Add a third card in AttachmentsSection: "Research & References" — link to PDF or list (survey data, citations, prior art).

---

### J. Github Repository — **COMPLETE**

AttachmentsSection has "Source Repository" card. README exists (generic AI Studio template — consider updating for proposal).

---

### K. Demo Video — **PLACEHOLDER**

[DemoSection.tsx](components/DemoSection.tsx) has a play button placeholder. No actual video embed or MP4 link.

**Fix:** Add `src` prop or `href` to DemoSection for real MP4 when available; ensure filename follows `TeamName_WebDev_Demo_2026.mp4`.

---

## Recommended New/Modified Components


| Component               | Action | Content                                                            |
| ----------------------- | ------ | ------------------------------------------------------------------ |
| **ProblemSection**      | Extend | Add "Impact of the Website" subsection (4–6 bullet points)         |
| **SolutionsSection**    | Extend | Add "Benefits" grid (users / institutions / community)             |
| **TechStackSection**    | Extend | Add "API & Integrations" card with service, function, data         |
| **TestingSection**      | Extend | Add "Feedback Methods" (questionnaires, user testing, bug reports) |
| **DesignAssetsSection** | Extend | Add Wireframe + User Flow subsection (images or Mermaid)           |
| **AttachmentsSection**  | Extend | Add "Research & References" card                                   |
| **DemoSection**         | Modify | Support real video URL; keep placeholder until MP4 ready           |


---

## Design Consistency

All changes should reuse existing patterns:

- `font-display`, `font-mono`, `text-success`, `text-ink-muted`
- `border-border`, `bg-surface`, `bg-success/10`
- Motion `whileInView` animations
- Grid/card layouts from ScopeSection, TechStackSection
- Icons from `lucide-react`

---

## Summary: What's Missing

1. **Impact of the Website** — explicit positive outcomes for users/community
2. **Benefits** — for users, institutions, community
3. **API / Integrations** — third-party services with functions and data
4. **Feedback collection methods** — questionnaires, user testing, bug reporting
5. **Wireframe & User Flow** — design artifacts in DesignAssetsSection
6. **Research & References** — supporting documents in AttachmentsSection
7. **Demo video** — real MP4 embed (when file exists)

