# PRD Summary

[Home](../README.md) > [Features](./README.md) > PRD Summary

## Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Target Audience (Personas)](#target-audience-personas)
- [Functional Requirements (Features)](#functional-requirements-features)
- [Non-Functional Requirements](#non-functional-requirements)
- [Related Documentation](#related-documentation)

## Overview

This document summarizes the product requirements for aksara-karir-lms: an LMS that replaces manual operations (Zoom classes, WhatsApp/Email/Spreadsheets) with a web-based platform for registration, schedule management, file distribution, and certification. It captures the problem, personas, high-level features, and technical constraints.

**Key Points:**

- Web-based platform; responsive for mobile and desktop.
- Three user types: Student Learner, Professional Learner, Administrator.
- Four main feature areas: registration, schedule, file repository, certificates.
- Cloud storage for heavy files; user data encrypted.

## Problem Statement

The business currently operates manually. Users attend Zoom classes, but registration, schedule tracking, material distribution, and certification are likely handled via disparate channels (WhatsApp, Email, Spreadsheets). This causes administrative friction and a poor user experience for professional clients.

## Target Audience (Personas)

1. **The Student Learner:** High school and college students seeking foundational or supplementary knowledge. Tech-savvy; may need more interactive or gamified content; price-sensitive.

2. **The Professional Learner:** Professionals (e.g. engineers, geologists, safety officers) needing certification or career advancement. Busy; need quick, relevant access to materials; possibly poor internet at remote sites.

3. **The Administrator:** Manages schedules, uploads recordings/files, verifies payments for individuals, and marks completion for certificates.

## Functional Requirements (Features)

High-level feature breakdown. Each feature has a dedicated doc with flows and data details.

### Feature 1: Registration and Course Enrollment

- **User:** Register **once** (user info: name, company/school, job title, phone WA, email) → then browse courses, select a course, and **pay** to enroll. No per-course registration form.
- **Admin:** Verify payments; export paid/completed attendees to Excel from course detail (**Active Students** → Export to Excel), `GET /api/admin/courses/[id]/export-attendees`.

See: [feat-registration.md](./feat-registration.md)

### Feature 2: Schedule Management

- **Dashboard cards:** Users see a card view of their registered classes.
- **Time zone support:** Display times in WIB/WITA/WIT clearly (timestamptz in DB; schedule UI shows explicit Indonesian timezone equivalents).
- **Join button:** Becomes active 15 minutes before class start; redirects to the Zoom link (shared rule used across student schedule entry points).
- **Notifications:** Automated WhatsApp message ~1 hour before class (cron window 55–65 minutes before start; WAHA).
- **Google Calendar:** Users can add class sessions to Google Calendar with one click (date, time, Zoom link).

See: [feat-schedule.md](./feat-schedule.md)

### Feature 3: E-Learning File Repository (Downloads)

- **Structure:** Files grouped by class batch/topic in UI using `[Group]` title convention over course-context files.
- **File types:** .mp4 (recordings), .pdf, .zip, .xlsx, .ppt/.pptx.
- **Video (MVP):** Private YouTube/Vimeo link or direct download.
- **Expiry:** `t_files.expiration_date` — admin sets per material on course detail (fixed end date or days after `batch_end_date`); stream URL returns 403 when expired; student material list hides expired files.

See: [feat-file-repository.md](./feat-file-repository.md)

### Feature 4: Certificate Generation

- **Trigger:** Admin marks a user as completed (based on Zoom attendance).
- **Generation:** System auto-generates a PDF.
- **Data fields:** Name, course title, date, unique certificate_id (for verification), QR code linking to verification.
- **Delivery:** User can download from Achievements / course flow; optional Resend email with verify link when `RESEND_API_KEY` is set.

See: [feat-certificates.md](./feat-certificates.md)

## Non-Functional Requirements

| Requirement | Description |
| ----------- | ----------- |
| **Platform** | Web-based; responsive for mobile and desktop. |
| **Storage** | Cloud storage for heavy video/PDF files (Cloudflare R2). |
| **Security** | User data (especially corporate employee lists) must be encrypted. |

## Related Documentation

### In This Directory

- [feat-registration.md](./feat-registration.md) — Class registration (user and admin)
- [feat-schedule.md](./feat-schedule.md) — Schedule management
- [feat-file-repository.md](./feat-file-repository.md) — File repository
- [feat-certificates.md](./feat-certificates.md) — Certificate generation

### Related Topics

- [Architecture overview](../architecture/arch-overview.md)
- [Data model overview](../data-model/data-overview.md)
- [API overview](./api-overview.md)
- [Database overview](../data-model/db-overview.md)

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~120 lines | **Last Updated:** 2026-03-20
