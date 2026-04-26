# Feature: Schedule Management

[Home](../README.md) > [Features](./README.md) > Schedule Management

## Table of Contents

- [Overview](#overview)
- [Dashboard Cards](#dashboard-cards)
- [Timezone (WIB / WITA / WIT)](#timezone-wib--wita--wit)
- [Join Button and Zoom](#join-button-and-zoom)
- [WhatsApp Reminder (WAHA)](#whatsapp-reminder-waha)
- [Google Calendar](#google-calendar)
- [Data Fields](#data-fields)
- [Related Documentation](#related-documentation)

## Overview

Schedule management lets users see their registered classes as dashboard cards, with correct timezone display (WIB/WITA/WIT), a "Join" button that becomes active 15 minutes before the class and links to Zoom, an automated WhatsApp reminder 1 hour before class (via WAHA), and one-click add to Google Calendar.

**Key Points:**

- All session times are stored as `timestamptz` (UTC); UI shows explicit Indonesian zone labels (`WIB/WITA/WIT`) for schedule visibility.
- "Join" button uses one shared 15-minute eligibility rule across dashboard cards and course session items.
- WAHA sends a WhatsApp message 1 hour before class.
- User can add a session to Google Calendar (date, time, Zoom link) with one click.

## Dashboard Cards

- User sees a card per registered class/session (only approved registrations).
- Each card shows: course title, session date and time, plus explicit `WIB/WITA/WIT` equivalents, and actions: Join (when active), Add to Calendar.
- Cards are ordered by session start time (e.g. soonest first).

## Timezone (WIB / WITA / WIT)

- **Storage:** Session start and end are stored in PostgreSQL as `timestamptz` (UTC).
- **Display:** App uses `Asia/Jakarta` (WIB, UTC+7) as the default timezone and additionally renders `WITA (UTC+8)` and `WIT (UTC+9)` equivalents in student schedule components.

## Join Button and Zoom

- **Rule:** The "Join" button becomes **active 15 minutes before** the session start time.
- **Logic:** Shared helper `canJoinSession(startsAt, endsAt, now)` is used in student dashboard + session detail components:
  - 16+ minutes before start: disabled
  - from 15 minutes before start until session end: enabled
  - after session end: disabled
- **Action:** Clicking Join redirects the user to the session’s Zoom link (`zoom_link` stored per schedule).
- Before the 15-minute window, the button can be disabled or show "Join at HH:mm WIB" (or WITA/WIT).

## WhatsApp Reminder (WAHA)

- **When:** Approximately 1 hour before the class starts (cron window 55–65 minutes before `starts_at`; see [`class/route.ts`](../../src/app/api/cron/reminders/class/route.ts)).
- **How:** Backend (cron or scheduled job) calls WAHA (WhatsApp HTTP API) to send a message to the user’s `phone_wa` (from registration or profile).
- **Content:** Message includes course name, session time, and Zoom link. One reminder per user per session; `t_class_reminder_sent` prevents double notification across cron runs.
- WAHA is used for all WhatsApp messaging; no email delivery requirement for reminders.

## Google Calendar

- **Action:** User can add the class session to Google Calendar with one click.
- **Flow:** Uses Google Calendar URL template (`https://www.google.com/calendar/render?action=TEMPLATE&...`) — no OAuth or Calendar API. Event details (title, date, time, Zoom link) are passed as query parameters.
 (from session `starts_at` / `ends_at`, converted to user’s or event timezone)
## Data Fields

Schedule/session fields (snake_case):

- `id` — Primary key.
- `course_id` — Reference to course.
- `starts_at` — Session start (timestamptz).
- `ends_at` — Session end (timestamptz).
- `zoom_link` — Zoom meeting link for this session.
- `recording_url` — Optional: URL for session recording (e.g. R2 stream).

User’s registered sessions are derived from: registration (approved) + course + schedule(s) for that course. See [data-overview.md](../data-model/data-overview.md).

## Related Documentation

### In This Directory

- [PRD Summary](./feat-prd-summary.md)
- [feat-registration](./feat-registration.md) — Registration and approval
- [feat-file-repository](./feat-file-repository.md)
- [feat-certificates](./feat-certificates.md)

### Related Topics

- [Data model overview](../data-model/data-overview.md) — Schedule entity
- [Architecture overview](../architecture/arch-overview.md) — Timezone and integrations
- [API overview](./api-overview.md) — Schedule API area

### See Also

- [Documentation structure](../README.md)

---

**Document Length:** ~95 lines | **Last Updated:** 2026-03-20
