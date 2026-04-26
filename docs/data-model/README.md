# Data model

[Home](../README.md) > Data model

## Purpose

All **data** documentation: domain overview, **ERD-style** descriptions, TypeORM entities vs tables, **SQL** (init scripts, table DDL, indexes), and **database** setup/configuration (Supabase, connection, migrations story).

## Index

| Document | Description |
| -------- | ----------- |
| [data-overview.md](./data-overview.md) | High-level entities and relationships |
| [data-entities.md](./data-entities.md) | **Primary reference:** tables, columns, Mermaid ER where applicable |
| [db-overview.md](./db-overview.md) | DB naming, timestamptz, connection overview |
| [db-supabase-setup.md](./db-supabase-setup.md) | Supabase project, env vars, init SQL path |
| [db-schema-t-files.md](./db-schema-t-files.md) | `t_files` DDL and design notes |

## Naming

- `data-*.md` — domain and conceptual model.
- `db-*.md` — persistence setup, per-table SQL, operations-oriented DB docs.

## Related

- [Features](../features/) — business rules and API that read/write this data.
- [Architecture](../architecture/arch-overview.md) — TypeORM and Supabase in system context.
- [`.cursor/rules/documentation.mdc`](../../.cursor/rules/documentation.mdc)
