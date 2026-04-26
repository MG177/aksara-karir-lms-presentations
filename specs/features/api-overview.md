# API overview (glue)

High-level behaviors the UI relies on; not an exhaustive endpoint catalog.

| Concern | Behavior |
|--------|----------|
| Materials | Server mints **R2 presigned URLs** for learner download; short TTL; 403 after **expiry rules** in `feat-file-repository.md`. |
| Admin operations | **Export to Excel** (CSV/XLSX) for enrollment and session attendance summaries for **Administrator** workflows. |
| Verification | Public, unauthenticated **certificate verify** by token from QR (`feat-certificates.md`). |
| Reminders | Outbound **WhatsApp** via **WAHA** for schedule reminders (`feat-schedule.md`). |
