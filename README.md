# 🪐 Digital Software Planet

<p align="center">
  <img alt="React 18" src="https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white" />
  <img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-38bdf8?logo=tailwindcss&logoColor=white" />
  <img alt="Tested with Vitest + Playwright" src="https://img.shields.io/badge/tested-Vitest%20%2B%20Playwright-6e9f18?logo=vitest&logoColor=white" />
  <img alt="Node 18+" src="https://img.shields.io/badge/Node-%E2%89%A518-5fa04e?logo=node.js&logoColor=white" />
  <img alt="PRs welcome" src="https://img.shields.io/badge/PRs-welcome-brightgreen" />
</p>

> A calm, featherlight reading room for the **Digital Software Planet** blog — it pulls articles straight from the [techrealm.pk](https://techrealm.pk) content API and renders them beautifully, in light *or* dark, with an editorial serif signature that makes long reads feel like a magazine instead of a webpage.

**Live:** [microsoft.digitalsoftwareplanet.com](https://microsoft.digitalsoftwareplanet.com)

<p align="center">
  <img src="docs/media/demo.gif" alt="Digital Software Planet in action — scrolling the feed, flipping to dark mode, and ⌘K search" width="90%" />
</p>

**Try it in one line** (needs Node ≥ 18):

```bash
git clone https://github.com/waleedsworld/stellar-content-haven.git && cd stellar-content-haven && npm install && npm run dev
```

Think of it as a cozy little reading room for tech writing: no clutter, no autoplaying anything, no cookie-banner gymnastics — just crisp typography (Fraunces on the headlines, Inter on the body), a warm-paper light theme, a deep-ink dark theme, and a reading-progress bar that quietly cheers you on as you scroll. Built with React, Vite, Tailwind and a healthy dose of shadcn/ui.

<p align="center">
  <img src="docs/media/desktop-light.png" alt="Home page in warm-paper light mode" width="49%" />
  <img src="docs/media/desktop-dark.png" alt="Home page in deep-ink dark mode" width="49%" />
</p>

---

## ✨ What's new in this release

This iteration turned a nice reading UI into a genuinely *sticky* one. The headline additions:

- **🔖 Reading List (save for later)** — hit **Save for later** on any article and it lands in your personal Reading List, stored right in your browser (no account, no server, no tracking). Come back tomorrow and your queue is still there. Live at [`/bookmarks`](https://microsoft.digitalsoftwareplanet.com/bookmarks).
- **🧭 Scroll-synced Table of Contents** — long articles now grow an auto-generated, scroll-spying contents rail from their own headings, so you can teleport around a deep-dive and always know where you are.
- **🎨 Editorial design system** — a full visual glow-up: the Fraunces/Inter type pairing, a warm-paper ↔ deep-ink palette, aurora + film-grain hero, and cards that lift on hover with a sliding "Read article" underline.
- **🧪 A/B hero experiment** — the landing hero ships two treatments; append **`?variant=b`** to the URL for the benefit-led, split-layout variant. See [`docs/HERO_AB_VARIANTS.md`](docs/HERO_AB_VARIANTS.md).
- **♿ Accessibility & performance pass** — a skip-to-content link, visible focus rings, `prefers-reduced-motion` support, hardened images, and route + vendor code-splitting so the first paint stays snappy.
- **🛡️ Mobile robustness** — never-scroll-sideways guards, wide tables that scroll inside their own frame, and a resilient mobile menu.
- **🔎 SEO & PWA packaging** — per-article canonical URLs, Open Graph / Twitter cards and `BlogPosting` JSON-LD set on the fly, plus `sitemap.xml`, `robots.txt`, PNG icons/OG image and a `manifest.webmanifest`.
- **✅ A real test suite + CI** — Vitest unit/component specs, Playwright e2e smoke tests, and a GitHub Actions workflow that runs them on every push.

<p align="center">
  <img src="docs/media/reading-list.png" alt="The Reading List page — save articles for later" width="70%" />
</p>

---

## 🧰 The rest of the toolkit

- **🌗 Light & dark mode** — a system-aware theme toggle (powered by `next-themes`) that remembers your vibe.
- **⌘K quick search** — hit <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd> (or tap the search icon) to jump to any article by its slug. Keyboard-first, mouse-optional.
- **📖 Reading progress bar** — a slim indicator pinned to the top of every article so you always know how far you've read.
- **⤴️ Back-to-top button** — floats in after a scroll or two; one tap glides you home.
- **📝 Markdown, safely** — articles are parsed with `marked` and sanitized with `DOMPurify`, with lovingly-styled tables, code blocks, blockquotes and headings.
- **📱 Responsive to the core** — a real mobile nav, touch-friendly targets, and layouts that reflow cleanly from phone to ultrawide.

<p align="center">
  <img src="docs/media/command-palette.png" alt="The ⌘K command-palette search dialog" width="70%" />
</p>

---

## 🧰 Tech stack

| Layer        | Tooling |
| ------------ | ------- |
| Framework    | React 18 + TypeScript |
| Build tool   | Vite 5 (SWC) |
| Styling      | Tailwind CSS + `tailwindcss-animate` + `@tailwindcss/typography` |
| Type         | Fraunces (display) + Inter (body) |
| Components   | shadcn/ui (Radix primitives) |
| Data         | TanStack Query |
| Routing      | React Router 6 |
| Content      | Markdown via `marked` + `DOMPurify` |
| Theming      | `next-themes` |
| Testing      | Vitest + Testing Library + Playwright |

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

## 🧪 A/B hero variants

The landing hero ships as an experiment with two treatments:

| Variant | How to see it | Treatment |
| ------- | ------------- | --------- |
| **A** (control) | default | Centered, understated, aurora backdrop |
| **B** (experiment) | add `?variant=b` to the URL | Left-aligned split layout, eyebrow badge, benefit-led headline, stat cards |

Both are self-contained in `src/components/hero/HeroSection.tsx` and switched by the tiny `useVariant()` hook — swap in your own analytics to measure which converts. Full write-up in [`docs/HERO_AB_VARIANTS.md`](docs/HERO_AB_VARIANTS.md).

---

## 🗺️ Project structure

```
src/
├─ components/
│  ├─ a11y/            # SkipToContent
│  ├─ blog/            # BlogCard, MarkdownRenderer, ReadingProgress,
│  │                   # SearchDialog, TableOfContents, BookmarkButton
│  ├─ hero/            # HeroSection (A/B variants)
│  ├─ layout/          # Header, Footer, Layout
│  ├─ ui/              # shadcn/ui primitives
│  ├─ BackToTop.tsx
│  └─ ThemeToggle.tsx
├─ pages/              # Index (home), BlogPost, Bookmarks, NotFound
├─ services/           # blogService.ts — the content API client
├─ hooks/              # use-bookmarks, use-variant, use-mobile, use-toast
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
  <img src="docs/media/mobile-light.png" alt="Mobile home" width="30%" />
  <img src="docs/media/mobile-menu.png" alt="Mobile navigation menu" width="30%" />
  <img src="docs/media/notfound-dark.png" alt="404 page" width="36%" />
</p>

---

## 🧪 Testing

The project ships with an automated test suite:

| Command | What it runs |
| --- | --- |
| `npm test` | Unit & component tests ([Vitest](https://vitest.dev) + Testing Library, jsdom) |
| `npm run test:watch` | The same suite in watch mode |
| `npm run test:coverage` | Unit tests with a V8 coverage report |
| `npm run test:e2e` | End-to-end smoke tests ([Playwright](https://playwright.dev), Chromium) |

- **Unit / component** specs live next to their sources (`src/**/*.test.ts(x)`) and cover the date/text utilities, the blog service (fetch mapping + error handling), the markdown renderer (including HTML sanitization), the blog cards, the slug search dialog, and the home reading flow.
- **End-to-end** specs live in `e2e/` and drive the built app: home render, article navigation, the 404 page, and the theme toggle.

Both suites run in CI on every push and pull request via [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

## 🤝 Contributing

Found a bug or have an idea? Open an issue or a PR — small, focused changes are the easiest to merge. Run `npm run lint` and `npm test` before you push and keep the TypeScript happy.

## 📄 License

Released for the Digital Software Planet project. Content is served from and belongs to [techrealm.pk](https://techrealm.pk).

---

<p align="center"><sub>Built with care — clean code, comfy reading. 🪐</sub></p>
