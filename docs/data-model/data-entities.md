# Data Model — Entities and Tables

[Home](../README.md) > [Data Model](./README.md) > Data Entities

## Table of Contents

- [Overview](#overview)
- [Entity Relationship Diagram](#entity-relationship-diagram)
- [Tables and Fields](#tables-and-fields)
- [Relationship Summary](#relationship-summary)
- [Related Documentation](#related-documentation)

## Overview

This document is the single source of truth for the aksara-karir-lms data model: table names, columns, types, and relationships. Persistence is Supabase PostgreSQL; table naming uses `t_*` (transactional) and `m_*` (master). All field names use snake_case; all datetime columns use `timestamptz` (UTC).

**Key Points:**

- **User flow:** Initial registration once (user info) → stored in `m_users`. Then user selects courses and pays → one row per course in `t_registrations` (enrollment).
- Six core entities: User, Course (run), Registration (enrollment), Schedule, File, Certificate.
- Master tables: `m_users`, `m_courses` (one row per course run). Transactional: `t_registrations` (enrollment per course run), `t_schedules`, `t_files`, `t_certificates`.
- File binaries live in Cloudflare R2; `t_files` stores metadata and storage_key.

## Entity Relationship Diagram

```mermaid
erDiagram
    m_users ||--o{ t_registrations : "has"
    m_users ||--o{ t_certificates : "has"
    m_users ||--o{ m_instructors : "can_be"

    m_courses ||--o{ t_registrations : "has"
    m_courses ||--o{ t_schedules : "has"
    m_courses ||--o{ t_files : "has"
    m_courses ||--o{ t_certificates : "has"
    m_courses ||--o{ t_feedbacks : "has"

    m_instructors ||--o{ t_schedules : "teaches"

    t_registrations ||--o{ t_feedbacks : "has"
    m_users ||--o{ t_feedbacks : "submits"

    t_registrations ||--o{ t_payments : "paid_by"

    m_users {
        uuid id PK
        string email
        string role
        string full_name
        string company_or_school
        string job_title
        string phone_wa
        string student_id
        string account_status
        timestamptz created_at
        timestamptz updated_at
    }

    m_courses {
        uuid id PK
        string title
        string course_code
        string course_type
        string description
        string image_url
        string category
        string level_label
        numeric price_amount
        text learning_outcomes
        text syllabus
        jsonb syllabus_items
        timestamptz batch_start_date
        timestamptz batch_end_date
        int max_count
        int enrolled_count
        string whatsapp_link
        string status
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }

    m_instructors {
        uuid id PK
        uuid user_id FK
        string full_name
        string role_title
        string avatar_url
        string bio
        timestamptz created_at
        timestamptz updated_at
    }

    t_schedules {
        uuid id PK
        uuid course_id FK
        uuid instructor_id FK
        int session_number
        string title
        string type
        timestamptz starts_at
        timestamptz ends_at
        string zoom_link
        timestamptz created_at
        timestamptz updated_at
    }

    t_registrations {
        uuid id PK
        uuid user_id FK
        uuid course_id FK
        string status
        timestamptz paid_at
        timestamptz created_at
        timestamptz updated_at
    }

    t_payments {
        uuid id PK
        uuid registration_id FK
        numeric amount
        string currency
        string status
        string provider
        string external_ref
        timestamptz paid_at
        timestamptz created_at
    }

    t_files {
        uuid id PK
        string context_type
        string context_id
        string file_type
        string storage_key
        string video_url
        string title
        bigint file_size
        timestamptz expiration_date
        timestamptz created_at
    }

    t_certificates {
        uuid id PK
        uuid user_id FK
        uuid course_id FK
        string certificate_id
        timestamptz issued_at
        timestamptz created_at
    }

    t_feedbacks {
        uuid id PK
        uuid registration_id FK
        uuid user_id FK
        uuid course_id FK
        int rating
        text comment
        timestamptz created_at
        timestamptz updated_at
    }
```

## Tables and Fields

### m_users (Master)

User profiles and roles; populated **once** at initial registration (name, company, job title, phone, email). May extend or mirror Supabase `auth.users`. UI also shows `student_id` and `account_status`.

| Column         | Type        | Nullable | Description                                                   |
| -------------- | ----------- | -------- | ------------------------------------------------------------- |
| id             | UUID        | NOT NULL | Primary key (align with auth.users.id if using Supabase Auth) |
| email          | TEXT        | NOT NULL | Email address                                                 |
| role           | TEXT        | YES      | e.g. student, professional, admin                             |
| full_name      | TEXT        | YES      | Display name (from initial registration)                      |
| company_or_school | TEXT     | YES      | Company, college, or university                               |
| job_title      | TEXT        | YES      | Job title                                                     |
| phone_wa       | TEXT        | YES      | WhatsApp number (reminders)                                   |
| student_id     | TEXT        | YES      | Public-facing student identifier shown in UI                  |
| account_status | TEXT        | YES      | e.g. active, suspended                                        |
| created_at     | TIMESTAMPTZ | NOT NULL | Default NOW()                                                 |
| updated_at     | TIMESTAMPTZ | NOT NULL | Default NOW()                                                 |

### m_courses (Master — one row per course run)

Each row is one course run (batch). Same logical product can have multiple rows (same title, different batch dates, capacity, etc.). Used for catalog, admin course management (`/admin/course`), and enrollment.

| Column            | Type        | Nullable | Description                                         |
| ---------------- | ----------- | -------- | --------------------------------------------------- |
| id               | UUID        | NOT NULL | Primary key (default gen_random_uuid())             |
| title            | TEXT        | NOT NULL | Course title                                        |
| course_code      | TEXT        | YES      | Course code (e.g. for display)                      |
| course_type      | TEXT        | YES      | Enum: TC (Training Class), SC (Short Class), BC (Bootcamp) |
| description      | TEXT        | YES      | Course description                                  |
| image_url        | TEXT        | YES      | Card image URL                                      |
| category         | TEXT        | YES      | Enum: geotechnical, petroleum, mining, hydrogeology, environmental, structural, geophysics, geological_surveys, safety_k3, soil_rock_mechanics, sedimentology, mineralogy, other |
| level_label      | TEXT        | YES      | Enum: beginner, intermediate, advanced, expert                                                                   |
| price_amount     | NUMERIC     | YES      | Price amount (e.g. 2500000) - always IDR            |
| price_text       | TEXT        | YES      | Display price text (e.g. "Rp 2.500.000")            |
| payment_instructions | TEXT     | YES      | Payment instructions (bank transfer, etc.)          |
| instructor_id    | UUID        | YES      | FK to m_instructors (course-level instructor)       |
| learning_outcomes | TEXT        | YES      | Markdown string (headings, bold, italic, lists)    |
| syllabus         | TEXT        | YES      | Markdown string (headings, bold, italic, lists)    |
| syllabus_items   | JSONB       | YES      | Array of { title, duration? } for syllabus items    |
| batch_start_date | TIMESTAMPTZ | YES      | Batch start date                                    |
| batch_end_date   | TIMESTAMPTZ | YES      | Batch end date                                      |
| max_count        | INT         | NOT NULL | Maximum number of students (required)               |
| enrolled_count   | INT         | YES      | Current enrolled count (optional denorm)            |
| whatsapp_link    | TEXT        | YES      | WhatsApp group / contact link                       |
| status           | TEXT        | YES      | e.g. active, archived, draft                       |
| is_active        | BOOLEAN     | YES      | Whether this run is active (default true)           |
| created_at       | TIMESTAMPTZ | NOT NULL | Default NOW()                                       |
| updated_at       | TIMESTAMPTZ | NOT NULL | Default NOW()                                       |

**Notes:**
- Course URLs use `id` directly (no slug field)
- Price currency is always "IDR" (hardcoded in application)
- Category colors are not stored (always use default "primary" styling)
- Start labels are derived from `batch_start_date` when needed

### m_instructors (Master)

Instructor directory; used by course and session UI to show instructor name, role, and avatar.

| Column      | Type        | Nullable | Description                                   |
| ----------- | ----------- | -------- | --------------------------------------------- |
| id          | UUID        | NOT NULL | Primary key                                   |
| user_id     | UUID        | YES      | Optional FK to m_users                        |
| full_name   | TEXT        | NOT NULL | Instructor name                               |
| role_title  | TEXT        | YES      | Role / title (e.g. Senior Mining Engineer)    |
| avatar_url  | TEXT        | YES      | Avatar URL                                    |
| bio         | TEXT        | YES      | Short bio                                     |
| signature_url | TEXT       | YES      | URL for certificate signature image          |
| created_at  | TIMESTAMPTZ | NOT NULL | Default NOW()                                 |
| updated_at  | TIMESTAMPTZ | NOT NULL | Default NOW()                                 |

### t_schedules (Transactional)

Scheduled session for a course run, as seen in student dashboard, student course detail, and admin course page.

| Column         | Type        | Nullable | Description                               |
| -------------- | ----------- | -------- | ----------------------------------------- |
| id             | UUID        | NOT NULL | Primary key                               |
| course_id      | UUID        | NOT NULL | FK to m_courses                           |
| instructor_id  | UUID        | YES      | FK to m_instructors                       |
| session_number | INT         | YES      | Session number (1, 2, 3, ...)             |
| title          | TEXT        | YES      | Session title                             |
| type           | TEXT        | YES      | e.g. LIVE_SESSION, WORKSHOP, GUEST_LECTURE |
| starts_at      | TIMESTAMPTZ | YES      | Session start (UTC)                       |
| ends_at        | TIMESTAMPTZ | YES      | Session end (UTC)                         |
| zoom_link      | TEXT        | YES      | Zoom meeting link for this session; Join Class only shown when set |
| recording_url  | TEXT        | YES      | URL for session recording (e.g. R2 stream) |
| created_at     | TIMESTAMPTZ | NOT NULL | Default NOW()                             |
| updated_at     | TIMESTAMPTZ | NOT NULL | Default NOW()                             |

### t_registrations (Transactional)

**Enrollment:** one row per user per course run, created when user selects a course and pays. User info lives on `m_users` from initial registration only. Payment status lives on `t_payments`. Unique on (user_id, course_id).

| Column       | Type        | Nullable | Description                               |
| ------------ | ----------- | -------- | ----------------------------------------- |
| id           | UUID        | NOT NULL | Primary key                               |
| user_id      | UUID        | NOT NULL | FK to m_users                             |
| course_id    | UUID        | NOT NULL | FK to m_courses (course run)              |
| status       | TEXT        | NOT NULL | e.g. pending, pending_payment, pending_approval, paid, completed, rejected |
| paid_at      | TIMESTAMPTZ | YES      | When payment was confirmed                |
| feedback_filled | BOOLEAN   | YES      | Whether user has submitted course feedback (default false) |
| is_graduated | BOOLEAN     | YES      | Whether admin marked as completed for certificate (default false) |
| created_at   | TIMESTAMPTZ | NOT NULL | Default NOW()                             |
| updated_at   | TIMESTAMPTZ | NOT NULL | Default NOW()                             |

### t_payments (Transactional)

Payment / transaction rows backing student and admin transaction UIs.

| Column          | Type        | Nullable | Description                                         |
| --------------- | ----------- | -------- | --------------------------------------------------- |
| id              | UUID        | NOT NULL | Primary key                                         |
| registration_id | UUID        | NOT NULL | FK to t_registrations                               |
| amount          | NUMERIC     | NOT NULL | Payment amount                                      |
| currency        | TEXT        | NOT NULL | Currency code                                       |
| status          | TEXT        | NOT NULL | e.g. Success, Pending Approval, Failed, Draft      |
| provider        | TEXT        | YES      | Payment provider (midtrans, xendit, etc.)          |
| external_ref    | TEXT        | YES      | External reference / gateway ID                     |
| paid_at         | TIMESTAMPTZ | YES      | When payment was captured/confirmed                 |
| created_at      | TIMESTAMPTZ | NOT NULL | Default NOW()                                       |

### t_files (Transactional)

File repository metadata. Binary data in Cloudflare R2; this table holds keys and **context** linkage (course_material, course_recording, instructor_cv, landing_gallery, etc.).

| Column         | Type        | Nullable | Description                                              |
| -------------- | ----------- | -------- | -------------------------------------------------------- |
| id             | UUID        | NOT NULL | Primary key (default gen_random_uuid())                  |
| context_type   | TEXT        | NOT NULL | Use case: course_material, course_recording, instructor_cv, landing_gallery, payment_proof |
| context_id     | TEXT        | NOT NULL | Owning entity id (course/instructor UUID or slug)        |
| file_type      | TEXT        | NOT NULL | e.g. mp4, pdf, zip, xlsx, ppt                           |
| storage_key    | TEXT        | YES      | R2 object key (null if video_url used)                   |
| upload_id      | TEXT        | YES      | S3/R2 multipart upload ID (cleared when complete)        |
| video_url      | TEXT        | YES      | Optional external link (YouTube/Vimeo)                   |
| title          | TEXT        | YES      | Display title                                            |
| file_size      | BIGINT      | YES      | File size in bytes                                       |
| expiration_date | TIMESTAMPTZ | YES     | When access/file expires                                 |
| created_at     | TIMESTAMPTZ | NOT NULL | Default NOW()                                            |

### t_certificates (Transactional)

Certificate issued to a user for completing a course.

| Column         | Type        | Nullable | Description                                 |
| -------------- | ----------- | -------- | ------------------------------------------- |
| id             | UUID        | NOT NULL | Primary key                                 |
| user_id        | UUID        | NOT NULL | FK to m_users                               |
| course_id      | UUID        | NOT NULL | FK to m_courses                             |
| certificate_id | TEXT        | NOT NULL | Unique verification ID (printed on PDF, QR) |
| certificate_number | TEXT     | YES      | Human-readable certificate number (e.g. CERT-2025-001) |
| issued_at      | TIMESTAMPTZ | NOT NULL | Issue timestamp                             |
| created_at     | TIMESTAMPTZ | NOT NULL | Default NOW()                               |

### t_feedbacks (Transactional)

Feedback (rating and comment) for a course after completion; linked to registration, user, and course.

| Column           | Type        | Nullable | Description                    |
| ---------------- | ----------- | -------- | ------------------------------ |
| id               | UUID        | NOT NULL | Primary key                    |
| registration_id  | UUID        | NOT NULL | FK to t_registrations          |
| user_id          | UUID        | NOT NULL | FK to m_users                  |
| course_id        | UUID        | NOT NULL | FK to m_courses                |
| rating           | INT         | NOT NULL | Rating (e.g. 1–5)              |
| comment          | TEXT        | NOT NULL | Feedback comment               |
| created_at       | TIMESTAMPTZ | NOT NULL | Default NOW()                  |
| updated_at       | TIMESTAMPTZ | NOT NULL | Default NOW()                  |

## Registration and Enrollment Flow

User info is collected **once** at initial registration; course access is via **select course → pay**.

```mermaid
flowchart LR
    A[Initial registration] --> B[Create/update m_users]
    B --> C[User browses courses]
    C --> D[Select course]
    D --> E[Pay]
    E --> F[Create t_registrations row]
    F --> G[Access dashboard, files, certificates]
```

- **Initial registration:** One-time form (full_name, company_or_school, job_title, phone_wa, email) → create or update `m_users`.
- **Enrollment:** User selects a course run and completes payment → insert row in `t_registrations` (user_id, course_id, status e.g. paid, paid_at). No duplicate user-info fields on each enrollment. One enrollment per user per course run (unique user_id, course_id).

## Relationship Summary

| From            | To              | Cardinality | Description                                         |
| --------------- | --------------- | ----------- | --------------------------------------------------- |
| m_users         | t_registrations | 1 : 0..n    | User has many enrollments (one per course run)      |
| m_courses       | t_registrations | 1 : 0..n    | Course run has many enrollments                     |
| t_registrations | t_payments      | 1 : 0..n    | Registration can have one or more payment attempts |
| m_courses       | t_schedules     | 1 : 0..n    | Course run has many sessions                        |
| m_instructors   | t_schedules     | 1 : 0..n    | Instructor teaches many sessions                    |
| m_courses       | t_files         | 1 : 0..n    | Course run has many files                           |
| m_users         | t_certificates  | 1 : 0..n    | User has many certificates                          |
| m_courses       | t_certificates  | 1 : 0..n    | Course has many certificates                        |
| t_registrations | t_feedbacks     | 1 : 0..n    | Registration can have feedback                      |
| m_users         | t_feedbacks     | 1 : 0..n    | User can submit feedback                            |
| m_courses       | t_feedbacks     | 1 : 0..n    | Course can have feedback                            |

---

## Related Documentation

### In This Directory

- [Data Model Overview](./data-overview.md) — high-level entities and summaries
- [README](./README.md)

### Implementation

- **TypeORM entities:** `src/db/entities/` — User, Course, Registration, Schedule, TFile, Certificate, Instructor, Payment, Feedback.
- **DataSource:** `src/lib/db/data-source.ts` — use `getDataSource()` in API routes and server-side code.

### Related Topics

- [Database overview](./db-overview.md) — stack, naming, timestamptz, entities and connection
- [t_files schema](./db-schema-t-files.md) — DDL and indexes for t_files
- [Registration feature](../features/feat-registration.md)
- [Schedule feature](../features/feat-schedule.md)
- [File repository feature](../features/feat-file-repository.md)
- [Certificates feature](../features/feat-certificates.md)

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~230 lines | **Last Updated:** 2025-03-19
