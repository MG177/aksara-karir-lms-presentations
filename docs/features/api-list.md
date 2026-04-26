# API List — Request and Response

[Home](../README.md) > [Features](./README.md) > API List

## Table of Contents

- [Overview](#overview)
- [Dev / health](#dev--health)
- [Auth / Profile](#auth--profile)
- [Courses](#courses)
- [Registration / Enrollments](#registration--enrollments)
- [Schedule](#schedule)
- [Files API](#files-api)
- [Certificates](#certificates)
- [Admin / Courses](#admin--courses)
- [Cron](#cron)
- [Webhooks](#webhooks)
- [Error Responses](#error-responses)
- [Related Documentation](#related-documentation)

## Overview

All API routes are under `/api`. Base URL is the app origin (e.g. `http://localhost:3000`). JSON bodies: request fields use camelCase; response fields use snake_case to align with DB. **Status:** Files API, Certificates (image/download, admin), Admin Courses, Admin Payment Proof, Admin Instructor CV, and Cron routes are implemented. Auth, Courses catalog, Registration/Enrollments, Schedule sessions, and Certificate verify/list are partially implemented or planned.

---

## Dev / health

### Database ping

**`GET /api/dev/db-ping`**

Check that the app can reach the Supabase PostgreSQL database. Returns 200 with a simple payload when the connection succeeds; 500 when it fails. Intended for development or health checks.

**Response: 200 OK**

```json
{
  "ok": true,
  "database": "postgres",
  "message": "pong"
}
```

**Error responses:** 500 (connection failed); body includes `{ "ok": false, "error": "..." }`.

---

## Auth / Profile

_Planned._ Auth is Supabase Auth (session/JWT). These endpoints assume a valid session unless noted.

### Register or update profile

**`POST /api/auth/register`** (or **`PUT /api/me/profile`**)

One-time registration or profile update: full_name, company_or_school, job_title, phone_wa, email. Creates or updates `m_users`. No body required if using Supabase Auth sign-up; optional body for profile fields after sign-up.

**Request body**

| Field             | Type   | Required | Description                      |
| ----------------- | ------ | -------- | -------------------------------- |
| full_name         | string | No\*     | Display name.                    |
| company_or_school | string | No       | Company, college, or university. |
| job_title         | string | No       | Job title.                       |
| phone_wa          | string | No       | WhatsApp number (reminders).     |
| email             | string | No\*     | Email (often from auth).         |

\*At least identity (email) or full_name typically required for registration.

**Response: 200 OK**

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "role": "student",
  "full_name": "Jane Doe",
  "company_or_school": "Acme Corp",
  "job_title": "Engineer",
  "phone_wa": "+62812345678",
  "created_at": "2025-02-04T12:00:00.000Z",
  "updated_at": "2025-02-04T12:00:00.000Z"
}
```

**Error responses:** 400 (validation), 401 (unauthenticated), 500.

---

### Get my profile

**`GET /api/me/profile`**

Return the current user's profile from `m_users`.

**Response: 200 OK**

Same shape as **Register or update profile** response.

**Error responses:** 401 (unauthenticated), 404 (no profile), 500.

---

## Courses

_Planned._ Course catalog for browsing and enrollment.

### List courses (catalog)

**`GET /api/courses`**

List courses for catalog display. Supports pagination and optional search.

**Query parameters**

| Name   | Type   | Required | Description                  |
| ------ | ------ | -------- | ---------------------------- |
| page   | number | No       | Page (1-based).              |
| limit  | number | No       | Page size (default e.g. 12). |
| search | string | No       | Search by title/description. |

**Response: 200 OK**

```json
{
  "data": [
    {
      "id": "uuid",
      "title": "Intro to Geostatistics",
      "description": "...",
      "created_at": "2025-02-04T12:00:00.000Z",
      "updated_at": "2025-02-04T12:00:00.000Z"
    }
  ],
  "total": 42,
  "page": 1,
  "limit": 12
}
```

**Error responses:** 500.

---

### Get course by ID

**`GET /api/courses/[id]`**

Fetch a single course for detail page.

**Path parameters**

| Name     | Type   | Required | Description   |
| -------- | ------ | -------- | ------------- |
| id | string | Yes      | Course UUID. |

**Response: 200 OK**

Single course object (same shape as list item above).

**Error responses:** 404 (not found), 500.

---

## Registration / Enrollments

_Planned._ Enrollment is created when user pays for a course. Admin lists enrollments and exports attendees.

### Initiate enrollment (get payment URL)

**`POST /api/courses/[courseId]/enroll`**

User has selected a course; create a pending enrollment (or payment intent) and return a URL (or client payload) so the user can complete payment. After payment, the provider calls the payment webhook or the client calls **Create enrollment (after payment)**. Requires auth.

**Path parameters**

| Name     | Type   | Required | Description   |
| -------- | ------ | -------- | ------------- |
| courseId | string | Yes      | Course UUID.  |

**Request body**

Optional: `{ "returnUrl": "...", "cancelUrl": "..." }` for redirect after payment.

**Response: 200 OK**

```json
{
  "enrollment_id": "uuid",
  "payment_url": "https://payment-provider/...",
  "status": "pending_payment"
}
```

Alternatively, for client-side payment SDK: `{ "enrollment_id": "uuid", "client_secret": "...", "order_id": "..." }`.

**Error responses:** 400 (e.g. already enrolled), 401, 404 (course not found), 500.

---

### Create enrollment (after payment)

**`POST /api/enrollments`**

Create or update a registration row after payment confirmation. Called by payment webhook or after client-side payment success. Requires auth.

**Request body**

| Field    | Type   | Required | Description                      |
| -------- | ------ | -------- | -------------------------------- |
| courseId | string | Yes      | Course UUID.                     |
| status   | string | No       | Default `paid`.                  |
| paidAt   | string | No       | ISO 8601 datetime (default now). |

**Response: 201 Created**

```json
{
  "id": "uuid",
  "user_id": "uuid",
  "course_id": "uuid",
  "status": "paid",
  "paid_at": "2025-02-04T12:00:00.000Z",
  "created_at": "2025-02-04T12:00:00.000Z",
  "updated_at": "2025-02-04T12:00:00.000Z"
}
```

**Error responses:** 400 (e.g. already enrolled), 401, 404 (course not found), 500.

---

### List my enrollments

**`GET /api/me/enrollments`**

List current user's enrollments (for dashboard). Optionally filter by status.

**Query parameters**

| Name   | Type   | Required | Description               |
| ------ | ------ | -------- | ------------------------- |
| status | string | No       | e.g. `paid`, `completed`. |

**Response: 200 OK**

```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "course_id": "uuid",
    "status": "paid",
    "paid_at": "2025-02-04T12:00:00.000Z",
    "created_at": "2025-02-04T12:00:00.000Z",
    "updated_at": "2025-02-04T12:00:00.000Z",
    "course": {
      "id": "uuid",
      "title": "Intro to Geostatistics"
    }
  }
]
```

**Error responses:** 401, 500.

---

### List enrollments for course (admin)

**`GET /api/admin/courses/[courseId]/enrollments`**

List enrollments for a course with user details. Admin only.

**Query parameters**

| Name   | Type   | Required | Description               |
| ------ | ------ | -------- | ------------------------- |
| status | string | No       | e.g. `paid`, `completed`. |

**Response: 200 OK**

```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "course_id": "uuid",
    "status": "paid",
    "paid_at": "2025-02-04T12:00:00.000Z",
    "created_at": "2025-02-04T12:00:00.000Z",
    "updated_at": "2025-02-04T12:00:00.000Z",
    "user": {
      "id": "uuid",
      "full_name": "Jane Doe",
      "email": "jane@example.com",
      "phone_wa": "+62812345678",
      "company_or_school": "Acme Corp",
      "job_title": "Engineer"
    }
  }
]
```

**Error responses:** 401, 403 (not admin), 404 (course not found), 500.

---

### Export attendees (admin)

**`GET /api/admin/courses/[courseId]/export-attendees`**

Export paid attendees for a course as Excel. Admin only. Response is a file download (e.g. `Content-Disposition: attachment; filename="attendees-{courseId}.xlsx"`).

**Query parameters**

| Name   | Type   | Required | Description       |
| ------ | ------ | -------- | ----------------- |
| format | string | No       | `xlsx` (default). |

**Response: 200 OK**

Binary: Excel file. Headers include `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`.

**Error responses:** 401, 403, 404, 500.

---

## Schedule

_Planned._ User's registered sessions (dashboard cards), Join (Zoom), WAHA reminder is backend cron.

### List my sessions

**`GET /api/me/sessions`**

List upcoming (and optionally past) sessions for the current user's enrolled courses. Used for dashboard cards. Each session includes course title, starts_at, ends_at, zoom_link; Join is active 15 minutes before starts_at.

**Query parameters**

| Name  | Type   | Required | Description                     |
| ----- | ------ | -------- | ------------------------------- |
| from  | string | No       | ISO 8601 date (default today).  |
| to    | string | No       | ISO 8601 date.                  |
| limit | number | No       | Max sessions (default e.g. 20). |

**Response: 200 OK**

```json
[
  {
    "id": "uuid",
    "course_id": "uuid",
    "starts_at": "2025-02-10T02:00:00.000Z",
    "ends_at": "2025-02-10T04:00:00.000Z",
    "zoom_link": "https://zoom.us/j/...",
    "created_at": "2025-02-04T12:00:00.000Z",
    "updated_at": "2025-02-04T12:00:00.000Z",
    "course": {
      "id": "uuid",
      "title": "Intro to Geostatistics"
    }
  }
]
```

**Error responses:** 401, 500.

---

### Get session by ID

**`GET /api/sessions/[id]`**

Fetch a single session (e.g. for Join or Add to Calendar). Caller must have access (enrolled in the course).

**Response: 200 OK**

Single session object with `course` (same shape as list item above).

**Error responses:** 401, 403 (not enrolled), 404, 500.

---

## Files API

**Implemented.** Base path: `/api/files`.

### List files by course

**`GET /api/files`**

List files for a context (e.g. course materials, instructor CVs, landing gallery).

**Query parameters**

| Name        | Type   | Required | Description                                        |
| ----------- | ------ | -------- | -------------------------------------------------- |
| contextType | string | Yes      | One of: course_material, course_recording, instructor_cv, landing_gallery, payment_proof. |
| contextId   | string | Yes      | Owning entity id (course/instructor UUID). |

Backward compat: if `courseId` is provided and context params are omitted, treated as `contextType=course_material`, `contextId=courseId`.

**Example request**

```
GET /api/files?contextType=course_material&contextId=course-123
```

**Response: 200 OK**

Array of file records.

```json
[
  {
    "id": "uuid",
    "context_type": "course_material",
    "context_id": "course-123",
    "file_type": "video",
    "storage_key": "course_material/course-123/uuid-abc.mp4",
    "video_url": null,
    "title": "Intro video",
    "created_at": "2025-02-04T12:00:00.000Z"
  }
]
```

| Field        | Type           | Description                |
| ------------ | -------------- | -------------------------- |
| id           | string         | File record ID.            |
| context_type | string         | Context type.              |
| context_id   | string         | Context entity id.         |
| file_type    | string         | e.g. `video`, `document`.  |
| storage_key  | string \| null | R2 object key.             |
| video_url    | string \| null | Legacy/external video URL. |
| title        | string \| null | Display title.             |
| created_at   | string         | ISO 8601 datetime.         |

**Error responses:** 400 (missing contextType or contextId), 500.

---

### Get file by ID

**`GET /api/files/[id]`**

Fetch a single file record by ID.

**Path parameters**

| Name | Type   | Required | Description     |
| ---- | ------ | -------- | --------------- |
| id   | string | Yes      | File record ID. |

**Example request**

```
GET /api/files/550e8400-e29b-41d4-a716-446655440000
```

**Response: 200 OK**

Single file record (same shape as list item above).

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "context_type": "course_material",
  "context_id": "course-123",
  "file_type": "video",
  "storage_key": "course_material/course-123/uuid-abc.mp4",
  "video_url": null,
  "title": "Intro video",
  "created_at": "2025-02-04T12:00:00.000Z"
}
```

**Error responses:** 400 (missing id), 404 (file not found), 500.

---

### Get upload URL

**`POST /api/files/upload-url`**

Get a presigned URL to upload a file to R2. After uploading with the returned URL, call **Complete upload** with the returned `fileId`.

**Request body**

| Field       | Type   | Required | Description                                         |
| ----------- | ------ | -------- | --------------------------------------------------- |
| contextType | string | Yes      | One of: course_material, course_recording, instructor_cv, landing_gallery, payment_proof. |
| contextId   | string | Yes      | Owning entity id (course/instructor UUID or slug).  |
| fileType    | string | Yes      | e.g. `video`, `document`.                           |
| filename    | string | Yes      | Original filename (used in storage).                |
| fileSize    | number | No       | File size in bytes (used for per-file and per-course quota checks; multipart when large). |
| courseId    | string | For course_recording when contextId is `new-session` | Course UUID; required for quota check when adding a recording to a new (unsaved) session. |

Backward compat: `courseId` alone is treated as `contextType=course_material`, `contextId=courseId`.

**Course upload validation:** For `course_material` and `course_recording`, the server enforces a per-file limit and a per-course total limit (configurable via `MAX_COURSE_FILE_SIZE_GB` and `MAX_COURSE_STORAGE_GB` env, default 5GB). Returns 400 if the file exceeds the per-file limit or if the course total (materials + recordings) would exceed the per-course limit.

**Example request**

```json
{
  "contextType": "course_material",
  "contextId": "course-123",
  "fileType": "video",
  "filename": "intro.mp4"
}
```

**Response: 200 OK**

```json
{
  "uploadUrl": "https://...",
  "key": "course_material/course-123/uuid-intro.mp4",
  "fileId": "550e8400-e29b-41d4-a716-446655440000"
}
```

| Field     | Type   | Description                              |
| --------- | ------ | ---------------------------------------- |
| uploadUrl | string | Presigned PUT URL; upload the file here. |
| key       | string | R2 object key.                           |
| fileId    | string | File record ID; use in complete-upload.  |

**Error responses:** 400 (missing contextType, contextId, fileType, or filename; or invalid contextType; or file/course limit exceeded), 500.

---

### Get config (file limits)

**`GET /api/config`**

Returns course file upload limits from env for client-side validation and UI.

**Response: 200 OK**

```json
{
  "max_course_file_size_bytes": 5368709120,
  "max_course_storage_bytes": 5368709120,
  "max_course_file_size_gb": 5,
  "max_course_storage_gb": 5
}
```

| Field                      | Type   | Description                          |
| -------------------------- | ------ | ------------------------------------ |
| max_course_file_size_bytes | number | Max size in bytes per file.          |
| max_course_storage_bytes   | number | Max total storage in bytes per course. |
| max_course_file_size_gb    | number | Same limit in GB.                    |
| max_course_storage_gb      | number | Same limit in GB.                    |

---

### Complete upload

**`POST /api/files/complete-upload`**

Mark an upload as complete and optionally set the file title. Call after uploading the file to the URL from **Get upload URL**.

**Request body**

| Field  | Type   | Required | Description              |
| ------ | ------ | -------- | ------------------------ |
| fileId | string | Yes      | File ID from upload-url. |
| title  | string | No       | Display title.           |

**Example request**

```json
{
  "fileId": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Intro video"
}
```

**Response: 200 OK**

Updated file record (same shape as **Get file by ID**).

**Error responses:** 400 (missing fileId), 404 (file not found or upload incomplete), 500.

---

### Get multipart part URL

**`GET /api/files/multipart/part-url`**

For multipart uploads (files > 100MB). Returns a presigned URL for one part. Client PUTs the part slice, reads ETag from response, then calls **Complete upload** with `uploadId` and `parts`.

**Query parameters**

| Name       | Type   | Required | Description      |
| ---------- | ------ | -------- | ---------------- |
| fileId     | string | Yes      | File record ID.  |
| partNumber | number | Yes      | Part index (1-based). |

**Response: 200 OK**

```json
{ "url": "https://..." }
```

**Error responses:** 400 (missing params), 404, 500.

---

### Get stream URL (by file ID)

**`GET /api/files/stream-url`**

Get a temporary signed URL to stream or download a file from R2 (e.g. for video playback).

**Query parameters**

| Name | Type   | Required | Description     |
| ---- | ------ | -------- | --------------- |
| id   | string | Yes      | File record ID. |

**Example request**

```
GET /api/files/stream-url?id=550e8400-e29b-41d4-a716-446655440000
```

**Response: 200 OK**

```json
{
  "url": "https://...",
  "contentType": "video/mp4"
}
```

| Field       | Type   | Description                                      |
| ----------- | ------ | ------------------------------------------------ |
| url         | string | Temporary signed URL (e.g. 1h).                  |
| contentType | string | Optional; MIME type when available (not set yet). |

**Error responses:** 400 (missing id), 404 (file not found), 500.

---

### Stream by R2 key (direct)

**`GET /api/files/stream`**

Stream or download a file by its R2 storage key. Used when the client has the raw key (e.g. from file list). Redirects to the presigned R2 URL. Differs from `stream-url` which uses file record ID.

**Query parameters**

| Name | Type   | Required | Description     |
| ---- | ------ | -------- | --------------- |
| key  | string | Yes      | R2 object key.  |

**Response:** 302 redirect to presigned URL, or 400/404.

**Error responses:** 400 (missing key), 404 (object not found), 500.

---

### Delete file

**`DELETE /api/files/[id]`**

Delete a file record and its object in R2.

**Path parameters**

| Name | Type   | Required | Description     |
| ---- | ------ | -------- | --------------- |
| id   | string | Yes      | File record ID. |

**Example request**

```
DELETE /api/files/550e8400-e29b-41d4-a716-446655440000
```

**Response: 200 OK**

```json
{
  "ok": true
}
```

**Error responses:** 400 (missing id), 404 (file not found), 500.

---

## Certificates

Partially implemented: certificate image and download URLs (student and admin). Issue certificate (admin), verify by certificate_id (public), and list my certificates are planned.

### Get certificate image (student) — implemented

**`GET /api/certificates/image`**

Returns the certificate as an image (e.g. PNG) for the current user's registration. Requires auth.

**Query parameters**

| Name           | Type   | Required | Description        |
| -------------- | ------ | -------- | ------------------ |
| registrationId | string | Yes      | Registration UUID. |

**Response:** 200 OK with image body, or 404 if no certificate. **Error responses:** 400 (missing registrationId), 401, 404, 500.

### Get certificate download (student) — implemented

**`GET /api/certificates/download`**

Returns a redirect or signed URL to download the certificate PDF for the current user's registration. Requires auth.

**Query parameters**

| Name           | Type   | Required | Description        |
| -------------- | ------ | -------- | ------------------ |
| registrationId | string | Yes      | Registration UUID. |

**Error responses:** 400 (missing registrationId), 401, 404, 500.

### Get certificate image (admin) — implemented

**`GET /api/admin/certificates/image`**

Admin only. Returns certificate image for a given registration (query param `registrationId`). **Error responses:** 400, 401, 403, 404, 500.

### Get certificate download (admin) — implemented

**`GET /api/admin/certificates/download`**

Admin only. Returns certificate download (e.g. redirect to signed URL) for a given registration (query param `registrationId`). **Error responses:** 400, 401, 403, 404, 500.

### Issue certificate (admin)

**`POST /api/admin/certificates`**

Mark user as completed and issue a certificate. Generates PDF (pdf-lib), stores in R2 or DB; one certificate per user per course. Admin only.

**Request body**

| Field    | Type   | Required | Description  |
| -------- | ------ | -------- | ------------ |
| userId   | string | Yes      | User UUID.   |
| courseId | string | Yes      | Course UUID. |

**Response: 201 Created**

```json
{
  "id": "uuid",
  "user_id": "uuid",
  "course_id": "uuid",
  "certificate_id": "CERT-ABC123",
  "issued_at": "2025-02-04T12:00:00.000Z",
  "created_at": "2025-02-04T12:00:00.000Z"
}
```

**Error responses:** 400 (e.g. certificate already exists), 401, 403, 404 (user/course not found), 500.

---

### Public certificate PDF

**`GET /api/public/certificates/pdf/[id]`**

Public endpoint. Returns the certificate PDF directly. `[id]` is `certificate_id` or `certificate_number`. No auth required. Used for QR scan verification and direct PDF access.

**Response:** 200 OK with PDF body (Content-Type: application/pdf), or 404 if not found.

**Error responses:** 404 (certificate not found), 500.

---

### Verify certificate (public) — planned

**`GET /api/certificates/verify`**

Public verification by certificate_id (e.g. from QR scan). No auth required. Returns JSON with `valid`, `name`, `course_title`, etc. **Not yet implemented** — verification is done via `/verify/[id]` page and `/api/public/certificates/pdf/[id]`.

**Query parameters**

| Name           | Type   | Required | Description     |
| -------------- | ------ | -------- | --------------- |
| certificate_id | string | Yes      | Unique cert ID. |

**Response: 200 OK**

```json
{
  "valid": true,
  "certificate_id": "CERT-ABC123",
  "name": "Jane Doe",
  "course_title": "Intro to Geostatistics",
  "issued_at": "2025-02-04T12:00:00.000Z"
}
```

**Response: 404 or 200 with valid: false** when not found or invalid.

**Error responses:** 400 (missing certificate_id), 500.

---

### List my certificates

**`GET /api/me/certificates`**

List certificates issued to the current user. Requires auth.

**Response: 200 OK**

```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "course_id": "uuid",
    "certificate_id": "CERT-ABC123",
    "issued_at": "2025-02-04T12:00:00.000Z",
    "created_at": "2025-02-04T12:00:00.000Z",
    "course": {
      "id": "uuid",
      "title": "Intro to Geostatistics"
    }
  }
]
```

**Error responses:** 401, 500.

---

### Get certificate download URL

**`GET /api/me/certificates/[id]/download-url`**

Get a temporary signed URL to download the certificate PDF. User must own the certificate.

**Path parameters**

| Name | Type   | Required | Description       |
| ---- | ------ | -------- | ----------------- |
| id   | string | Yes      | Certificate UUID. |

**Response: 200 OK**

```json
{
  "url": "https://...",
  "expires_at": "2025-02-04T13:00:00.000Z"
}
```

**Error responses:** 401, 403 (not owner), 404, 500.

---

## Admin / Courses

**Implemented.** Create and update courses (title, description, image, level, category, price, batch dates, max_count, learning_outcomes, syllabus, WhatsApp link, instructor, sessions, materials).

### Create course

**`POST /api/admin/courses`**

Create a new course. Request body: `title` (required), `description`, `image_url`, `level_label` (beginner | intermediate | advanced | expert | null), `category` (see data model), `price_amount`, `batch_start_date`, `batch_end_date`, `max_count` (default 10), `learning_outcomes` (markdown text), `syllabus` (markdown text), `status` (default draft). Returns `{ "id": "uuid" }`.

### Update course

**`PATCH /api/admin/courses/[id]`**

Update course metadata, sessions, and linked file titles. Replaces all sessions for the course when `sessions` is provided; syncs materials list (file titles, unlink files not in the list). Admin or course context required (auth not fully enforced yet).

**Path parameters**

| Name | Type   | Required | Description   |
| ---- | ------ | -------- | ------------- |
| id   | string | Yes      | Course UUID.  |

**Request body**

| Field             | Type    | Required | Description                                                                 |
| ----------------- | ------- | -------- | --------------------------------------------------------------------------- |
| title             | string  | No       | Course title.                                                               |
| course_code       | string  | No       | Course code (e.g. for display).                                             |
| course_type       | string  | No       | TC, SC, or BC (Training Class, Short Class, Bootcamp).                      |
| description       | string  | No       | Description.                                                                |
| whatsapp_link     | string  | No       | WhatsApp group/contact link.                                                |
| zoom_link         | string  | No       | Course-level Zoom link (optional).                                          |
| image_url         | string  | No       | Card image URL.                                                             |
| level_label       | string  | No       | beginner, intermediate, advanced, expert, or null.                          |
| category          | string  | No       | Course category enum (see data model) or null.                             |
| price_amount      | number  | No       | Price in IDR.                                                               |
| batch_start_date  | string  | No       | ISO or YYYY-MM-DD.                                                          |
| batch_end_date    | string  | No       | ISO or YYYY-MM-DD.                                                          |
| max_count         | number  | No       | Max students (positive integer).                                           |
| learning_outcomes | string  | No       | Markdown text.                                                             |
| syllabus          | string  | No       | Markdown text.                                                             |
| syllabus_items    | array   | No       | Array of `{ title, duration? }`; syllabus items (stored as JSONB).          |
| status            | string  | No       | active, archived, draft.                                                   |
| instructor_id     | string  | No       | UUID of m_instructors; applied to all sessions.                             |
| sessions          | array   | No       | Array of `{ number, title, date, startTime, endTime, zoom_link?, type? }`; replaces existing sessions. |
| materials         | array   | No       | Array of `{ id, fileName }`; file record IDs and display titles; files not listed are unlinked from course. |

**Response: 200 OK**

```json
{
  "ok": true
}
```

**Error responses:** 400 (missing id), 404 (course not found), 500.

---

### Get instructor CV URL (admin) — implemented

**`GET /api/admin/instructors/[id]/cv`**

Admin only. Returns a presigned URL for the instructor's CV file (context_type `instructor_cv`, context_id = instructor id). Response: `{ "url": "https://..." }`. **Error responses:** 400 (missing id), 401, 403, 404 (no CV), 500.

### Get payment proof URL (admin) — implemented

**`GET /api/admin/payment-proof`**

Admin only. Returns a presigned URL for the payment proof image for a registration. **Query parameters:** `registrationId` (required). Optional: `redirect=1` — returns 302 redirect to the proof URL instead of JSON. Response: `{ "url": "https://..." }` (or redirect when `redirect=1`). **Error responses:** 400 (missing registrationId), 401, 403, 404, 500.

---

## Cron

**Implemented.** Backend cron for scheduled tasks.

### Class reminders (WAHA)

**`GET /api/cron/reminders/class`**

Sends WhatsApp reminders approximately 1 hour before class via WAHA. Uses `CRON_SECRET` header for auth (when configured). Intended for cron triggers (e.g. Supabase pg_cron, Vercel Cron).

- **Window:** Schedules where `starts_at` is between `now + 55 minutes` and `now + 65 minutes`.
- **Eligible users:** Registrations with status `paid`, with non-empty `phone_wa`.
- **Deduplication:** One reminder per user per schedule; `t_class_reminder_sent` records sent reminders so the same user is not notified twice for the same session.

**Error responses:** 401 (invalid/missing CRON_SECRET), 500.

---

### Expired file cleanup

**`GET /api/cron/files/cleanup-expired`**

Deletes expired file objects from R2 and marks them inaccessible in DB. Uses `CRON_SECRET` header for auth (when configured). Intended for scheduled execution.

- **Selection:** Rows in `t_files` where `storage_key IS NOT NULL`, `expiration_date IS NOT NULL`, and `expiration_date <= now - 1 day`.
- **Batch size:** Controlled by `CRON_FILE_CLEANUP_BATCH_SIZE` (default `200`).
- **Action per file:** Delete object from R2, then update `t_files` by setting `storage_key = null` and `expiration_date = now`.
- **Response fields:** `scanned`, `deleted_from_r2`, `marked_inaccessible`, `failed`.

**Error responses:** 401 (invalid/missing CRON_SECRET), 500.

---

## Webhooks

_Planned._ Server-to-server callbacks; the caller is an external service (e.g. payment provider), not the frontend.

### Payment webhook

**`POST /api/webhooks/payment`** (or provider-specific path e.g. `/api/webhooks/midtrans`)

Payment provider calls this when payment succeeds (or fails). Verify signature, then create or update enrollment (e.g. set status `paid`, `paid_at`). No auth in the usual sense; verification is via shared secret/signature in headers or body.

**Request:** Provider-dependent (body and headers). Typically includes transaction id, status, order_id (or enrollment_id), amount.

**Response: 200 OK** — Acknowledge receipt so the provider stops retrying.

**Error responses:** 400 (invalid payload/signature), 500.

---

## Error Responses

All endpoints may return JSON error bodies:

| Status | Body shape           | When                               |
| ------ | -------------------- | ---------------------------------- |
| 400    | `{ "error": "..." }` | Bad request (e.g. missing params). |
| 404    | `{ "error": "..." }` | Resource not found.                |
| 500    | `{ "error": "..." }` | Server error.                      |

---

## Related Documentation

### In This Directory

- [Features README](./README.md)
- [API Overview](./api-overview.md)

### Related Topics

- [File repository implementation](./feat-file-repository-implementation.md)
- [Database schema t_files](../data-model/db-schema-t-files.md)
- [Data entities](../data-model/data-entities.md)

---

**Document Length:** ~620 lines | **Last Updated:** 2026-03-20
