---
type: moc
status: active
area: lumendev
project: aksara-karir
owner: mg
created: 2026-04-26
updated: 2026-04-26
tags: [project, area/lumendev, aksara-karir, type/moc]
---

# Aksara Karir (LMS)

> **Links:** Uses relative Markdown (`.md`) paths so navigation works in GitHub, the IDE, and **Obsidian**—as long as you keep this folder tree intact. For vault use, place it at `Projects/aksara-karir/` (same layout as this repo). The [LumenDev](../../Areas/LumenDev.md) link assumes `Areas/` is a sibling of `Projects/` (PARA); if your vault differs, use Obsidian’s quick switcher to open that note.

## TL;DR

LMS for **Aksara Karir** (online mining/geology training, Indonesia) delivered by Lumen Dev as a one-time project; MVP shipped, currently in unmaintained "done" state. Next milestone: **stabilization sprint + subscription proposal** so we can take over operational ownership before incidents grow.

## Outcome

- Problem: client ran courses via Zoom + WhatsApp + spreadsheets; needed a web LMS for registration, schedule, files, certificates.
- Desired outcome: stable platform we maintain under a paid retainer, with B2B and Zoom-API attendance as future upsells.
- Success metric: zero P0 incidents/month after stabilization, signed retainer ≥ 750k IDR/mo, billing handover off personal credit card.
- Scope (in): Next.js LMS app, Supabase, Cloudflare R2, WAHA, certificates.
- Scope (out): client's Zoom attendance system, marketing site, payment gateway (until client has legal entity).

## Status

- Current phase: post-MVP, awaiting stabilization sprint.
- Next milestone: prod security audit (anon grants) → red-flag triage → subscription pitch.
- Target date: 2026-05 (audit + pitch); stabilization through 2026-06.
- Health: yellow — works in prod but several latent risks (no backups, no monitoring, crons not running, single shared admin, single ops owner).

## Quick Links

- Project context (hub): [context/index.md](context/index.md)
- Technical docs (this tree): [README.md](README.md)
- Decisions: [decisions/index.md](decisions/index.md)
- Backlog: [backlog/index.md](backlog/index.md)
- Runbooks: [runbooks/index.md](runbooks/index.md)
- Changelog: [changelog/index.md](changelog/index.md)
- Area: [LumenDev](../../Areas/LumenDev.md)

## Project folders (what goes where)

| Folder | Use for | Do not use for |
| --- | --- | --- |
| **`context/`** | Client, commercial, onboarding, handover, short vault-side system summary; hub **`context/index.md`**. | Technical specs duplicated from the repo — link to **`README.md`** (technical index) instead. |
| **`architecture/`**, **`data-model/`**, **`features/`**, etc. | Technical / product docs with the codebase (architecture, data model, APIs, tests). Hub **`README.md`**. | Client-only narrative — prefer `context/`; choice records → `decisions/`; tasks → `backlog/`. |
| **`decisions/`** | ADRs and dated “we chose X” records. | Operator procedures or task lists. |
| **`runbooks/`** | Repeatable ops procedures. | Product requirements or ADR rationale. |
| **`backlog/`** | Prioritized work and owners. | Long-form reference docs. |
| **`meetings/`** | Meeting-specific notes. | Evergreen architecture writeups. |
| **`changelog/`** | Dated narrative of what changed in the vault or project story. | Git history by default. |
| **`archive/`** | Superseded notes. | Active work. |

**One-line test:** if every open task and meeting disappeared, would this note still help someone understand the project? If yes → **`context/`** or technical folders under this tree; choice records → **`decisions/`**; “when X happens, do Y” → **`runbooks/`**.

## Open Decisions

- [RLS or revoke anon (ADR)](decisions/adr-2026-04-26-rls-vs-typeorm-only.md) — RLS or revoke anon and standardize on TypeORM-only access?
- [Subscription pricing (ADR)](decisions/adr-2026-04-26-subscription-pricing-model.md) — Tiered retainer vs revenue share vs per-student.
- [Billing handover (ADR)](decisions/adr-2026-04-26-billing-handover.md) — Move infra accounts off personal credit card?

## Active Backlog

