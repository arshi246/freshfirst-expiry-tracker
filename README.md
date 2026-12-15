# 🍎 FreshFirst

> **Know what to use first.** A smart food expiry tracker for your browser — add food, see its status, use the right thing first.

## 🔍 The Problem

- 🗑️ Households throw away food that was still usable — or eat it too late — because packet dates are easy to ignore
- 📱 Existing apps are heavy: sign-ups, databases, and crowded screens before you even get one answer
- ❓ The real question is one line long: *"Which item on my shelf must I use first?"*

## 💡 Solution

**FreshFirst** is one simple web page: type a food name and the date printed on the packet — it does the rest —

- 📌 calculates every item's status and shows **which one to use first**
- 🍳 suggests a quick meal idea for it — **real AI when a key is available, built-in fallback when not**
- 💾 keeps everything in **your browser** — no account, no server, no setup

## 🎯 Objective

Deliver that answer in **under ten seconds** on a single page — no login, no install, no data leaves your device — and suggest a helpful meal idea for whatever you should use first.

## 🧭 Scope

**✅ In this version**

- Add, edit, and delete food items with validation
- Automatic statuses: `Fresh` · `Expiring Soon` · `Expired`
- Use First recommendation + live dashboard with percentages and a distribution bar
- Search, filters, undo delete, import/export JSON, example data
- Meal suggestion with built-in fallback, dark mode, responsive layout
- Everything saved in your browser (localStorage)

**❌ Not in this version**

- Accounts, cloud sync, or a database
- Barcode scanning, photo date scanning, push notifications
- Multi-user / family sharing
- Any guarantee of food safety — we only show the dates you enter

## ✨ Features

- 📝 **Add, edit & delete** food items with friendly validation
- 🚦 **Status at a glance** — three clear pills on every item
- ⭐ **Use First card** — always tells you which item needs attention next
- 🔍 **Search & filter chips** — find any item instantly
- 📊 **Live dashboard** — counts, percentages, and a freshness distribution bar
- 🍳 **Meal suggestion** — one-tap idea for what you have, with a built-in fallback when AI is unavailable
- ↩️ **Undo delete** — no accidental losses
- 📥 **Import / export** your list as JSON · **Load example data** in one click
- 🌙 **Dark mode** · 📱 **fully responsive** — phone and desktop
- 💾 **Saved in your browser** — refresh, close, come back: it's still there

## 🛠️ Tech stack

| Layer | Tools |
|---|---|
| Runtime | **Node.js** + **npm** |
| Framework | **Next.js 16** (App Router) |
| UI | **React 19** · **TypeScript 5** · **Tailwind CSS 4** · Lucide icons |
| AI | **Groq API** for meal suggestions (built-in fallback when unavailable) |
| Data | **Browser localStorage** — no server, no database |
| Quality | **Jest** (**41 tests**) · **ESLint** |

## 🚀 Getting started

**Prerequisites:** [Node.js LTS](https://nodejs.org) + npm

```bash
npm install
npm run dev
```

Open **http://localhost:3000** and you're in.

| Command | What it does |
|---|---|
| `npm test` | Run the test suite (41 tests) |
| `npm run build` | Production build |
| `npm run lint` | Lint check |

## ⚙️ Environment variables (optional)

The meal suggestion uses **Groq AI** when an API key is present — without one, the app still works using its **built-in fallback** suggestions.

1. Get a free key at [console.groq.com](https://console.groq.com)
2. Create `.env.local` in the project root:
   ```
   GROQ_API_KEY=your_key_here
   ```
3. Restart the dev server

> 🔐 `.env*` files are git-ignored — never commit API keys. Each developer keeps their own.

## ⚠️ Limitations

- **Not a food safety authority** — FreshFirst shows the dates *you* enter. It does **not** decide whether food is safe to eat.
- **Browser-only storage** — no accounts, no cloud, no sync. Data lives in this browser on this device; clearing browser data erases the list, and another browser or device shows a different list.
- **Input accuracy** — statuses are only as correct as the dates you type (wrong date → wrong status).
- **AI suggestions are ideas**, not dietary or medical advice — and fall back to a built-in list when the AI service is unavailable (offline, no key, or error).
- **Not in this version:** barcode scanning, photo date scanning, push notifications, and multi-user sharing — future scope, not current features.

## 🍽️ Food safety note

Always check the food's appearance, smell, storage conditions, and package instructions. An expiry date tracker cannot guarantee that food is safe to eat.

## 👥 Team

- **Arshi Nisar** — *Project Lead:* overall scope and coordination, work distribution, team management, and testing — [nisararshi25@gmail.com](mailto:nisararshi25@gmail.com)
- **Hamza Yaseen** — *Logic & Backend:* core logic, status engine, data storage, API integration, and the test suite — [hamza.sce1@gmail.com](mailto:hamza.sce1@gmail.com)
- **Faraz Sohail** — *UI & Frontend:* page structure, components, styling, and responsive design — [kingfarazsohail786@gmail.com](mailto:kingfarazsohail786@gmail.com)



**Live Demo:** [https://freshfirst-expiry-tracker.vercel.app/](https://freshfirst-expiry-tracker.vercel.app/)

## 📄 License

Private project — intended for personal and educational use.

---

**FreshFirst** 🌱 — track dates, waste less.
