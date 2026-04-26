# Feature: E-Learning File Repository (Downloads)

[Home](../README.md) > [Features](./README.md) > File Repository

## Table of Contents

- [Overview](#overview)
- [Structure (Batch / Topic)](#structure-batch--topic)
- [File Types](#file-types)
- [Storage (Cloudflare R2)](#storage-cloudflare-r2)
- [Video Handling (MVP)](#video-handling-mvp)
- [Data Fields](#data-fields)
- [Related Documentation](#related-documentation)

## Overview

The file repository provides course-related files (recordings, PDFs, manuals, etc.) for download. Files are linked per course (`context_type` `course_material`) and stored in Cloudflare R2. Admins set **expiration** per file: fixed calendar date or N days after the course `batch_end_date` (see admin course detail → Course Takes → Save materials). New uploads default to `after_course` with env-driven days (`DEFAULT_MATERIAL_EXPIRATION_DAYS_AFTER_COURSE_END`, fallback 14). Expired files return 403 from [`/api/files/stream-url`](../../src/app/api/files/stream-url/route.ts) and are hidden from the student course materials list.

**Key Points:**

- Files are organized per course and grouped in UI by **batch/topic** using title prefix convention (`[Group] File Name`) without schema changes.
- Supported types in admin/student UI: .mp4, .pdf, .zip, .rar, .xlsx, .ppt, .pptx.
- Storage: Cloudflare R2 (S3-compatible).
- Video MVP: private YouTube/Vimeo link or direct download.
- Expiration: `expiration_date` on `t_files`; logic in [`material-expiration.ts`](../../src/lib/material-expiration.ts).
- Default expiration for new materials is configurable via env and exposed through [`/api/config`](../../src/app/api/config/route.ts).

## Structure (Batch / Topic)

- Files are grouped by **class batch** or **topic** (e.g. "Batch Jan 2025", "Topic: Geostatistics Intro") at application layer.
- Admin sets group via `Batch/Topic` input in course materials editor.
- Persisted representation uses title prefix convention: `[Group Name] Material Name`.
- Student materials render grouped sections with fallback `Ungrouped`.

## File Types

| Type | Extension(s) | Use |
| ---- | ------------ | --- |
| Video | .mp4 | Recordings; MVP: private YouTube/Vimeo or direct download from R2. |
| Document | .pdf | Manuals, slides, handouts. |
| Archive | .zip, .rar | Bundles of files. |
| Spreadsheet | .xlsx | Data, templates. |
| Presentation | .ppt, .pptx | Slides. |

- Upload and download use R2 for binary files; for video MVP, a link (e.g. `video_url`) can point to a private YouTube or Vimeo URL instead of storing in R2.

## Storage (Cloudflare R2)

- **Role:** R2 is the object store for file repository (videos, PDFs, zip, etc.).
- **API:** S3-compatible; use an S3 client (e.g. AWS SDK or R2-specific client) with R2 endpoint and credentials.
- **Flow:** Upload: API route receives file, uploads to R2, saves metadata (e.g. `storage_key`, `context_type`, `context_id`, `file_type`) in PostgreSQL. Download: API route looks up metadata, generates presigned or temporary URL for R2, returns URL to client (or streams).
- **Cleanup Cron:** [`/api/cron/files/cleanup-expired`](../../src/app/api/cron/files/cleanup-expired/route.ts) deletes R2 objects when `expiration_date <= now - 1 day`, then marks metadata inaccessible by setting `storage_key = null` and refreshing `expiration_date = now`.
- **Frontend Safety:** when an object was cleaned up or already expired, UI download actions show controlled failure messaging instead of crashing.

## Video Handling (MVP)

- **Option A:** Store video file in R2; user gets a presigned/temporary download or stream URL.
- **Option B:** Store a private YouTube or Vimeo link in the database; user sees an embedded player or link to open the video.

Heavy CAD/maps/manuals can be R2; large recordings can be R2 or external link per MVP choice.

## Data Fields

File metadata (snake_case):

- `id` — Primary key.
- `context_type` — Use case: course_material, course_recording, instructor_cv, landing_gallery, payment_proof.
- `context_id` — Owning entity id (course/instructor UUID).
- `file_type` — e.g. mp4, pdf, zip, rar, xlsx, ppt.
- `storage_key` — Key/path in R2: `{context_type}/{context_id}/{timestamp}-{random}-{base}.ext` (root per FILE_CONTEXT_TYPES; or null if video_url used).
- `video_url` — Optional; private YouTube/Vimeo link for MVP.
- `title`, `created_at` (`title` may include `[Group]` prefix for UI grouping).
- `expiration_date` — optional timestamptz; access denied after this instant for students.
- `storage_key` — set to `null` by cleanup cron after R2 object deletion to prevent broken presigned URL generation.

See [data-overview.md](../data-model/data-overview.md) and [db-schema-t-files.md](../data-model/db-schema-t-files.md).

## Related Documentation

### In This Directory

- [PRD Summary](./feat-prd-summary.md)
- [feat-registration](./feat-registration.md)
- [feat-schedule](./feat-schedule.md)
- [feat-certificates](./feat-certificates.md)

### Related Topics

- [Data model overview](../data-model/data-overview.md) — File entity
- [API overview](./api-overview.md) — Files API area
- [Architecture overview](../architecture/arch-overview.md) — R2

### See Also

- [File repository implementation (step-by-step)](./feat-file-repository-implementation.md) — upload, stream URL, service layer, API routes
- [Documentation structure](../README.md)

---

**Document Length:** ~118 lines | **Last Updated:** 2026-03-20
