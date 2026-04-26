# ADR: RLS vs TypeORM-only

**Decision:** Primary authorization in **application code** with **TypeORM**; Postgres **RLS** is optional hardening, not the current enforcement baseline.

**Consequences:** Correctness depends on disciplined service-layer checks; enabling RLS later is a **P0 backlog** migration.
