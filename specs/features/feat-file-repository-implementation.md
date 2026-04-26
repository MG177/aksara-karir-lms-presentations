# File repository — implementation notes

Optional companion to `feat-file-repository.md`. Same scope; adds engineering nuance only.

- Presigned `GET` URLs are minted server-side per request; TTL is intentionally short (minutes) to match UX “click to download” without exposing the bucket publicly.
- Admin upload paths validate MIME/size per policy before writing metadata to the database and object to R2.
