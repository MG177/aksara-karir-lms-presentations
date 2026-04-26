# Utility (operations & external services)

[Home](../README.md) > Utility

## Purpose

Everything **outside** the core application code paths you usually edit for “frontend + backend + database” **schema**, but that the system still depends on: **external services**, **environment variables** (as a reference index—canonical secrets live in `.env.example` / deployment), **how to run** long-running or side processes, **crons** and webhooks, and **integration configuration** (R2 CORS, WAHA session, Resend, Zoom links storage, etc.).

**Not duplicated here on purpose:** day-to-day local dev commands and Supabase Docker workflow — see [AGENTS.md](../../AGENTS.md).

## What to add

- New third-party or self-hosted integration (e.g. another notification channel).
- New scheduled job or callback URL contract.
- Glossaries of env vars for production/staging (grouped by service).

## Naming (optional)

- `util-*.md` for focused topics, e.g. `util-cron.md`, `util-r2-cors.md`, `util-waha.md`.

## Related

- [Architecture](../architecture/arch-overview.md) — where the app sits relative to these services.
- [Data model / Supabase setup](../data-model/db-supabase-setup.md) — database host and init.
- [Features](../features/) — product-facing behavior and APIs.

## Status

**Index file:** extend this directory with small topic files as integrations grow. Large narrative may start in `../features/` if it is product behavior; keep this folder for **ops and wire-up** detail.
