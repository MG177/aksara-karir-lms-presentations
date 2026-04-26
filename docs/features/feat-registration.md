# Feature: Registration and Course Enrollment

[Home](../README.md) > [Features](./README.md) > Registration and Enrollment

## Table of Contents

- [Overview](#overview)
- [User Flow](#user-flow)
- [Admin View](#admin-view)
- [Data Fields](#data-fields)
- [Flows](#flows)
- [Related Documentation](#related-documentation)

## Overview

**Two-step flow:** (1) User registers **once** and provides profile info (name, company/school, job title, phone WA, email). (2) User browses courses, selects a course, goes to **checkout** (payment details + upload payment proof image), submits → a registration is created with **pending** status; admin **approves or rejects** the payment; once approved, the user has access to the course.

**Key Points:**

- **Initial registration:** One-time form → create/update user profile (`m_users`). Fields: full_name, company_or_school, job_title, phone_wa, email.
- **Enrollment:** User selects course → checkout page (payment instructions + upload payment proof) → one row in `t_registrations` (status `pending_payment`) and one in `t_payments`; payment proof is mandatory for every checkout (including free courses), stored in R2 and linked via `t_files` (context_type `payment_proof`). Admin approves or rejects; on approve, status becomes `paid` and user gets access.
- Admin views enrollments, can **view payment proof** and **approve/reject**; can export paid attendees to Excel for attendance tracking.

## User Flow

### 1. Initial registration (once)

- New user fills a single registration form: full_name, company_or_school, job_title, phone_wa, email.
- Submission creates or updates the user profile in `m_users`.
- After that, the user can log in and browse courses.

### 2. Select course → checkout → payment proof → pending

- User sees course catalog and course detail. For courses with a price, "Enroll" / "Proceed to checkout" links to `/student/checkout?courseId=...` (auth required; unauthenticated users redirect to login).
- On the checkout page: course summary, payment instructions (e.g. bank transfer), and a mandatory **payment proof** upload (image: JPEG, PNG, or WebP, max 10MB), including for free courses.
- User submits the form: system creates `t_registrations` (status `pending_payment`) and `t_payments` (status `pending`), uploads the proof to R2, and stores metadata in `t_files` (context_type `payment_proof`, context_id = payment id). User is redirected to the dashboard with a message that enrollment is under review.
- Student dashboard shows a **Pending enrollments** section for registrations with status `pending_payment` until admin approves.
- When admin **approves**, registration status becomes `paid`, payment status becomes `success`, and the user sees the course in "My classes" and has access (materials, sessions, certificate when graduated).

## Admin View

### Enrollment list: view proof, approve / reject

- Admin sees all enrollments (Enrollment & Payment page) with status: Pending, Paid, Rejected.
- For **Pending** enrollments, admin can **View proof** (opens payment proof image in a new tab) and **Approve** or **Reject**.
- Approve: sets `t_registrations.status` to `paid`, `paid_at` to now; sets `t_payments.status` to `success`, `paid_at` to now. Student gains access to the course.
- Reject: sets registration and payment status to `rejected`; student can re-apply later if needed.

### Export

- **Course detail → Active Students → Export to Excel** calls `GET /api/admin/courses/[courseId]/export-attendees` (admin auth). Includes registrations with status `paid` or `completed`.
- Export button shows client-side loading state (`Exporting...` + spinner) and is temporarily disabled while the file is being generated/downloaded to prevent duplicate requests.
- Columns: full_name, email, phone_wa, company_or_school, job_title (`m_users`); status, paid_at (`t_registrations`). Implementation: [`export-attendees/route.ts`](../../src/app/api/admin/courses/[id]/export-attendees/route.ts).

## Data Fields

All fields snake_case in data layer.

**User profile (m_users) — from initial registration only:**

| Field             | Description                             |
| ----------------- | --------------------------------------- |
| full_name         | Full name.                              |
| company_or_school | Company, college, or university.        |
| job_title         | Job title (e.g. when company selected). |
| phone_wa          | WhatsApp number (reminders).            |
| email             | Email address.                          |

**Enrollment (t_registrations) — one row per user per course:**

| Field      | Description                                                     |
| ---------- | --------------------------------------------------------------- |
| id         | Primary key.                                                    |
| user_id    | FK to m_users.                                                  |
| course_id  | FK to m_courses.                                                |
| status     | pending, pending_payment, pending_approval (waiting for admin), paid, completed, rejected. |
| paid_at    | When payment was confirmed (timestamptz).                       |
| created_at | Timestamp.                                                      |

**Payment proof:** Stored in R2 under prefix `payment_proof/{payment_id}/{timestamp}-{random}-{base}.ext`; metadata in `t_files` with context_type `payment_proof`, context_id = payment id. One payment per registration (t_payments); proof is linked to that payment.

See [Data Entities](../data-model/data-entities.md) for full table definitions.

## Flows

```mermaid
sequenceDiagram
    participant User
    participant App
    participant API
    participant DB
    participant R2

    User->>App: Initial registration (name, company, job, phone, email)
    App->>API: POST register / update profile
    API->>DB: Insert or update m_users
    DB-->>API: OK
    API-->>App: Success
    App-->>User: Account ready

    User->>App: Browse courses, select course, go to checkout
    App->>App: Checkout page (payment instructions, upload proof)
    User->>App: Submit payment proof image
    App->>API: Create registration (pending) and payment (pending)
    API->>DB: Insert t_registrations, t_payments
    API->>R2: Upload proof image
    API->>DB: Insert t_files (payment_proof, payment_id)
    DB-->>API: OK
    API-->>App: Redirect to dashboard
    App-->>User: Pending enrollments message

    Admin->>App: View enrollments, view proof, approve or reject
    App->>API: Approve or reject enrollment
    API->>DB: Update t_registrations.status, paid_at; t_payments.status
    DB-->>API: OK
    API-->>App: List updated
    App-->>User: Course appears in My classes when approved
```

```mermaid
sequenceDiagram
    participant Admin
    participant App
    participant API
    participant DB

    Admin->>App: View enrollments for course
    App->>API: GET enrollments (course_id, status=paid)
    API->>DB: Query t_registrations JOIN m_users
    DB-->>API: Rows
    API-->>App: List with user details
    App-->>Admin: Display

    Admin->>App: Export to Excel
    App->>API: GET export attendees (course_id)
    API->>DB: Query
    DB-->>API: Rows
    API-->>App: Excel file
    App-->>Admin: Download
```

## Related Documentation

### In This Directory

- [PRD Summary](./feat-prd-summary.md)
- [feat-schedule](./feat-schedule.md) — Dashboard and enrolled classes
- [feat-file-repository](./feat-file-repository.md)
- [feat-certificates](./feat-certificates.md)

### Related Topics

- [Data model — entities](../data-model/data-entities.md) — m_users, t_registrations, registration flow diagram
- [Data model overview](../data-model/data-overview.md)
- [Database overview](../data-model/db-overview.md)
- [API overview](./api-overview.md)

### Technical references

- Checkout: `src/app/student/checkout/page.tsx`, `src/app/student/checkout/actions.ts` (submitCheckout).
- Payment proof: file context type `payment_proof` in `src/types/file-repository.ts`; R2 key root `/{context_type}` in `src/lib/file-repository.service.ts`; admin view URL: `GET /api/admin/payment-proof?registrationId=...&redirect=1`.
- Admin approve/reject: `approveEnrollment`, `rejectEnrollment` in `src/app/admin/(dashboard)/actions.ts`; wired in `EnrollmentPageClient` and `EnrollmentTable` (View proof link).

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~156 lines | **Last Updated:** 2026-03-20
