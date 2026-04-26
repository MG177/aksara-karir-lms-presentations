# Aksara Karir — Map of Content (MOC)

**TL;DR:** Aksara Karir is an LMS-oriented web application for mining and geology training in Indonesia, delivered by **Lumen Dev**. The stack is Next.js (App Router), Supabase Auth, PostgreSQL accessed via **TypeORM** (not Supabase client for core domain), Cloudflare R2 for files, **WAHA** for WhatsApp (not Meta Cloud API in current scope), Resend for email, and a certificates/PDF pipeline. End-to-end tests use **Playwright**.

**Outcome:** Learners register, follow schedules, access course materials from a file repository, and receive verifiable certificates (PDF). Operators manage cohorts and content without a payment gateway until the client has a suitable legal entity.

**Scope — in:** Registration and onboarding, scheduling, file repository (R2-backed), certificate generation and download, role-aware access, transactional email, WhatsApp notifications via WAHA where configured.

**Scope — out (current):** Payment gateway integration; Zoom (or other) live attendance as a system of record; public marketing site beyond the app shell—each may appear on the **backlog** as future work.

**Status / health:** **Yellow** — core flows exist; stabilization items remain: scheduled jobs and backup discipline, optional Postgres **RLS** hardening (vs TypeORM-only enforcement today), dedicated **staging** environment, and broader **observability**. Claims of “production hardening complete” are inaccurate until those close.

**Milestones:** Discovery and docs → build against `docs/features/*` → proposal / stakeholder deck alignment → stabilization sprint or retainer (see `docs/backlog/`).
