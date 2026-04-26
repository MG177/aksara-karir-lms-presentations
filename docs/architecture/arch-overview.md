# Architecture overview

Single deployable **Next.js** application: UI, Server Actions, and Route Handlers. External services: Supabase (Auth + Postgres host), R2, Resend, WAHA. No separate BFF service is required for the documented MVP.

Access control is enforced in the **application layer** (TypeORM services + auth session). **RLS** on Postgres is documented as **backlog** (P0) for defense in depth—not assumed on in MVP paths.