- [p0 — RLS / revoke anon](backlog/p0-rls-or-revoke-anon.md) — p0 — mg
- [p0 — cron reminders](backlog/p0-cron-reminders-fix.md) — p0 — mg
- [p0 — backups](backlog/p0-backups-supabase-r2.md) — p0 — mg
- [p1 — observability](backlog/p1-observability-logging.md) — p1 — mg
- [p1 — R2 GC](backlog/p1-r2-garbage-collection.md) — p1 — mg
- [p1 — admin accounts](backlog/p1-admin-multi-account-audit.md) — p1 — mg
- [p1 — staging](backlog/p1-staging-environment.md) — p1 — mg
- [p1 — billing handover](backlog/p1-billing-handover-aksara.md) — p1 — mg
- [p2 — cert email Resend](backlog/p2-cert-email-resend-impl.md) — p2 — mg
- [p2 — cert templates](backlog/p2-cert-template-flexibility.md) — p2 — mg
- [p2 — B2B dashboard](backlog/p2-b2b-corporate-dashboard.md) — p2 — mg
- [p2 — payment gateway](backlog/p2-payment-gateway-when-legal-entity.md) — p2 — mg
- [p3 — vouchers](backlog/p3-discount-voucher-logic.md) — p3 — mg
- [p3 — Zoom attendance API](backlog/p3-zoom-attendance-api.md) — p3 — mg

## Recent Changes

- 2026-04-26 — [Onboarding knowledge capture](changelog/2026-04-26-onboarding-knowledge-capture.md) — captured client, stack, ops, and risk knowledge into vault.

## Risks & Blockers

- Risk: WAHA session drops silently (unofficial WhatsApp) | Impact: scheduled reminders fail, possible WA number ban | Mitigation: see [runbook — WAHA restart](runbooks/runbook-waha-session-restart.md); long-term migrate to Meta Cloud API or add email fallback | Owner: mg
- Risk: anon role may have over-broad grants on prod (no RLS) | Impact: PII / payment proof URLs publicly readable | Mitigation: run grants audit, revoke or apply RLS — see [ADR — RLS vs TypeORM](decisions/adr-2026-04-26-rls-vs-typeorm-only.md) | Owner: mg
- Risk: no backups (Supabase + R2) | Impact: total data loss on corruption / accidental drop | Mitigation: enable Supabase PITR, R2 lifecycle + offsite copy | Owner: mg
- Risk: all infra billed on personal credit card | Impact: dependency on individual; client cannot operate if Lumen withdraws | Mitigation: billing handover plan, see [ADR — billing handover](decisions/adr-2026-04-26-billing-handover.md) | Owner: mg
- Risk: cron reminders not scheduled in Vercel | Impact: 1-hour-before WhatsApp class reminder silently disabled | Mitigation: schedule via Vercel Cron or Supabase scheduled function | Owner: mg
- Risk: single shared admin login | Impact: no audit trail, no per-user revoke | Mitigation: per-admin Supabase users + role table | Owner: mg
- Risk: bus factor of one (mg) for prod access | Impact: outage risk if owner unavailable | Mitigation: shared 1Password vault with co-dev (friend), documented runbooks | Owner: mg

## Next Actions

- Run anon-grants audit on prod Supabase — mg — due 2026-05-03
- Schedule cron reminders + cleanup-expired in Vercel — mg — due 2026-05-03
- Enable Supabase PITR + R2 versioning/lifecycle — mg — due 2026-05-10
- Draft subscription proposal (Indonesian + English) — mg — due 2026-05-10
- Send proposal + stabilization quote to Aksara Karir — mg — due 2026-05-17

## Related

- [LumenDev](../../Areas/LumenDev.md)
- App repo (local): `~/Project/aksara-karir-lms`
- Technical docs (Git submodule): [README.md](README.md) — [https://github.com/MG177/aksara-karir-lms-docs](https://github.com/MG177/aksara-karir-lms-docs)
- Initial PRD (Notion): [https://www.notion.so/2e8bdcdd44cd80a496ebfa0f467cf493](https://www.notion.so/2e8bdcdd44cd80a496ebfa0f467cf493)

