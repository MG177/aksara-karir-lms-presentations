# File repository

## User-facing value

- **Student learner / Professional learner**: download slides, readings, and templates from a library scoped to their cohort; files are **grouped by [Group]** so learners only see what applies to their track.
- **Administrator**: upload and organize files per cohort/group, set visibility, and rely on controlled download links.

## Main flows

1. Administrator uploads material → assigns **Group** (and optional session linkage).
2. Learner opens Repository → sees folders/labels by **Group** → downloads file.
3. Access ends when **expiry rules** say so (e.g., cohort end + grace window), after which downloads are denied at API and UI.

## Concrete behaviors

- **Grouped by [Group]**: list and detail views partition objects by group key; learners without a group assignment do not see other groups’ files.
- **Expiry rules**: each file record carries `available_from` / `available_until` (or cohort-linked expiry); expired files disappear from lists and return **403** on direct fetch.
- **Downloads**: implementation uses **Cloudflare R2** with **presigned URLs** (short TTL) so browsers never hold long-lived secrets to bucket objects (see `api-overview.md`).
