# File Repository Implementation: Video Preview & File Saving

[Home](../README.md) > [Features](./README.md) > File Repository Implementation

## Table of Contents

- [Overview](#overview)
- [Should We Use a Service?](#should-we-use-a-service)
- [Step-by-Step Implementation](#step-by-step-implementation)
- [Image compression and WebP](#image-compression-and-webp)
- [Multipart upload (large files)](#multipart-upload-large-files)
- [API Summary](#api-summary)
- [Frontend Usage](#frontend-usage)
- [Related Documentation](#related-documentation)

## Overview

This document is the step-by-step guide to implement the file repository for **video preview** (streaming via presigned URLs) and **file saving** (upload via presigned PUT). The app uses Next.js Route Handlers, a **FileRepositoryService** in `src/lib`, Cloudflare R2, and Supabase PostgreSQL for metadata (`t_files`).

**Key points:**

- Upload: browser gets a presigned PUT URL from your API and uploads **directly to R2** (no large request body through Railway). For files over 100MB, **multipart upload** is used (chunked parts with progress).
- Preview: API returns a presigned GET URL for the object; the frontend uses it as `video` `src` or for download.
- All R2 and file-metadata logic lives in **FileRepositoryService**; Route Handlers only validate auth and call the service.

## Should We Use a Service?

**Yes.** Use a dedicated service for:

- **Single place** for R2 key layout, presigning, and metadata rules.
- **Reuse** from Route Handlers and (if needed) server actions.
- **Testability** (mock R2 and metadata in tests).
- **No R2/S3 logic in route handlers** — handlers stay thin (auth + call service + return JSON).

The service lives in **`src/lib/file-repository.service.ts`** and uses **`src/lib/r2.ts`** for the S3-compatible R2 client and presigning. Route Handlers under `src/app/api/files/` call the service only.

## Step-by-Step Implementation

### Step 1: Environment variables

Add to `.env.local` (and Railway env):

```env
# Cloudflare R2 (S3-compatible)
R2_ACCOUNT_ID=your_account_id
R2_ACCESS_KEY_ID=your_r2_access_key
R2_SECRET_ACCESS_KEY=your_r2_secret_key
R2_BUCKET_NAME=aksara-file-repository
R2_PUBLIC_URL=
```

- **R2_PUBLIC_URL**: Leave empty to use the default R2 endpoint for presigned URLs. If you attach a custom domain to the bucket, set this to that base URL and use it when building presigned URLs (implementation can support this later).
- Get credentials: Cloudflare Dashboard → R2 → Manage R2 API Tokens.

**Course file limits (optional):**

| Variable                 | Default | Description                                                |
| ------------------------ | ------- | ---------------------------------------------------------- |
| MAX_COURSE_FILE_SIZE_GB  | 5       | Max size in GB per single file (course_material, course_recording). |
| MAX_COURSE_STORAGE_GB    | 5       | Max total storage in GB per course (materials + recordings combined). |

- For `course_material` and `course_recording`, the upload-url route enforces: (1) per-file size ≤ MAX_COURSE_FILE_SIZE_GB, (2) course total (existing + new file) ≤ MAX_COURSE_STORAGE_GB. Other context types (instructor_cv, payment_proof, landing_gallery) use their existing limits.
- For `course_recording` with `contextId: "new-session"`, the client must send `courseId` in the request body so the server can check the per-course quota.

### Step 2: Install dependencies

```bash
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
```

For DB (when you add it): `typeorm`, `pg`, and Supabase connection string.

### Step 3: R2 client (`src/lib/r2.ts`)

- Create S3Client with R2 endpoint and credentials.
- Export:
  - `getPresignedUploadUrl(key, expiresIn)` → presigned PUT URL for upload.
  - `getPresignedReadUrl(key, expiresIn)` → presigned GET URL for streaming/download.
- Use region `"auto"` and endpoint `https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com`.

### Step 4: File metadata store (database)

- Table: **`t_files`** (see [Data fields](#data-fields) in feat-file-repository.md).
- Columns: `id` (uuid), `context_type`, `context_id`, `file_type`, `storage_key`, `video_url` (optional), `title`, `created_at` (timestamptz).
- Define a **FileMetadataRepository** interface (or TypeORM repository) that the service uses: `insert`, `findByContext`, `findById`, `update`, `delete`.

Create the table in Supabase (SQL or migration). Full DDL: [db-schema-t-files.md](../data-model/db-schema-t-files.md).

### Step 5: FileRepositoryService (`src/lib/file-repository.service.ts`)

The service should:

1. **getUploadUrl(params)**  
   - Input: `contextType`, `contextId`, `fileType`, `filename` (original name).  
   - Build R2 key: `{contextType}/{contextId}/{timestamp}-{random}-{base}.ext` via `buildStorageKey` (root `/{context_type}` per FILE_CONTEXT_TYPES; no `files/` prefix).  
   - Get presigned PUT URL from `r2.getPresignedUploadUrl(key, 3600)`.  
   - Optionally insert a row in `t_files` with `storage_key`, `context_type`, `context_id`, `file_type`, `status: 'pending'` (if you add status).  
   - Return `{ uploadUrl, key }` (and optionally `fileId`).

2. **completeUpload(fileId, optional metadata)**  
   - After client uploads, call HeadObject on R2 for `storage_key` to confirm object exists.  
   - Update `t_files` (e.g. set `title`, or mark ready).  
   - Return updated file record.

3. **getStreamUrl(fileId, expiresIn)**  
   - Load file row by id; ensure user is allowed to access (e.g. by course/registration).  
   - If `storage_key` is set, return `r2.getPresignedReadUrl(storage_key, expiresIn)`.  
   - If `video_url` is set (external link), return that instead of R2 URL.

4. **listByContext(contextType, contextId)**  
   - Query `t_files` by `context_type` and `context_id`.  
   - Return list of file metadata (id, title, file_type, storage_key, video_url, created_at).

5. **deleteFile(fileId)**  
   - Load file, delete object from R2 (if `storage_key`), delete row from `t_files`.

6. **uploadPaymentProof(paymentId, fileBuffer, filename, contentType)**  
   - Server-side upload for checkout payment proof. Images are compressed and converted to WebP via `src/lib/image-process.ts` (sharp: resize if over 1920px, then WebP quality 82). Stored in R2 under `payment_proof/{paymentId}/{timestamp}-{random}-{base}.ext` (same key format as `buildStorageKey`); metadata `file_type: 'webp'`. If the buffer is not a supported image type or sharp fails, the file is stored as-is with original extension and content type.

Use a **metadata store interface** so the service is not tied to TypeORM: inject a small adapter that implements `insert`, `findById`, `findByContext`, `update`, `delete`. The Route Handlers pass the concrete implementation (e.g. TypeORM repo wrapper).

### Image compression and WebP

- **R2 (payment proof):** Payment proof images uploaded via checkout are processed server-side in **`src/lib/image-process.ts`** (sharp): decode → resize if larger than 1920px → convert to WebP (quality 82) → store in R2 with `.webp` key and `Content-Type: image/webp`. This reduces storage and keeps URLs consistent. If the upload is not a supported image or processing fails, the original buffer is stored unchanged.
- **Base64 in DB (instructor avatar, course image):** Instructor avatars and course cover images stored as data URLs in `m_instructors.avatar_url` and `m_courses.image_url` are compressed and converted to WebP in the browser via **`src/lib/client-image-compress.ts`** (canvas: resize, then `toDataURL('image/webp', quality)` with a quality loop to stay under size limits; JPEG fallback if WebP is not supported). Used by InstructorModal, CourseInfoCard, and CreateCourseModal. Existing rows with JPEG/PNG data URLs remain valid; new uploads are WebP (or JPEG fallback).

### Step 6: API routes

| Method | Path | Purpose |
|--------|------|--------|
| POST | `/api/files/upload-url` | Body: `contextType`, `contextId`, `fileType`, `filename`, optional `fileSize`. For course_recording, optional `courseId` (required when contextId is `new-session`). Course uploads validated against MAX_COURSE_FILE_SIZE_GB and MAX_COURSE_STORAGE_GB. If `fileSize` > 100MB (and not payment_proof), returns multipart payload; else returns `{ uploadUrl, key, fileId }`. |
| GET  | `/api/config`          | Returns `max_course_file_size_bytes`, `max_course_storage_bytes`, `max_course_file_size_gb`, `max_course_storage_gb` from env (for client-side validation and UI). |
| GET | `/api/files/multipart/part-url?fileId=&partNumber=` | Returns `{ url }` for one part (multipart uploads only). |
| POST | `/api/files/complete-upload` | Body: `fileId`, optional `title`, `file_size`. For multipart: include `uploadId` and `parts: [{ partNumber, etag }]`. Confirms object in R2 and updates metadata. |
| GET | `/api/files/stream-url?id=<fileId>` | Returns `{ url }` (presigned or video_url). Use as `video` src or download. |
| GET | `/api/files/stream?key=<r2-key>` | Stream by raw R2 key. Redirects to presigned URL. Used when client has key (e.g. SessionSchedule, RecordingsTab). |
| GET | `/api/files?contextType=<type>&contextId=<id>` | List files for context. |
| GET | `/api/files/[id]` | Get one file metadata. |
| DELETE | `/api/files/[id]` | Delete file from R2 and DB (admin only). |

- All routes: validate Supabase Auth (session or JWT). List/stream: user must have access to the course (e.g. approved registration). Upload/delete: admin or allowed role.
- Handlers only: parse body/query, check auth, call FileRepositoryService, return JSON.

### Step 7: Frontend — upload flow

1. User selects file; frontend calls `POST /api/files/upload-url` with `contextType`, `contextId`, `fileType`, `filename`, and `fileSize`.
2. If response has `multipart: true`: for each part, GET part URL from `/api/files/multipart/part-url`, PUT part blob (slice of file) via XHR to read ETag, then call `POST /api/files/complete-upload` with `fileId`, `uploadId`, and `parts: [{ partNumber, etag }]`. Progress = (parts done / partCount).
3. If response has `uploadUrl`: single PUT to `uploadUrl` (e.g. via XHR for progress), then `POST /api/files/complete-upload` with `fileId` and optional `title`, `file_size`.
4. Use **`uploadFileToR2`** in `src/lib/multipart-upload.ts` so both flows are handled; pass the upload-url response and optional `onProgress(percent)`.

### Step 8: Frontend — video preview

1. Get `fileId` (e.g. from list or route param).
2. Call `GET /api/files/stream-url?id=<fileId>`.
3. Set `video.src = data.url` (or use in Video.js / HLS.js if you add HLS later).
4. Presigned URLs support Range requests, so seeking works.

### Step 9: Railway

- Set the same env vars in Railway. No special config needed; upload and streaming go browser ↔ R2 for the binary, so request size and timeout limits on Railway do not apply to the file itself.

## Multipart upload (large files)

For files **over 100MB**, the server uses S3/R2 multipart upload so that:

- The file is sent in **chunks** (20MB per part); each part gets its own presigned URL.
- **Progress** can be reported per part (e.g. "Uploading… 45%").
- Single-PUT URL expiry (1h) is less of an issue because each part is uploaded shortly after its URL is requested.

**Threshold and part size:** `MULTIPART_THRESHOLD_BYTES = 100 * 1024 * 1024` (100MB). Files at or below this use the single presigned PUT. Part size is `MULTIPART_PART_SIZE_BYTES = 20 * 1024 * 1024` (20MB). Multipart is not used for `payment_proof` context.

**Flow:** `POST /api/files/upload-url` with `fileSize` → if large, response is `{ multipart: true, fileId, uploadId, key, partSize, partCount }`. Client requests `GET /api/files/multipart/part-url?fileId=&partNumber=` for each part, PUTs the part slice to the returned URL, reads `ETag` from the response header, then `POST /api/files/complete-upload` with `uploadId` and `parts`. Metadata is stored in `t_files` with `upload_id` set until complete; then `upload_id` is cleared.

**R2 CORS (required for multipart):** The browser sends part uploads directly to R2 (cross-origin). To read the `ETag` response header and complete the multipart upload, the bucket CORS policy must expose it. In Cloudflare Dashboard → R2 → your bucket → **Settings** → **CORS policy**, add a rule that includes **ExposeHeaders: `ETag`**. Example CORS JSON:

```json
[
  {
    "AllowedOrigins": ["*"],
    "AllowedMethods": ["GET", "PUT", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"]
  }
]
```

Use your app origin(s) in `AllowedOrigins` in production instead of `"*"`. Without `ETag` in `ExposeHeaders`, you will see "No ETag in part response" when uploading files over 100MB.

## API Summary

- **Upload (small):** Presigned PUT from `/api/files/upload-url` (no or small `fileSize`) → client PUTs to R2 → `/api/files/complete-upload` to finalize metadata.
- **Upload (large):** `/api/files/upload-url` with `fileSize` > 100MB returns multipart init; client gets part URLs, PUTs each part, then `/api/files/complete-upload` with `uploadId` and `parts`.
- **Preview / download:** Presigned GET from `/api/files/stream-url?id=...` → use URL in `<video>` or download link.
- **List:** `GET /api/files?contextType=...&contextId=...` for repository UI.
- **Delete:** `DELETE /api/files/[id]` for admin.

## Frontend Usage

- **Upload:** Use `FileUpload` in `src/components/files/FileUpload.tsx` — pass `contextType` and `contextId`; it calls upload-url → PUT → complete-upload. Optional `onSuccess(fileId)`, `onError(message)`.
- **Video preview:** Use `VideoPreview` in `src/components/files/VideoPreview.tsx` — pass `fileId`; it fetches `stream-url` and renders `<video src={url} controls />`. For non-video types, fetch `stream-url` and use the URL as a download link.
- **List:** `GET /api/files?contextType=...&contextId=...` then render list; use `fileId` with `VideoPreview` or a download link using the same stream-url.

## How to test

1. **R2 (required for upload/stream):** Create a bucket in Cloudflare R2 and set env vars: `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`. Without these, `upload-url` and `stream-url` will throw at runtime.
2. **Dev page:** Run the app and open **`/dev/files`**. Set context type (e.g. course_material) and context ID (e.g. course UUID), then:
   - Click "Choose file" and pick a video or PDF.
   - After upload, the file appears in the list; videos show an inline player (stream URL), others get an "Open / download" link.
   - Use "Refresh" to re-fetch the list and "Delete" to remove a file.
3. **API only (curl):**
   - Upload: `POST /api/files/upload-url` with JSON `{ "contextType": "course_material", "contextId": "<uuid>", "fileType": "mp4", "filename": "test.mp4" }` → get `uploadUrl` and `fileId`; then `curl -X PUT -T test.mp4 -H "Content-Type: video/mp4" "<uploadUrl>"`; then `POST /api/files/complete-upload` with `{ "fileId": "<fileId>" }`.
   - Stream URL: `GET /api/files/stream-url?id=<fileId>`.
   - List: `GET /api/files?contextType=course_material&contextId=<uuid>`.

## Related Documentation

### In This Directory

- [File Repository (feature)](./feat-file-repository.md)
- [PRD Summary](./feat-prd-summary.md)

### Related Topics

- [Data model overview](../data-model/data-overview.md) — File entity
- [API overview](./api-overview.md)
- [Architecture overview](../architecture/arch-overview.md)
- [Database overview](../data-model/db-overview.md)

---

**Document Length:** ~215 lines | **Last Updated:** 2025-03-19
