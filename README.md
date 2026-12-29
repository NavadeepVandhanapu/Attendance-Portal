# BuildIT Attendance Portal (Next.js + TypeScript)

Next.js (App Router) and TypeScript frontend modeled after the BuildIT portal theme (Dark & Light mode) with no login required.

## Portals & Routes

### Admin (`/admin`)
- `/admin/dashboard` — Platform KPIs, live telemetry, department-wise attendance, alerts, and activity logs
- `/admin/course-registration` — Interactive course registration form and filterable catalog
- `/admin/course-mapping` — Faculty-to-group course mapping builder and active allocations table
- `/admin/users` — Role tabs (`All Users`, `Admins`, `Faculty`, `Students`) with search and filters
- `/admin/groups` — Section & lab batch cards with attendance progress
- `/admin/attendance` — Daily attendance logs, filters, and sheet preview

### Faculty (`/faculty`)
- `/faculty/dashboard` — Teaching schedule, mapped section progress, and shortage alerts
- `/faculty/attendance` — Interactive period-wise attendance marking sheet (`Present`, `Absent`, `OD`) with live counts

### Student (`/student`)
- `/student/dashboard` — Subject-wise attendance progress and today's timetable
- `/student/attendance` — Filterable attendance history by course, month, and status

## Features
- Built with **Next.js 15 (App Router)** and **TypeScript (strict mode)**
- BuildIT-themed **Dark Mode** (default) and **Light Mode** toggle persisted in `localStorage`
- Top **Admin | Faculty | Student** route switcher
- Responsive sidebar drawer for smaller screens

## How to Run
1. Install dependencies (if not already installed):
   ```zsh
   npm install
   ```
2. Start the development server:
   ```zsh
   npm run dev
   ```
3. Open `http://localhost:3000` (redirects to `/admin/dashboard`), or visit `/admin/dashboard`, `/faculty/dashboard`, or `/student/dashboard`.

## Scripts
- `npm run dev` — Start Next.js development server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run typecheck` — Run TypeScript type check (`tsc --noEmit`)
- `npm run lint` — Run ESLint
