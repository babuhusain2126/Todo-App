# ⚡ FutureTask — Next-Generation Todo App

A premium futuristic task management application built with **React.js**, **HTML5**, and **CSS3** — zero external UI libraries.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# 3. Build for production
npm run build
```

The app will open at **http://localhost:3000**

---

## 🎨 Design System

| Token        | Value                        |
|-------------|------------------------------|
| Background  | `#050816` / `#0F172A` / `#111827` |
| Accent Cyan | `#00F5FF`                    |
| Accent Purple | `#8B5CF6` / `#A855F7`     |
| Text Primary | `#F8FAFC`                   |
| Text Muted  | `#94A3B8`                    |

**Design features:** glassmorphism cards · animated particle background · neon glow effects · CSS grid overlay · smooth micro-interactions · custom scrollbar

---

## 🗂️ Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       — sticky top bar with logo and date
│   ├── Hero.jsx         — full-width headline section
│   ├── Stats.jsx        — 4 animated dashboard stat cards
│   ├── TodoForm.jsx     — add task input + button
│   ├── FilterBar.jsx    — All / Active / Completed filters
│   ├── TodoList.jsx     — filtered task list + empty state
│   ├── TodoItem.jsx     — single task card with inline edit + delete modal
│   ├── Particles.jsx    — CSS floating particle background
│   └── Footer.jsx       — professional footer
├── context/
│   └── ToastContext.js  — global toast notification system
├── App.jsx              — root component, state management
├── App.css              — all component styles
├── index.css            — global reset and CSS variables
├── index.js             — React entry point
└── utils.js             — helpers: uid, date format, localStorage
```

---

## ✅ Features

### Core
- Add, edit (inline), delete, toggle tasks
- Search tasks in real time
- Filter: All / Active / Completed
- All data persists to **localStorage**

### UI / UX
- Dark cyberpunk glassmorphism theme
- Animated floating particles + CSS grid
- Animated stat counters (smooth tick up/down)
- Neon glow on hover: cyan for inputs, purple for filters
- Left accent bar animates in on card hover
- Cards lift on hover with glow shadow

### Advanced
- Delete confirmation modal with backdrop blur
- Toast notifications for every action
- Inline editing — Enter to save, Escape to cancel
- Contextual empty state with pulsing orb
- `Enter` key shortcut to submit new tasks
- Fully responsive (mobile-first)
- Custom scrollbar styled to match the theme

---

## 🛠️ Tech Stack

| Layer      | Technology              |
|-----------|-------------------------|
| Framework | React 18 (functional components + hooks) |
| Styling   | Pure CSS3 (no Tailwind, no UI library) |
| State     | `useState`, `useEffect`, React Context |
| Storage   | `localStorage` (auto-persist) |
| Build     | Create React App         |

---

## ⌨️ Keyboard Shortcuts

| Key    | Action              |
|--------|---------------------|
| Enter  | Add / save task     |
| Escape | Cancel inline edit  |

---

## 📦 Build & Deploy

```bash
npm run build
```

Outputs a production-ready `build/` folder. Deploy to Vercel, Netlify, or any static host.
