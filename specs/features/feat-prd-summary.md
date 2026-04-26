# LMS — PRD summary

## Purpose

Web LMS for running cohort-based training: one place for **accounts**, **live and async sessions**, **curated materials**, and **proof of completion** (certificates).

## Personas

| Persona | Goal |
|--------|------|
| **Student learner** | Join scheduled sessions on time, find materials for their group, finish enrollment steps once. |
| **Professional learner** | Same as student learner, with expectation of self-serve access and clear session boundaries (join windows, reminders). |
| **Administrator** | Configure cohorts, groups, sessions, and materials; see who enrolled and attended; export operational views; issue and audit certificates. |

## Feature pillars (in scope)

1. **Registration** — sign up once, complete payment (if required), enroll in a cohort; admin visibility into enrollment state.
2. **Schedule** — published sessions with join rules and reminders so learners show up at the right time.
3. **File repository** — course materials grouped by **Group** (cohort slice), with time-bounded access where policy requires it.
4. **Certificates** — PDF certificates per completion rules, with **QR verification** for third parties.

## Non-functional requirements (high level)

- **Authentication**: accounts and protected learner/admin surfaces (Supabase Auth–backed in implementation).
- **Reliability**: schedule and reminder paths should degrade gracefully if a notification provider is temporarily unavailable; core read paths for materials and schedule remain available when configured.
- **Auditability**: administrators can reconcile enrollment, session access, and certificate issuance from exports and verification records.
- **Privacy**: learner data scoped by cohort; material URLs are short-lived where presigned access is used.

## Out of scope (for this PRD set)

- Billing provider beyond “payment recorded / enrollment unlocked” handoff.
- Custom mobile native apps (responsive web only).
- Arbitrary third-party LMS content importers not described in feature specs.

## Verification & QA (high level)

- Happy-path coverage spans **registration → schedule (join rules + reminders) → repository download with expiry → certificate verification**.
- **Administrator** workflows that change learner-visible state (enrollment, file visibility, certificate issuance) should leave **audit-friendly** records or exports as described in the pillar specs and `api-overview.md`.
