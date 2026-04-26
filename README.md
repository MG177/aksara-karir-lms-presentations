# Aksara Karir stakeholder deck (Next.js)

Proposal and presentation site for **Aksara Karir** (mining/geology LMS, Indonesia), delivered by **Lumen Dev**. Product facts live under `docs/` (MOC, features, architecture, decisions, backlog). The `docs/` path is tracked in this repository for the presentation project.

Run the proposal site locally.

## Local setup

**Prerequisites:** Node.js 20+

1. `npm install`
2. Add `GEMINI_API_KEY` to `.env.local` (for the in-app proposal assistant).
3. `npm run dev`

## Scripts

- `npm run dev` — development server
- `npm run build` / `npm start` — production build and start

Other optional env vars: R2 (object storage), WAHA (WhatsApp notifications) — see `lib/r2.ts` and `lib/notify-developer.ts`.
