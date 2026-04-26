# Architecture Overview

[Home](../README.md) > [Architecture](./README.md) > Architecture Overview

## Table of Contents

- [Overview](#overview)
- [Target Stack](#target-stack)
- [System Architecture](#system-architecture)
- [User and Admin Flows](#user-and-admin-flows)
- [Integrations](#integrations)
- [Timezone Handling](#timezone-handling)
- [Directory Layout](#directory-layout)
- [Related Documentation](#related-documentation)

## Overview

aksara-karir-lms is a web-based LMS. The target architecture is a single Next.js application (frontend and API routes) deployed on Railway, using Supabase for PostgreSQL and Auth, Cloudflare R2 for file storage, and integrations for Zoom, WAHA (WhatsApp), and Google Calendar. All datetime values are stored as UTC (`timestamptz`) and displayed in WIB/WITA/WIT using date-fns.

**Key Points:**

- Next.js 16 (App Router) with Tailwind CSS and shadcn/ui for the frontend.
- Backend logic in Next.js API routes (Route Handlers) and server actions; no separate backend service.
- Supabase provides PostgreSQL (via TypeORM) and Auth; Cloudflare R2 provides S3-compatible object storage for the file repository.
- Backend, database, and file-repository code live in this repo: `src/db/entities/`, `src/lib/db/`, `src/lib/r2.ts`, `src/app/api/`.

## Target Stack

| Layer | Choice |
| ----- | ------ |
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui |
| **Backend** | Next.js API routes (App Router Route Handlers), server actions |
| **Hosting** | Railway |
| **Database** | Supabase (PostgreSQL); TypeORM |
| **Auth** | Supabase Auth |
| **File repository** | Cloudflare R2 (S3-compatible) |
| **Timezone** | PostgreSQL `timestamptz`; date-fns for WIB/WITA/WIT display |

## System Architecture

```mermaid
graph TB
    subgraph Browser["Browser"]
        NextApp["Next.js App\nTailwind + shadcn/ui"]
    end

    subgraph Railway["Railway"]
        API["API Routes\nRoute Handlers"]
    end

    subgraph Supabase["Supabase"]
        PG["PostgreSQL"]
        Auth["Supabase Auth"]
    end

    subgraph Storage["Cloudflare R2"]
        R2["File Repository\nvideos, PDFs, etc."]
    end

    User["User"] --> NextApp
    Admin["Admin"] --> NextApp
    NextApp --> API
    API --> PG
    API --> Auth
    API --> R2
```

- User and Admin interact with the Next.js app in the browser.
- The app calls API routes (and server actions) for data and file operations.
- API routes use TypeORM to talk to Supabase PostgreSQL and Supabase Auth for identity; they use R2 for file upload/download.
- Railway runs the Next.js app; Supabase and R2 are external services.

## User and Admin Flows

```mermaid
flowchart LR
    subgraph UserFlow["User Flow"]
        U1[View courses] --> U2[Register]
        U2 --> U3[Dashboard cards]
        U3 --> U4[Join Zoom]
        U3 --> U5[Add to Calendar]
        U3 --> U6[Download files]
        U6 --> U7[Download certificate]
    end

    subgraph AdminFlow["Admin Flow"]
        A1[Approve/Reject] --> A2[Export Excel]
        A2 --> A3[Upload files]
        A3 --> A4[Mark completed]
        A4 --> A5[Certificate generated]
    end
```

- **User:** View courses, register, see dashboard cards, join Zoom (when active), add to Google Calendar, download files, download certificate after completion.
- **Admin:** Approve or reject registrations, export attendees to Excel, upload files to R2, mark users completed (from Zoom attendance); system generates certificates.

## Integrations

| Integration | Purpose |
| ---------- | ------- |
| **Zoom** | Session link stored per schedule; "Join" button opens Zoom when active (15 min before start). |
| **WAHA** | WhatsApp HTTP API; used to send "1 hour before class" reminders. |
| **Google Calendar** | OAuth + Calendar API; user can add a session (date, time, Zoom link) with one click. |
| **Cloudflare R2** | S3-compatible API; store and serve course files (videos, PDFs, etc.). |

## Timezone Handling

- **Storage:** All datetime columns use PostgreSQL `timestamptz` (UTC).
- **Display:** Use date-fns (and optionally timezone helpers) to format and display in WIB (UTC+7), WITA (UTC+8), or WIT (UTC+9) as needed.
- **Join button:** "Active 15 minutes before" is computed from stored `timestamptz` and current time (or user-selected zone).

## Directory Layout (app)

- `src/app/` — App Router: `layout.tsx`, `page.tsx`, routes, `api/` for Route Handlers
- `src/db/entities/` — TypeORM entities (User, Course, Registration, Schedule, TFile, Certificate, Instructor, Payment, Feedback)
- `src/lib/` — DataSource (`lib/db/data-source.ts`), R2 client, file-repository server
- `public/` — Static assets
- Root config: `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, Tailwind config

## Related Documentation

### In This Directory

- [Architecture README](./README.md)

### Related Topics

- [PRD Summary](../features/feat-prd-summary.md)
- [Data model overview](../data-model/data-overview.md)
- [API overview](../features/api-overview.md)
- [Database overview](../data-model/db-overview.md)
- [Frontend stack](./frontend-stack.md)

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~140 lines | **Last Updated:** 2025-01-31
