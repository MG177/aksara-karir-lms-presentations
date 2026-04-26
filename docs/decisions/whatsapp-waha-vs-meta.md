# ADR: WhatsApp — WAHA vs Meta Cloud

**Decision:** Use **WAHA** (self-hosted WhatsApp HTTP API) for programmatic messaging in current deployments.

**Context:** Meta Cloud API adds vendor onboarding and policy overhead; WAHA matches ops model for early-stage delivery.

**Consequences:** Operations must run and secure the WAHA instance; session lifecycle is team-owned.
