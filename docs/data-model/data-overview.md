# Data Model Overview

[Home](../README.md) > [Data Model](./README.md) > Data Model Overview

## Table of Contents

- [Overview](#overview)
- [Entities and Relationships](#entities-and-relationships)
- [Entity Summaries](#entity-summaries)
- [Field Naming](#field-naming)
- [Related Documentation](#related-documentation)

## Overview

This document describes the core domain entities and relationships for aksara-karir-lms. All field names use snake_case. Persistence is Supabase PostgreSQL via TypeORM; table naming uses `t_*` for transactional and `m_*` for master/reference tables (see database docs). For full table and column definitions with Mermaid diagrams, see [Data Entities](./data-entities.md).

**Key Points:**

- **User flow:** Initial registration once (user info in `m_users`) → then select courses and pay → one enrollment per course in `t_registrations`.
- Core entities: User, Course, Registration (enrollment), Schedule/Session, File, Certificate. The full model also includes Instructor and Payment; see [Data Entities](./data-entities.md) for tables and relationships.
- Relationships support: courses and enrollments, courses and schedules, files per course/batch, certificates per user and course completion.
- All datetime fields are stored as `timestamptz` (UTC).

## Entities and Relationships

```mermaid
erDiagram
    User ||--o{ Registration : has
    Course ||--o{ Registration : has
    Course ||--o{ Schedule : has
    Course ||--o{ File : has
    User ||--o{ Certificate : has
    Course ||--o{ Certificate : has

    User {
        string id
        string email
        string role
        string full_name
        string company_or_school
        string job_title
        string phone_wa
    }

    Course {
        string id
        string title
    }

    Registration {
        string id
        string user_id
        string course_id
        string status
        timestamptz paid_at
        timestamptz created_at
    }

    Schedule {
        string id
        string course_id
        timestamptz starts_at
        timestamptz ends_at
        string zoom_link
    }

    File {
        string id
        string context_type
        string context_id
        string file_type
        string storage_key
    }

    Certificate {
        string id
        string user_id
        string course_id
        string certificate_id
        timestamptz issued_at
    }
```

## Entity Summaries

### User

- Represents a learner or admin; profile filled **once** at initial registration. Aligned with Supabase Auth (auth.users or extended profile).
- Key fields: `id`, `email`, `role`, `full_name`, `company_or_school`, `job_title`, `phone_wa`.
- Roles drive access: Student/Professional see their enrollments and certificates; Admin verifies payments, uploads files, marks completion.

### Course

- A course or class offering (e.g. "Intro to Geostatistics", "K3 Mining Safety").
- Key fields: `id`, `title` (URLs use `id` directly).
- Has many registrations, schedules, files, and certificates.

### Registration (Enrollment)

- One row per user per course, created when the user **selects a course and pays**. User info is not duplicated here; it lives on User (m_users).
- Key fields: `id`, `user_id`, `course_id`, `status` (e.g. pending_payment, paid, completed), `paid_at`, `created_at`.
- Admin can verify payment and export attendees to Excel.

### Schedule (Session)

- A scheduled session for a course (e.g. a Zoom class).
- Key fields: `id`, `course_id`, `starts_at`, `ends_at` (timestamptz), `zoom_link`.
- Used for dashboard cards, "Join" button (active 15 min before start), WAHA reminder (1 h before), and Google Calendar add.

### File

- A file in the repository (video, PDF, etc.) scoped by context (course materials, recordings, instructor CV, landing gallery, etc.).
- Key fields: `id`, `context_type`, `context_id`, `file_type` (e.g. mp4, pdf, zip, xlsx, ppt), `storage_key` (R2 key).
- Stored in Cloudflare R2; metadata in PostgreSQL.

### Certificate

- A certificate issued to a user for completing a course.
- Key fields: `id`, `user_id`, `course_id`, `certificate_id` (unique, for verification), `issued_at` (timestamptz).
- PDF is generated (pdf-lib) with name, course_title, date, certificate_id, and QR linking to verification; user downloads from profile only.

## Field Naming

- All fields use **snake_case** (e.g. `user_id`, `created_at`, `zoom_link`, `storage_key`).
- Table names follow database conventions: `t_*` for transactional, `m_*` for master (see [db-overview.md](./db-overview.md)).

## Related Documentation

### In This Directory

- [Data Entities](./data-entities.md) — full table/column definitions and ER diagrams
- [Data Model README](./README.md)

### Related Topics

- [Database overview](./db-overview.md) — tables, naming, timestamptz
- [PRD Summary](../features/feat-prd-summary.md)
- [feat-registration](../features/feat-registration.md) — registration fields
- [feat-schedule](../features/feat-schedule.md) — schedule fields
- [feat-file-repository](../features/feat-file-repository.md) — file structure
- [feat-certificates](../features/feat-certificates.md) — certificate fields

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~130 lines | **Last Updated:** 2025-03-19
