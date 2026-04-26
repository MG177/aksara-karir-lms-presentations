# Schema: t_files

[Home](../README.md) > [Data model](./README.md) > t_files

File repository metadata. Binary data is stored in Cloudflare R2; this table holds keys and **context** linkage (reusable for course materials, recordings, instructor CVs, landing gallery, etc.).

## Table

| Column        | Type        | Nullable | Description                                      |
| ------------- | ----------- | -------- | ------------------------------------------------ |
| id            | UUID        | NOT NULL | Primary key (default gen_random_uuid())          |
| context_type  | TEXT        | NOT NULL | Use case: course_material, course_recording, instructor_cv, landing_gallery, payment_proof |
| context_id    | TEXT        | NOT NULL | Owning entity id (course/instructor UUID) |
| file_type     | TEXT        | NOT NULL | e.g. mp4, pdf, zip, xlsx, ppt                    |
| storage_key   | TEXT        | YES      | R2 object key: `{context_type}/{context_id}/{timestamp}-{random}-{base}.ext` (null if video_url) |
| upload_id     | TEXT        | YES      | S3/R2 multipart upload ID (cleared when complete) |
| video_url     | TEXT        | YES      | Optional external link (YouTube/Vimeo)           |
| title         | TEXT        | YES      | Display title                                    |
| file_size     | BIGINT      | YES      | File size in bytes                               |
| expiration_date | TIMESTAMPTZ | YES    | When access/file expires                         |
| created_at    | TIMESTAMPTZ | NOT NULL | Default NOW()                                    |

## Context examples

| Use case          | context_type       | context_id            |
| ----------------- | ------------------ | --------------------- |
| Course materials  | course_material    | course UUID           |
| Course recordings | course_recording   | course UUID           |
| Instructor CV     | instructor_cv      | instructor UUID       |
| Landing gallery   | landing_gallery    | e.g. main or hero     |
| Payment proof     | payment_proof      | payment UUID (t_payments.id) |

## DDL (Supabase)

```sql
CREATE TABLE t_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  context_type TEXT NOT NULL,
  context_id TEXT NOT NULL,
  file_type TEXT NOT NULL,
  storage_key TEXT,
  upload_id TEXT,
  video_url TEXT,
  title TEXT,
  file_size BIGINT,
  expiration_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_t_files_context ON t_files(context_type, context_id);
```

## Related

- [File repository feature](../features/feat-file-repository.md)
- [File repository implementation](../features/feat-file-repository-implementation.md)
- [Data model – File](../data-model/data-overview.md)
