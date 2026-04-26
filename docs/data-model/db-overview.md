# Database Overview

[Home](../README.md) > [Data model](./README.md) > Database overview

## Table of Contents

- [Overview](#overview)
- [Stack](#stack)
- [Table Groups](#table-groups)
- [Naming Conventions](#naming-conventions)
- [Datetime and Timezone](#datetime-and-timezone)
- [Related Documentation](#related-documentation)

## Overview

The application uses **Supabase PostgreSQL** for all relational data. Access is via **TypeORM** using the Supabase PostgreSQL connection string. Table naming follows the `t_*` (transactional) and `m_*` (master/reference) prefixes. All datetime columns use `timestamptz` (UTC). This doc does not include full schema DDL.

**Key Points:**

- Single PostgreSQL database hosted by Supabase.
- TypeORM entities live in `src/db/entities/`; migrations will be added when needed.
- File binary data is stored in Cloudflare R2; the database stores file metadata (e.g. storage_key, context_type, context_id, file_type).

## Stack

| Component | Choice |
| --------- | ------ |
| **Database** | Supabase (PostgreSQL) |
| **ORM** | TypeORM |
| **Connection** | Supabase PostgreSQL connection string (env) |

## Entities and connection

- **Entities:** TypeORM entity classes live in `src/db/entities/` (User, Course, Registration, Schedule, TFile, Certificate, Instructor, Payment, Feedback). Additional tables `m_settings`, `m_testimonials`, `m_gallery` are used via Supabase client (admin testimonials, gallery). Schema matches [Data Entities](../data-model/data-entities.md).
- **DataSource:** Singleton in `src/lib/db/data-source.ts`. Use `getDataSource()` from API routes or server-side code only.
- **Env:** Set `DATABASE_URL` (Supabase PostgreSQL URI) in `.env`; see `.env.example`. Do not commit real credentials.

## Table Groups

| Group | Purpose | Example tables |
| ----- | ------- | -------------- |
| **Users / Auth** | User profiles and roles; may extend or mirror Supabase auth.users | `m_users` or Supabase auth schema |
| **Courses** | Course runs (catalog + batch: one row per run in `m_courses`; capacity, price, whatsapp, status) | `m_courses` |
| **Instructors** | Instructor directory linked to users and sessions | `m_instructors` |
| **Registrations** | User enrollment per course run (after payment); status (e.g. pending_payment, paid) | `t_registrations` |
| **Payments / Transactions** | Payment attempts and statuses for a registration | `t_payments` |
| **Schedules** | Class sessions (start, end, zoom_link, recording_url, type, instructor) per course | `t_schedules` |
| **Class reminder sent** | One row per (user, schedule) when a 30‑min WhatsApp reminder was sent; prevents double notification | `t_class_reminder_sent` |
| **Files** | File metadata (context_type, context_id, file_type, storage_key) | `t_files` |
| **Certificates** | Issued certificates (user_id, course_id, certificate_id, issued_at) | `t_certificates` |
| **Feedbacks**    | Course feedback (rating, comment) per registration                     | `t_feedbacks`    |

Master tables (`m_*`) hold reference or catalog data; transactional tables (`t_*`) hold business transactions and operational data.

## Naming Conventions

- **Table names:** Prefix with `t_` (transactional) or `m_` (master); rest in snake_case (e.g. `t_registrations`, `m_courses`).
- **Column names:** snake_case (e.g. `user_id`, `created_at`, `zoom_link`, `storage_key`).
- **Indexes / constraints:** Follow project conventions when added (e.g. `idx_t_registrations_user_id`).

See [Documentation standards](../../.cursor/rules/documentation.mdc) for field naming in docs.

## Datetime and Timezone

- **Column type:** Use `timestamptz` for all datetime columns (stored in UTC).
- **Application:** Use date-fns (and timezone handling if needed) to display in WIB/WITA/WIT.
- **Queries:** "Join button active 15 min before" and "WAHA 1 h before" are computed from `timestamptz` and current time.

## Related Documentation

### In This Directory

- [Database README](./README.md)

### Related Topics

- [Data model overview](./data-overview.md) — entities and field names
- [API overview](../features/api-overview.md)
- [Architecture overview](../architecture/arch-overview.md)
- [PRD Summary](../features/feat-prd-summary.md)

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~95 lines | **Last Updated:** 2025-03-19
