# 🪐 Digital Software Planet

> A fast, featherlight reading experience for the **Digital Software Planet** blog — pulling articles straight from the [techrealm.pk](https://techrealm.pk) content API and rendering them beautifully, in light *or* dark.

Think of it as a cozy little reading room for tech writing: no clutter, no autoplaying anything, just clean typography, smooth animations, and a reading-progress bar that quietly cheers you on as you scroll. Built with React, Vite, Tailwind and a healthy dose of shadcn/ui.

<p align="center">
  <img src="docs/media/home-light.png" alt="Digital Software Planet home page in light mode" width="49%" />
  <img src="docs/media/home-dark.png" alt="Digital Software Planet home page in dark mode" width="49%" />
</p>

---

## ✨ Features

- **🌗 Light & dark mode** — a system-aware theme toggle (powered by `next-themes`) that remembers your vibe.
- **⌘K quick search** — hit <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd> (or tap the search icon) to jump to any article by its slug. Slug-first navigation, keyboard-first flow.
- **📖 Reading progress bar** — a slim indicator pinned to the top of every article so you always know how far you've read.
- **⤴️ Back-to-top button** — floats in after a scroll or two; one tap glides you home.
- **📝 Markdown, safely** — articles are parsed with `marked` and sanitized with `DOMPurify`, with lovingly-styled tables, code blocks, blockquotes and headings.
- **📱 Responsive to the core** — a real mobile nav, touch-friendly targets, and layouts that reflow cleanly from phone to ultrawide.
- **🔎 SEO-aware** — per-article `<title>` and Open Graph / Twitter meta tags are set on the fly.
- **⚡ Snappy** — route-level code splitting, cached queries via TanStack Query, and lazy-loaded images.

<p align="center">
  <img src="docs/media/search-dark.png" alt="The Command-K search dialog" width="70%" />
</p>

---

## 🧰 Tech stack

| Layer        | Tooling |
| ------------ | ------- |
| Framework    | React 18 + TypeScript |
| Build tool   | Vite 5 (SWC) |
| Styling      | Tailwind CSS + `tailwindcss-animate` + `@tailwindcss/typography` |
| Components   | shadcn/ui (Radix primitives) |
| Data         | TanStack Query |
| Routing      | React Router 6 |
| Content      | Markdown via `marked` + `DOMPurify` |
| Theming      | `next-themes` |

---

## 🚀 Getting started (beginner-friendly, promise)

Never touched a Node project before? No worries — here's the whole thing, copy-paste style.

### 1. Prerequisites

You'll need **Node.js 18 or newer** and **npm** (npm ships with Node). Check what you have:

```bash
node -v   # should print v18.x.x or higher
npm -v
```

Don't have Node? The friendliest way to install it is with [nvm](https://github.com/nvm-sh/nvm#installing-and-updating):

```bash
# install nvm, then:
nvm install 20
nvm use 20
```

### 2. Grab the code

```bash
git clone https://github.com/waleedsworld/stellar-content-haven.git
cd stellar-content-haven
```

### 3. Install the dependencies

```bash
npm install
```

### 4. Fire it up 🔥

```bash
npm run dev
```

Vite will print a local URL (by default **http://localhost:8080**). Open it in your browser and you're reading Digital Software Planet locally. Edits hot-reload instantly.

### 5. Build for production

```bash
npm run build     # outputs an optimized static site to dist/
npm run preview   # serve that build locally to sanity-check it
```

That `dist/` folder is a plain static bundle — drop it on any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages, an S3 bucket…) and you're live.

---

## 🗺️ Project structure

```
src/
├─ components/
│  ├─ blog/            # BlogCard, MarkdownRenderer, ReadingProgress, SearchDialog
│  ├─ layout/          # Header, Footer, Layout
│  ├─ ui/              # shadcn/ui primitives
│  ├─ BackToTop.tsx
│  └─ ThemeToggle.tsx
├─ pages/              # Index (home), BlogPost, NotFound
├─ services/           # blogService.ts — the content API client
├─ hooks/              # use-mobile, use-toast
└─ lib/                # utils (cn, formatDate, truncateText)
```

## 🔌 Where does the content come from?

Articles are fetched from the Digital Software Planet content API:

```
GET https://microsoftdsp.techrealm.online/content?slug=<article-slug>
```

The client lives in [`src/services/blogService.ts`](src/services/blogService.ts). It transforms the API payload into a tidy `BlogPost` shape, computes a reading-time estimate, and hands it to the UI. If the API is unreachable, the app degrades gracefully with a friendly "unable to load content" state instead of a blank screen.

Want to point it at your own content backend? Swap the base URL in `blogService.ts` — everything downstream is typed, so your editor will guide you.

---

## 📸 More looks

<p align="center">
  <img src="docs/media/mobile-home.png" alt="Mobile home" width="30%" />
  <img src="docs/media/mobile-menu.png" alt="Mobile navigation menu" width="30%" />
  <img src="docs/media/notfound-dark.png" alt="404 page" width="36%" />
</p>

---

## 🌐 Live demo

**Live demo — deploying soon.** ✨

---

## 🤝 Contributing

Found a bug or have an idea? Open an issue or a PR — small, focused changes are the easiest to merge. Run `npm run lint` before you push and keep the TypeScript happy.

## 📄 License

Released for the Digital Software Planet project. Content is served from and belongs to [techrealm.pk](https://techrealm.pk).

---

<p align="center"><sub>Built with care — clean code, comfy reading. 🪐</sub></p>
