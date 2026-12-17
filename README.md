# 🧠 Second Brain

---

**A personal task & habit tracker — your second brain for staying organized.**

Track your habits, visualize your progress, and build momentum with focused work sessions.

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org)

[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)

[![Supabase](https://img.shields.io/badge/Supabase-Postgres-3FCF8E?logo=supabase)](https://supabase.com)

[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## 📖 About

**Second Brain** is a full-stack productivity app designed to be the organizational companion of your daily life. Built around three pillars: **habit tracking**, **progress visualization**, and **focused work**.

Every habit you complete leaves a mark — just like commits on GitHub — so your consistency becomes something you can actually *see*.

### ✨ Key features

| Feature | Description |
| --- | --- |
| 🔐 **Authentication** | Secure sign-up / sign-in powered by Supabase Auth |
| ✅ **Habit tracking** | Create habits, check them off daily, manage them freely |
| 📊 **Progress analytics** | Charts showing weekly/monthly completion trends per habit |
| 🔥 **GitHub-style heatmap** | A year-long grid of your activity — intensity reflects how much you accomplished each day |
| 👤 **Profile & stats** | Streaks, best streak, completion rates — your consistency in numbers |
| 🍅 **Focus sessions** | Pomodoro & custom timers, with a history of your work sessions |
| 📜 **Timeline** | A chronological journal of your completed habits and sessions |
| 🔔 **Smart reminders** | Browser notifications to keep your habits alive *(coming soon)* |

---

## 🛠️ Tech Stack

- **[Next.js](https://nextjs.org)** (App Router) — React framework with file-based routing, server components and server actions
- **[TypeScript](https://www.typescriptlang.org)** — type-safe codebase, end to end
- **[Supabase](https://supabase.com)** — hosted PostgreSQL database + built-in authentication
- **Row Level Security (RLS)** — every user's data is isolated at the *database* level, not just in the app code
- **[Tailwind CSS](https://tailwindcss.com)** — utility-first styling
- **[Recharts](https://recharts.org)** — data visualization

### Architecture

```
┌─────────────────────────────────┐
│         Next.js (Vercel)        │
│      App Router · SSR · TS      │
└───────────────┬─────────────────┘
                │
                ▼
┌─────────────────────────────────┐
│           Supabase              │
│   Auth · PostgreSQL · RLS       │
└─────────────────────────────────┘
```

No separate backend: the app talks to Supabase directly through server components and route handlers, keeping the stack small and fast.

---

## 🗺️ Roadmap

- [x] **v1 — Core**: authentication, habit CRUD, daily check-ins, GitHub-style heatmap
- [ ] **v2 — Insights**: progress charts, profile stats, custom frequencies
- [ ] **v3 — Focus**: Pomodoro timer, work sessions linked to habits, timeline view
- [ ] **v4 — Reminders**: browser push notifications, daily & weekly recaps

---

## 🚀 Getting Started

### Prerequisites

- Node.js **20+**
- A free [Supabase](https://supabase.com) project

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/second-brain.git
cd second-brain

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env.local
# Then fill in your Supabase credentials:
#   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
#   NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxx

# 4. Set up the database
#    Run the SQL schema (tables + RLS policies) in the Supabase SQL Editor

# 5. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you're up and running. 🎉

---

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome! Feel free to open an issue or start a discussion.

## 📄 License

Released under the MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">
Built with ☕ and stubborn consistency by <a href="https://github.com/Atlas-00">Atlas-00</a>
</div>
