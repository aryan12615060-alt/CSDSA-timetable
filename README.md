# DisciplineOS — Personal Productivity & Routine PWA

A full-stack, mobile-first Progressive Web App (React + Express + SQLite + Service Worker & Web Push) built around your college timetable, 5-hour daily academic goal, 1-hour workout, 1-hour soft skills practice, and 8-hour sleep routine.

## Features

- **Dashboard**: Live clock/date, "What should I do now?" active focus card, Next Activity countdown, daily progress rings, missed-activity detector with one-tap rescheduling into open time slots, daily discipline habits (`Limit unnecessary scrolling`, `Plan tomorrow`, Sleep hours), and interactive daily timeline.
- **Weekly Schedule (Mon–Sun)**: Seeded directly from your `Weekly_College_Productivity_Timetable.xlsx` workbook. Supports Day View and 7-Day Week Grid, adding/editing/deleting slots, JSON timetable import, and resetting to the original college timetable.
- **Study Tracker**: Tracks your 5 daily academic hours split into College Study (2h), Programming (2h), and Assignments (1h), with a persistent Pomodoro timer (50m focus + 10m break) that auto-logs completed focus cycles.
- **Fitness Tracker**: Daily 1-hour workout tracker, interactive stopwatch timer, and editable Monday–Sunday workout split.
- **Soft Skills Tracker**: Daily 1-hour practice tracker with your Mon–Sun skill focus & prompts (English speaking, communication, public speaking, presentation, interview prep, group discussion, self-review).
- **Daily & Weekly Reports**: Deterministic progress analytics, 7-day bar chart, study category split, active streak counter, and Markdown report export.
- **Smart Reminders & Background Push**: Server-side 30s scheduler + Service Worker (`public/sw.js`) + VAPID Web Push (`web-push`) with pre-activity alerts, start alerts, snooze, quiet hours, and `UNIQUE(user_id, dedupe_key)` duplicate prevention.
- **Settings**: Dark/Light mode, custom lead time & quiet hours, daily target & Pomodoro durations, reset daily progress, and account management.

## Tech Stack

- **Frontend**: React 19, Vite 6, Tailwind CSS v4, Lucide Icons, PWA Service Worker
- **Backend**: Node.js (v22+/v26), Express 5, `node:sqlite` (WAL mode), `web-push`

## Quick Start (Local / Termux)

```bash
pnpm install
pnpm build
pnpm start
```

Open `http://localhost:3000` in your browser.
Click **"Continue with Student Timetable Profile"** on the login screen (or register a new account; default profile credentials are `student@discipline.local` / `discipline123`).

### Development Mode

Run backend (`3001`) and Vite dev server (`5173`) in separate terminals:

```bash
pnpm dev        # API server on :3001
pnpm dev:client # Vite SPA on :5173 with /api proxy
```

### Run Automated Tests

```bash
pnpm test
```

## Environment Variables (Optional)

- `PORT` — Server port (defaults to `3000` in production, `3001` in dev)
- `DB_PATH` — Path to SQLite file (defaults to `./data/productivity.db`)
- `SESSION_SECRET` — HMAC secret for session tokens (auto-generated and stored in SQLite if omitted)
- `VAPID_PUBLIC_KEY` / `VAPID_PRIVATE_KEY` — Optional VAPID keys for Web Push (auto-generated and persisted in SQLite if omitted)

## Deployment Notes (Background Push Notifications)

- Browser **Web Push** requires **HTTPS** in production (works automatically on `localhost` for testing).
- Deploy as a persistent Node service (e.g., Railway, Render, Fly.io, or VPS with Nginx/Caddy TLS) with a persistent disk volume mounted at `./data` so SQLite (`productivity.db`) and VAPID keys persist across restarts.
- On Android Chrome/Edge, tap **Install App** (Add to Home Screen) and enable notifications on the **Reminders** tab so background Service Worker push notifications appear even when the app is closed.
