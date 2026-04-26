# Project documentation

Single map for **aksara-karir-lms** documentation. **Developer commands and local Supabase** are in [AGENTS.md](../AGENTS.md) at the **application** repo root (only when this tree lives under `aksara-karir-lms`; see below). This folder holds product, data, planning, and ops knowledge for humans and coding agents.

**Cross-links** use relative `.md` paths so they work in GitHub, Cursor, and **Obsidian**—keep this directory layout intact (e.g. copy the whole tree into `Vault/Projects/aksara-karir/`). [MOC.md](MOC.md) is the project dashboard; [context/index.md](context/index.md), [decisions/index.md](decisions/index.md), [backlog/index.md](backlog/index.md), [runbooks/index.md](runbooks/index.md), and [changelog/index.md](changelog/index.md) are the other hubs.

## Reading order (agents)

1. [features/feat-prd-summary.md](features/feat-prd-summary.md) — product scope and feature list (or read individual `feat-*.md`).
2. [architecture/arch-overview.md](architecture/arch-overview.md) — stack, deployment, system boundaries, diagrams.
3. [data-model/data-overview.md](data-model/data-overview.md) and [data-model/data-entities.md](data-model/data-entities.md) — domain and persistence.
4. [features/api-overview.md](features/api-overview.md) / [features/api-list.md](features/api-list.md) — HTTP API surface.
5. [utility/README.md](utility/README.md) — external services, env, cron, operational concerns outside app code proper.

## Directory layout (four pillars)


| Directory                          | Purpose                                                                                                                                                                                                                                                      |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **[architecture/](architecture/)** | Stack, hosting/deployment, major boundaries, Mermaid/system diagrams, frontend stack details ([frontend-stack.md](architecture/frontend-stack.md)).                                                                                                          |
| **[utility/](utility/)**           | Operations and **external** systems: services outside the main Next app + DB (e.g. R2, WAHA, email), required env, setup/runbook pointers, crons, integration config. Complements [AGENTS.md](../AGENTS.md) (local dev is not duplicated here unless noted). |
| **[data-model/](data-model/)**     | All **data** concerns: ERDs, entity summaries, TypeORM/domain alignment, **SQL** and table-level docs (`db-*.md`), Supabase/DB **setup and configuration**.                                                                                                  |
| **[features/](features/)**         | **Planning-first** home: PRD, user-facing flows, acceptance criteria, functional/non-functional requirements, per-feature **API** needs, and the canonical API list/overview. New work often starts here.                                                    |


## Optional / supporting


| Directory                | Purpose                                               |
| ------------------------ | ----------------------------------------------------- |
| **[testing/](testing/)** | E2E strategy, test plans, file-repository test notes. |


## Standards

- `[.cursor/rules/documentation.mdc](../.cursor/rules/documentation.mdc)` — naming, length, breadcrumbs, when to update docs.
- [DOCUMENTATION-TEMPLATE.md](DOCUMENTATION-TEMPLATE.md) — short template pointer (if used).

## Naming


| Area         | File prefix / pattern   |
| ------------ | ----------------------- |
| Architecture | `arch-*.md`             |
| Data model   | `data-*.md`, `db-*.md`  |
| Features     | `feat-*.md`, `api-*.md` |
| Utility      | `util-*.md` (optional)  |


## Temporary work

- **docs/temp/** — analysis or migration notes; not part of the stable pillars. See `.cursor/rules/documentation.mdc` for when to use or ignore it.