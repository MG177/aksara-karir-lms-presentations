# Supabase database setup

[Home](../README.md) > [Data model](./README.md) > Supabase setup

## Default development

**Hosted Supabase is the expected default:** one project at [supabase.com](https://supabase.com), with app env vars and `DATABASE_URL` all taken from that project. You do not need Docker or the `supabase/` folder on your machine for this path.

[AGENTS.md](../../AGENTS.md) describes the full agent/dev workflow, including the optional local Docker (legacy) stack.

## Quick steps

1. **Create a Supabase project** at [supabase.com](https://supabase.com) (Dashboard → New project).
2. **Get the connection string:** Project Settings → Database → Connection string → **URI**. Copy it and replace `[YOUR-PASSWORD]` with the database password (from the same page or from the initial project creation).
3. **Run the schema:** In the Supabase Dashboard, open **SQL Editor** → New query. Paste the contents of `scripts/supabase-init.sql` and run it.
4. **Configure the app:** In the project root, copy `.env.example` to `.env` and set the variables in [Environment variables](#environment-variables) (all from the **same** project).

After that, the app’s TypeORM `getDataSource()` will use this database; no `synchronize` is used, so schema changes are done via SQL. Apply follow-on changes to the **hosted** database using whichever workflow your team uses (SQL Editor, `psql` with `DATABASE_URL`, `scripts/`, or Supabase CLI against the remote).

## Environment variables

Set these in `.env` (see [.env.example](../../.env.example)). Copy each value from **one** Supabase project so you never mix API and database endpoints.

| Variable | Source (Dashboard) |
| -------- | ------------------ |
| `NEXT_PUBLIC_SUPABASE_URL` | Project Settings → API → **Project URL** (e.g. `https://PROJECT_REF.supabase.co`) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project Settings → API → **anon public** key |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API → **service_role** key (server-side only; keep secret) |
| `DATABASE_URL` | Project Settings → Database → Connection string → **URI** (use the password you set; add `?sslmode=require` if your client or pooler requires it) |

`DATABASE_URL` is used by TypeORM, export scripts, and any direct Postgres tool.

## Optional: `supabase/` directory (legacy local CLI)

The [supabase/](../../supabase/) folder in this repo is an **optional** track for running **Supabase CLI + Docker** locally: `config.toml`, `migrations/`, and `seed.sql` for `npx supabase db reset`. It is **not** required for hosted development. If you only use the Dashboard and `DATABASE_URL`, you must still **apply** schema changes (from `scripts/supabase-init.sql`, repo migrations, or `scripts/migration-*.sql`) to your hosted instance explicitly — nothing syncs automatically.

Details: [supabase/README.md](../../supabase/README.md), optional local section in [AGENTS.md](../../AGENTS.md#optional-local-supabase-with-docker-legacy).

## What the init script creates

- **Master:** `m_users`, `m_courses`
- **Transactional:** `t_registrations`, `t_schedules`, `t_files`, `t_certificates`
- Indexes on foreign keys and unique constraints (`user_id`+`course_id` on registrations, `certificate_id` on certificates)
- `updated_at` triggers on tables that have that column

Details: [Data entities](../data-model/data-entities.md), [Database overview](./db-overview.md).

## Optional: Supabase Auth and `m_users.id`

If you later use Supabase Auth, you can align `m_users.id` with `auth.users.id`: create a row in `m_users` on sign-up with `id = auth.uid()`, or use a trigger on `auth.users` to insert into `m_users`. The init script uses `gen_random_uuid()` for `m_users.id` so it works without Auth; you can change that when you integrate.

## Related

- [Database overview](./db-overview.md)
- [Data entities](../data-model/data-entities.md)
- [.env.example](../../.env.example) — `DATABASE_URL` and Supabase keys
- [AGENTS.md](../../AGENTS.md) — default hosted workflow and optional local stack
