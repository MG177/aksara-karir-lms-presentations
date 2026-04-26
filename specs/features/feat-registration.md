# Registration

## User-facing value

- **Student learner / Professional learner**: create an account once, then complete **payment** (when required) and **enrollment** in a cohort without re-entering profile data for each course run.
- **Administrator**: see enrollment status and cohort membership; filter or export enrollment lists for operations (see `api-overview.md` for admin export patterns).

## Main flows

1. Sign up → verify email (if enabled) → profile available for reuse.
2. Select offering / cohort → pay (if required) → **enroll**; learner sees confirmation and gains schedule and repository access per policy.
3. Admin reviews pending enrollments (if manual approval is configured) or sees automatic enrollments.

## Concrete behaviors

- **Register once, then pay/enroll**: identity is established before payment and cohort placement so access checks always resolve to a single user record.
- **Role separation**: learner-facing enrollment UI is distinct from administrator enrollment management; administrators do not share learner checkout flows.
