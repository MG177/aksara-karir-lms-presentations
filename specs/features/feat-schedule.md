# Schedule

## User-facing value

- **Student learner / Professional learner**: a single schedule shows upcoming sessions; **Join** appears only when the session window allows it; **WhatsApp** (or configured channel) reminds them shortly before start so they do not miss live blocks.
- **Administrator**: create and edit sessions, attach meeting links, set join policy, and see the same schedule learners see for a cohort.

## Main flows

1. Administrator publishes sessions (title, time, link, cohort/group visibility).
2. Learner opens Schedule → sees sessions for their enrollment.
3. Before start: reminder message (~**1 hour** before per default policy).
4. **Join** control **opens 15 minutes before** session start and follows product rules for close/hide after end.

## Concrete behaviors

- **Join opens 15 min before**: UI gates the primary join action until `T-15m` unless an administrator override is documented for a given deployment.
- **WhatsApp ~1h before**: reminder dispatch uses the **WAHA** integration in implementation; if WAHA is not configured, in-app schedule remains authoritative and reminders may be skipped without blocking join.
