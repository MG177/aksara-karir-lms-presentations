# System overview

**Product:** Aksara Karir — LMS for mining and geology training (Indonesia).

**Deliverer:** Lumen Dev.

**Frontend:** Next.js **App Router**, React, Tailwind CSS, Motion.

**Auth:** Supabase Auth (e.g. email / OAuth patterns as configured).

**Data:** PostgreSQL; domain persistence via **TypeORM** entities and migrations. Supabase may host the database; application code does not rely on Supabase Row Level Security (RLS) as the primary enforcement layer today.

**Files:** Cloudflare **R2** (S3-compatible) for uploads and repository objects.

**Messaging:** **WAHA** (self-hosted WhatsApp HTTP API) for operational notifications; Meta WhatsApp Business Cloud API is **not** the chosen path in current decisions.

**Email:** **Resend** for transactional mail.

**Certificates:** Server-side PDF generation (stack-specific libraries per `docs/features/feat-certificates.md`).

**Quality:** **Playwright** end-to-end tests for critical paths.

**AI (optional):** Google Gemini may be used for assistive features where specified; not the core LMS spine.
