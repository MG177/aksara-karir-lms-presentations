# Feature: Certificate Generation

[Home](../README.md) > [Features](./README.md) > Certificate Generation

## Table of Contents

- [Overview](#overview)
- [Trigger](#trigger)
- [PDF Generation](#pdf-generation)
- [Data Fields on Certificate](#data-fields-on-certificate)
- [QR Code and Verification](#qr-code-and-verification)
- [Delivery](#delivery)
- [Related Documentation](#related-documentation)

## Overview

When an admin marks a user as completed (based on Zoom attendance), the system creates a certificate record and generates a PDF on demand when the user downloads. The certificate includes the user’s name, course title, date, a unique certificate_id (for verification), and a QR code that links to a verification page. The user downloads the certificate from Achievements / course feedback flow; if `RESEND_API_KEY` is set, they also receive an email with a link to the public verify page.

**Key Points:**

- Trigger: admin marks user as completed for a course/session.
- PDF generated with pdf-lib; QR generated with qrcode (or qr-code-styling).
- Certificate includes unique certificate_id and QR for verification.
- Delivery: download from dashboard; optional Resend email with verify URL (`NEXT_PUBLIC_APP_URL` for absolute links).

## Trigger

- **Action:** Admin marks a user as **completed** for a course (sets `is_graduated` on registration, e.g. after verifying Zoom attendance).
- **Effect:** System creates a certificate record (e.g. `user_id`, `course_id`, unique `certificate_id`, `issued_at`) and generates the PDF.
- **When:** On "mark completed" (or via a dedicated "Issue certificate" action). Only one certificate per user per course (or per completion policy); duplicate issue can be prevented by checking existing certificate.

## PDF Generation

- **Library:** pdf-lib (suggested): pure JS, no browser; good for fixed layout and embedding a QR image buffer.
- **Alternative:** @react-pdf/renderer if React-based PDF layout is preferred.
- **Process:** Build PDF with fixed layout (logo, borders, text); set name, course_title, date, certificate_id; generate QR image (PNG/buffer) and embed in PDF; optionally store PDF in R2 or return for immediate download.

## Data Fields on Certificate

| Field | Description |
| ----- | ----------- |
| `name` | Full name of the participant (from user or registration). |
| `course_title` | Title of the course. |
| `date` | Completion or issue date (displayed on certificate). |
| `certificate_id` | Unique ID for verification (stored in DB and printed on PDF). |
| `certificate_number` | Human-readable certificate number (e.g. CERT-2025-001). |
| `batch_start_date`, `batch_end_date` | Training batch dates. |
| `instructor_name`, `instructor_signature_url` | Instructor info for certificate. |
| `syllabus` | Syllabus text (second page of PDF). |

- All stored in DB with snake_case (e.g. `certificate_id`, `course_title`, `issued_at`). See [data-overview.md](../data-model/data-overview.md).
- **PDF:** Two pages (certificate + syllabus). User must submit feedback before download (gate in `CertificateFeedbackTab`).

## QR Code and Verification

- **Library:** qrcode (npm): generates PNG buffer or SVG; embed in PDF via pdf-lib.
- **Alternative:** qr-code-styling for branded/styled QR.
- **Content:** QR encodes a URL that points to the verification page: `/verify/[id]` where `[id]` is `certificate_id` or `certificate_number`. Anyone scanning the QR can open the page and see certificate authenticity (e.g. name, course, date).
- **Verification:** Backend looks up certificate by `certificate_id` and returns public verification info (no sensitive data).

## Delivery

- **Download:** User downloads the certificate PDF from **My Achievements** (`/student/achievement`) or after feedback on the course page (`CertificateFeedbackTab`).
- **Email:** When an admin marks the student as graduated, server action `graduateStudent` calls `sendCertificateReadyEmail` in `src/lib/email.ts` (Resend). Requires `RESEND_API_KEY`; optional `RESEND_FROM_EMAIL`. Links use `NEXT_PUBLIC_APP_URL` + `/verify/{certificate_id}`. WhatsApp notification is still sent when phone_wa is present.
- **Storage:** PDF is regenerated on demand from DB data (not stored in R2 by default).

## Related Documentation

### In This Directory

- [PRD Summary](./feat-prd-summary.md)
- [feat-registration](./feat-registration.md)
- [feat-schedule](./feat-schedule.md)
- [feat-file-repository](./feat-file-repository.md)

### Related Topics

- [Data model overview](../data-model/data-overview.md) — Certificate entity
- [API overview](./api-overview.md) — Certificates API area
- [Architecture overview](../architecture/arch-overview.md) — PDF and QR stack

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~95 lines | **Last Updated:** 2026-03-19
