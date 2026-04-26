---
type: index
project: aksara-karir
status: active
owner: mg
created: 2026-04-26
updated: 2026-04-26
tags: [type/index, project/aksara-karir, backlog]
---

# Backlog Index

## p0 — Stabilization (must do before any subscription pitch)

- [p0 — RLS / revoke anon](p0-rls-or-revoke-anon.md) — verify and lock down DB grants
- [p0 — cron reminders](p0-cron-reminders-fix.md) — schedule WA reminder + R2 cleanup crons in Vercel
- [p0 — backups](p0-backups-supabase-r2.md) — enable Supabase PITR and R2 versioning + offsite copy

## p1 — Operational maturity

- [p1 — observability](p1-observability-logging.md) — Sentry / structured logging / uptime monitoring
- [p1 — R2 GC](p1-r2-garbage-collection.md) — orphan + expired blob sweeper
- [p1 — admin accounts](p1-admin-multi-account-audit.md) — per-admin accounts, audit log, role table
- [p1 — staging](p1-staging-environment.md) — Vercel preview / staging branch + DB
- [p1 — billing handover](p1-billing-handover-aksara.md) — pass-through + transfer plan

## p2 — Client-requested features

- [p2 — cert email Resend](p2-cert-email-resend-impl.md) — implement Resend-based certificate delivery
- [p2 — cert templates](p2-cert-template-flexibility.md) — per-course / per-batch certificate templates
- [p2 — B2B dashboard](p2-b2b-corporate-dashboard.md) — unhide and build the enterprise stub
- [p2 — payment gateway](p2-payment-gateway-when-legal-entity.md) — Midtrans / Xendit when Aksara has PT/CV

## p3 — Nice to have

- [p3 — vouchers](p3-discount-voucher-logic.md) — voucher / discount engine
- [p3 — Zoom attendance API](p3-zoom-attendance-api.md) — auto-completion via Zoom API
