# Freelyst — UK Freelance Marketplace

A fully-featured freelance marketplace built with **Next.js 14**, **Supabase**, and **Tailwind CSS**, deployable to **Vercel**. Inspired by [freelyst.co.uk](https://www.freelyst.co.uk/).

---

## Features

- 🔐 **Auth** — Email/password + Google OAuth (via Supabase Auth)
- 👤 **Profiles** — Client & freelancer profiles, portfolio, skills
- 💼 **Jobs** — Post, browse, filter, and save job listings
- 📝 **Proposals** — Freelancers submit bids; clients review and accept
- 💬 **Messaging** — Real-time direct messages between users
- ⭐ **Reviews** — Star ratings after project completion
- 🔔 **Notifications** — In-app notification system
- 📊 **Dashboard** — Personalised dashboard for both user types
- 🇬🇧 **UK-focused** — GBP currency, UK-centric copy

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Supabase (PostgreSQL + Auth + Realtime) |
| Deployment | Vercel |
| Icons | lucide-react |
| Toasts | react-hot-toast |
| State | React hooks + Zustand |

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/freelyst.git
cd freelyst
npm install
```

### 2. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. In the Supabase dashboard, go to **SQL Editor**
3. Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
4. Run the SQL — this creates all tables, RLS policies, triggers, and seed data

### 3. Configure environment variables

Copy the example env file:

```bash
cp .env.example .env.local
```

Fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

You can find your Supabase URL and keys in **Project Settings → API**.

### 4. Enable Google OAuth (optional)

1. In Supabase dashboard → **Authentication → Providers → Google**
2. Enable Google and add your Google OAuth credentials
3. Add `http://localhost:3000/auth/callback` to your Google OAuth redirect URIs

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your GitHub repo
3. Add your environment variables in the Vercel project settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` (set to your Vercel URL, e.g. `https://freelyst.vercel.app`)
4. Deploy!

After deployment, update `NEXT_PUBLIC_SITE_URL` in Vercel and add your Vercel URL to Supabase's allowed redirect URLs (**Authentication → URL Configuration**).

---

## Project Structure

```
freelyst/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── about/
│   │   ├── auth/               # Login, signup, callback, forgot-password
│   │   ├── contact/
│   │   ├── dashboard/          # User dashboard + notifications
│   │   ├── freelancers/        # Browse freelancers + profiles
│   │   ├── how-it-works/
│   │   ├── jobs/               # Browse jobs + detail + post
│   │   ├── messages/           # Messaging system
│   │   ├── privacy/
│   │   ├── profile/            # Edit profile
│   │   ├── terms/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx            # Homepage
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── jobs/               # JobCard
│   │   └── freelancers/        # FreelancerCard
│   ├── lib/
│   │   ├── supabase/           # Client + Server Supabase helpers
│   │   └── utils.ts            # Shared utility functions
│   ├── middleware.ts            # Auth route protection
│   └── types/                  # TypeScript interfaces
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql
├── .env.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Database Schema

Key tables:

- `profiles` — All users (linked to Supabase auth)
- `freelancer_profiles` — Extended freelancer data
- `skills` + `freelancer_skills` — Skills taxonomy
- `portfolio_items` — Freelancer portfolio
- `job_categories` + `jobs` — Job listings
- `proposals` — Freelancer bids on jobs
- `contracts` — Accepted work agreements
- `conversations` + `messages` — Messaging system
- `reviews` — Post-project ratings
- `notifications` — In-app notifications
- `saved_jobs` — Bookmarked jobs

All tables have Row Level Security (RLS) policies enabled.

---

## Customisation

- **Brand colours**: Edit `tailwind.config.js` → `theme.extend.colors.brand`
- **Currency**: Edit `src/lib/utils.ts` → `formatCurrency()` (currently GBP)
- **Job categories & skills**: Edit `supabase/migrations/001_initial_schema.sql` seed data
- **Email templates**: Customise in Supabase dashboard → **Authentication → Email Templates**

---

## Contributing

PRs welcome! Please open an issue first for major changes.

---

## Licence

MIT © Freelyst
