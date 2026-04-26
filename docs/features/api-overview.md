# API Overview

[Home](../README.md) > [Features](./README.md) > API Overview

## Table of Contents

- [Overview](#overview)
- [Stack](#stack)
- [Main API Areas](#main-api-areas)
- [Related Documentation](#related-documentation)

## Overview

The backend is implemented as **Next.js API routes** (App Router Route Handlers) and server actions within the same Next.js app. There is no separate backend service. The app uses Supabase for Auth and PostgreSQL (via TypeORM), Cloudflare R2 for file storage, and WAHA for WhatsApp messaging. Implemented routes live under `src/app/api/` (e.g. dev/db-ping, files, admin/courses); see [API List](./api-list.md) for the full API surface including planned endpoints.

**Key Points:**

- Route Handlers live under `src/app/api/` (e.g. `src/app/api/registrations/route.ts`).
- Auth is handled by Supabase Auth (session/JWT); API routes validate the session or token.
- Data access uses TypeORM against Supabase PostgreSQL connection string.
- File upload/download uses Cloudflare R2 (S3-compatible client).
- WAHA is called via HTTP for "1 hour before" reminders and other WhatsApp messages.

## Stack

| Component | Choice |
| --------- | ------ |
| **API layer** | Next.js Route Handlers (App Router), server actions |
| **Auth** | Supabase Auth (session / JWT) |
| **Database** | Supabase PostgreSQL; TypeORM |
| **File storage** | Cloudflare R2 (S3-compatible API) |
| **WhatsApp** | WAHA (WhatsApp HTTP API) |

## Main API Areas

| Area | Purpose |
| ---- | ------- |
| **Registration** | List courses; submit registration (user); approve/reject (admin); export attendees to Excel. |
| **Schedule** | List user’s registered classes/sessions; get session details (start, end, Zoom link); support "Join" button (active 15 min before); trigger WAHA reminder 1 h before. |
| **Files** | List files by course/batch/topic; generate signed or temporary URLs for R2. |
| **Certificates** | Generate PDF (pdf-lib) with name, course_title, date, unique certificate_id, QR; store in R2 or return for download; user downloads from profile. |
| **Exports** | Admin export of attendees (Excel) for a course/batch. |

See [API List](./api-list.md) for implemented endpoints (Files API) with request and response bodies.

## Related Documentation

### In This Directory

- [Features README](./README.md)

### Related Topics

- [Architecture overview](../architecture/arch-overview.md)
- [Database overview](../data-model/db-overview.md)
- [Data model overview](../data-model/data-overview.md)
- [PRD Summary](./feat-prd-summary.md)

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~70 lines | **Last Updated:** 2025-02-08
