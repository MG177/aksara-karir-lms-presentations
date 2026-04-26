# Certificates

## User-facing value

- **Student learner / Professional learner**: receive a **certificate PDF** when completion rules pass; share a **QR** printed on the PDF so employers or partners can **verify** authenticity without access to the full LMS.
- **Administrator**: define which cohorts/templates apply, trigger or auto-issue certificates, and revoke or supersede when corrections are needed.

## Main flows

1. System evaluates completion (sessions attended, required files acknowledged, or admin mark—exact rule set per cohort configuration documented with that cohort).
2. Certificate record created → **PDF** rendered with learner name, cohort, date, unique id, **QR** payload.
3. Public **verify** page reads QR payload → shows valid / invalid / revoked state without leaking unrelated learner data.

## Concrete behaviors

- **Certificate PDF + QR verify**: QR encodes a stable verification token; verification endpoint returns minimal fields (name fragment, cohort title, issue date) as agreed in privacy review.
