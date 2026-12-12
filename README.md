# Grace Community Church — Next.js + Tailwind CSS

A modern, responsive Christian church website with guest, member and admin areas.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```
Requires Node 18.17+. Fonts (Inter + Playfair Display) load via `next/font/google`, so the first build needs internet access.

## Demo logins
| Role   | Email               | Password  |
|--------|---------------------|-----------|
| Admin  | admin@grace.church  | admin123  |
| Member | member@grace.church | member123 |

New visitors can also register at `/register` (creates a member account).

## What's inside
- **Guest pages**: Home, About, Sermons (search + series filter), Events (filter + RSVP), Ministries, Give, Contact (message + prayer request), Login, Register
- **Member area** `/member`: dashboard, sermon library (save), small groups (join/leave), my giving, prayer wall, profile + notification toggles
- **Admin area** `/admin`: overview + attendance chart, members CRUD, events CRUD, sermons, donations (fund breakdown + CSV export), prayer requests workflow, announcements, settings
- **UX**: animated intro loader (once per session), route loading spinner, page transitions, scroll reveals, animated counters, marquee, dark mode, toasts, modals, responsive sidebar drawer
- **Stack**: Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, lucide-react icons

## Customize
- Church info, sample content: `src/lib/data.ts`
- Colors / fonts: `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx`

## Going to production
Auth and data are **demo-only** (localStorage + in-memory state). Before launch, connect a real backend:
- Auth: NextAuth/Auth.js, Clerk or Supabase Auth, with server-side role checks on `/admin` and `/member`
- Database: Postgres/Prisma, Supabase or similar for members, events, sermons, donations
- Payments: Stripe Checkout on `/give` and `/member/giving`
