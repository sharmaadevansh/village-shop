# चौपाल खाट घर (Chaupal Khat Ghar) — Portfolio Storefront Showcase

A responsive, bilingual (**Hindi-first** with an **English toggle**) handcrafted furniture storefront concept built with **Next.js 15 (App Router)**, **React 19**, and **TypeScript**.

> **Portfolio Showcase Notice:** All brand names, phone numbers, branch coordinates, social handles, and sample product figures in this repository are fictional demonstration placeholders created strictly to showcase UI/UX design, cross-device responsiveness, localization, and interactive voice/chat features.

---

## Key Capabilities Demonstrated

- **Hindi-First + Bilingual (`हिंदी | EN`):** Defaults to Hindi (`lang="hi"`) and toggles smoothly between Hindi and English via a right-aligned header control (`localStorage` + `?lang=hi|en` support), translating navigation, product data, specs, and WhatsApp enquiry text.
- **Cross-Device Responsive Architecture:** Adapts across narrow smartphones (`280px–520px`, 1-column cards, mobile drawer navigation), tablets (`<= 960px`, 2-column grids), and desktops (`> 1140px`, 4-column grids, pill rail navbar with scrollspy), with safe-area padding, `16px` mobile form inputs (preventing iOS Safari zoom), and `prefers-reduced-motion` support.
- **Voice & Chat Product Assistant:** Built-in local assistant anchored at the bottom-right corner with SpeechSynthesis audio playback (`सुनें` / `Listen`), Web Speech API microphone input (`hi-IN` / `en-IN`), Hindi/Hinglish/English keyword & weight matching, interactive product cards, and quick showroom shortcuts.
- **Dynamic Clickable Hero Slideshow:** Auto-rotates across all 9 showcase models with touch swipe, keyboard arrow navigation, dot tabs, and direct product page links.
- **Search, Category Filter & Weight Sorting:** Category pills (`स्पेशल पलंग`, `खाट`, `खटोला`, `सजावटी व झूला`, `पीढ़ा`), quick-strip jumps, bilingual search across names, materials, dimensions, and weights, plus sorting by Featured or Weight.
- **Static Product Detail Pages (`/products/[slug]`):** Pre-rendered with `generateStaticParams`, multi-image gallery support (`images?: string[]`), optional village/city message customizer, Web Share / copy-link button, and related products.
- **Showroom Locator & GPS Distance Detector:** Demo branch map cards with directions links, review prompt bar, and browser-geolocation Haversine nearest-branch detection.
- **Self-Hosted Typography & SEO:** Self-hosted `DM Sans` and `Noto Sans Devanagari` via `next/font/google`, per-product Open Graph / Twitter metadata, `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`.

---

## Tech Stack

- **Framework:** Next.js `15.5.9` (App Router, SSG)
- **UI:** React `19.1.0`
- **Language:** TypeScript `5.8.3`
- **Styling:** Custom responsive CSS ([app/globals.css](app/globals.css)) — zero external UI frameworks
- **Linting:** ESLint `9` (`eslint-config-next`)

---

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Build production static bundle |
| `npm run start` | Serve production build on port `3000` |
| `npm run lint` | Run ESLint across project source |
| `npx tsc --noEmit` | Run TypeScript type checker |

---

## Project Structure

```text
├── app/
│   ├── globals.css                 # Responsive styles, theme tokens, and village lighting
│   ├── layout.tsx                  # Root layout, fonts, metadata, viewport, and language shell
│   ├── manifest.ts                 # PWA web app manifest
│   ├── not-found.tsx               # Localized 404 page
│   ├── page.tsx                    # Homepage entry
│   ├── robots.ts                   # Robots rules and sitemap reference
│   ├── sitemap.ts                  # Dynamic XML sitemap
│   └── products/[slug]/page.tsx    # SSG product detail route + Open Graph metadata
├── components/
│   ├── Catalog.tsx                 # Search, category tabs, weight sorting, and product grid
│   ├── Footer.tsx                  # Shared footer with demo contacts & links
│   ├── Header.tsx                  # Sticky navbar, scrollspy pill rail, EN/HI toggle, mobile drawer
│   ├── HeroSlideshow.tsx           # Clickable auto-playing product slideshow
│   ├── HomeContent.tsx             # Homepage sections and quick-strip category state
│   ├── Icons.tsx                   # Inline SVG icon set
│   ├── LanguageProvider.tsx        # Client language context ("hi" default, localStorage + ?lang=)
│   ├── LayoutChrome.tsx            # Skip link, WhatsApp preview button, and assistant dock
│   ├── LocationsSection.tsx        # Demo branch map cards, GPS distance detector, review prompt
│   ├── ProductAssistant.tsx        # Voice + chat product assistant drawer
│   ├── ProductCard.tsx             # Product grid card with WhatsApp preview CTA
│   └── ProductDetailContent.tsx    # Product specs, gallery, city input, share, and related items
├── data/
│   ├── assistant.ts                # Local bilingual query & product matching engine
│   ├── products.ts                 # 9 generic sample furniture models & localization helpers
│   └── translations.ts             # Bilingual UI copy, demo branch coordinates, and placeholder links
├── docs/
│   ├── OWNER_HANDOFF.md            # Portfolio walkthrough script
│   └── PROJECT_CONTEXT.md          # UX & design architecture notes
└── public/
    ├── logo.png                    # Original Chaupal Khat Ghar circular emblem
    └── images/
        ├── workshop-bg.jpg         # Workshop weaving backdrop image
        └── products/               # 9 showcase product JPG photos
```

---

## Customizing Demo Data

All product items live in [data/products.ts](data/products.ts), and all UI labels, placeholder phone numbers (`98000-00001` / `98000-00002`), dummy branch coordinates (`SHOWROOM_LOCATIONS`), and demo links (`SOCIAL_LINKS`, `DEMO_DOMAIN`) live in [data/translations.ts](data/translations.ts).
