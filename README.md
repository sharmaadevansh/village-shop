# दादा लाई (Dada Laai) — Storefront Redesign

A responsive, bilingual (**Hindi-first** with an **English toggle**) product showcase and enquiry storefront for **Dada Laai**, built with **Next.js 15 (App Router)**, **React 19**, and **TypeScript**.

- **Live Preview:** https://dada-lai-two.vercel.app/
- **Demonstration Notes:** See [docs/OWNER_HANDOFF.md](docs/OWNER_HANDOFF.md) and [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md).

> **Important:** This project is a redesign concept prepared for presentation to the Dada Laai founder. Do not point the official `dadalaai.com` domain to this deployment until the business owner confirms all commercial details (pricing, warranty terms, delivery coverage, active WhatsApp routing) and approves public use of brand assets.

---

## Features

- **Hindi-First + Bilingual (`हिंदी | EN`):** Defaults to Hindi (`lang="hi"`) and switches seamlessly between Hindi and English via a right-aligned header toggle (`localStorage` + `?lang=hi|en` support), translating navigation, UI copy, products, and WhatsApp enquiry messages.
- **Cross-Device Responsive Design:** Adapts from narrow smartphones (`280px–520px`, 1-column cards, mobile drawer nav) to tablets (`<= 960px`, 2-column grids) and desktops (`> 1140px`, 4-column grids, pill rail navbar with scrollspy), with safe-area insets, `16px` mobile inputs to prevent iOS Safari zoom, and `prefers-reduced-motion` support.
- **Dynamic Clickable Hero Slideshow:** Auto-cycles across all 9 original products with touch swipe, arrow controls, keyboard navigation, dot tabs, and direct click-through to product pages.
- **Searchable, Filterable & Sortable Catalogue:** Category tabs (`स्पेशल पलंग`, `खाट`, `खटोला`, `लड्डू गोपाल जी`, `पीढ़ा`), homepage quick-strip category jumps, bilingual search across product names, materials, categories, sizes, and weights (e.g., `24 kg`, `304`, `6 फुट`), plus sorting by Featured or Weight.
- **Static Product Detail Pages (`/products/[slug]`):** Pre-rendered via `generateStaticParams` with full dimensions, weights, materials, multi-image gallery support (`images?: string[]`), optional village/city input that personalizes the WhatsApp message, dual-branch call buttons, Web Share / copy-link button, and related products.
- **Showroom Locator & Nearest-Branch Detector:** Embedded Google Maps cards for **Data (Hisar)** and **Rohtak** with turn-by-turn directions, direct call buttons, Google Review links, and a browser-geolocation Haversine nearest-showroom detector.
- **Village-Rooted Visual Identity:** Warm sunlit palette (`#faf3e4` cream, `#ebb524` haldi gold, `#2f4832` forest green, `#be5d28` terracotta), official `/logo.png` emblem across metadata and sections, and `/images/workshop-bg.jpg` weaving workshop backdrop.
- **SEO, Social Sharing & Web Manifest:** Self-hosted `DM Sans` and `Noto Sans Devanagari` via `next/font/google`, per-product Open Graph / Twitter metadata (`generateMetadata`), `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`.

---

## Tech Stack

- **Framework:** Next.js `15.5.9` (App Router, SSG)
- **UI:** React `19.1.0`
- **Language:** TypeScript `5.8.3`
- **Styling:** Custom responsive CSS ([app/globals.css](app/globals.css)) — no external UI library
- **Linting:** ESLint `9` (`eslint-config-next`)

---

## Requirements

- **Node.js:** `20.9` or later
- **npm:** `10` or later

---

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Build the optimized production bundle (generates static routes, sitemap, robots, and manifest) |
| `npm run start` | Serve the built production app locally on port `3000` |
| `npm run lint` | Run ESLint across the repository |
| `npx tsc --noEmit` | Run TypeScript type checking |

> **Note:** `next/font/google` downloads and self-hosts `DM Sans` and `Noto Sans Devanagari` during `npm run build`, so internet access is required on the initial production build.

---

## Project Structure

```text
dada-laai-next/
├── app/
│   ├── globals.css                 # Responsive styles, theme tokens, and background lighting
│   ├── layout.tsx                  # Root layout, fonts, metadata, viewport, and language shell
│   ├── manifest.ts                 # PWA web app manifest
│   ├── not-found.tsx               # Localized 404 page
│   ├── page.tsx                    # Homepage entry
│   ├── robots.ts                   # Robots rules and sitemap reference
│   ├── sitemap.ts                  # Dynamic XML sitemap for / and all product slugs
│   └── products/
│       └── [slug]/
│           └── page.tsx            # SSG product detail route + per-product Open Graph metadata
├── components/
│   ├── Catalog.tsx                 # Search, category filter tabs, weight sorting, and grid
│   ├── Footer.tsx                  # Shared footer with branch numbers and social links
│   ├── Header.tsx                  # Sticky navbar, scrollspy pill rail, EN/HI switch, mobile drawer
│   ├── HeroSlideshow.tsx           # Clickable auto-playing product slideshow
│   ├── HomeContent.tsx             # Homepage sections and quick-strip category state
│   ├── Icons.tsx                   # Inline SVG icon set (phone, WhatsApp, map, social, share, star)
│   ├── LanguageProvider.tsx        # Client language context ("hi" default, localStorage + ?lang=)
│   ├── LayoutChrome.tsx            # Skip link and floating WhatsApp CTA
│   ├── LocationsSection.tsx        # Embedded Google Maps, GPS nearest-showroom detector, review bar
│   ├── ProductCard.tsx             # Product grid card with WhatsApp enquiry CTA
│   └── ProductDetailContent.tsx    # Product specs, gallery, city input, share, and related items
├── data/
│   ├── products.ts                 # Product catalogue, categories, and localization helpers
│   └── translations.ts             # Bilingual UI copy, showroom coordinates, and social URLs
├── docs/
│   ├── OWNER_HANDOFF.md            # Founder walkthrough script and demo checklist
│   └── PROJECT_CONTEXT.md          # Redesign rationale and open questions for the owner
├── public/
│   ├── logo.png                    # Centered circular Dada Laai emblem (transparent corners)
│   └── images/
│       ├── workshop-bg.jpg         # Workshop weaving background photo
│       └── products/               # 9 original product JPG images
├── eslint.config.mjs
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Product Catalogue

All products live in [data/products.ts](data/products.ts):

| Slug | Product (Hindi) | Category | Material | Size | Weight |
| --- | --- | --- | --- | --- | --- |
| `iron-special-palang` | लोहे का स्पेशल पलंग | स्पेशल पलंग | लोहा (मजबूत मेटल फ्रेम) | 6 फुट 5 इंच × 3 फुट 5 इंच | 24 kg |
| `special-golden-palang` | स्पेशल Golden पलंग | स्पेशल पलंग | जिंदल स्टील 304 | 6 फुट 6 इंच × 3 फुट 6 इंच | 28 kg |
| `iron-khat` | लोहे की खाट | खाट | लोहा | 6 फुट × 3 फुट | 21 kg |
| `steel-special-khatola` | स्टील का स्पेशल खटोला | खटोला | जिंदल स्टील 202 | 5 फुट × 2 फुट 6 इंच | 14 kg |
| `steel-khat` | स्टील की खाट | खाट | जिंदल स्टील 202 | 5 फुट 10 इंच × 2 फुट 10 इंच | 11 kg |
| `steel-khatola` | स्टील का खटोला | खटोला | जिंदल स्टील 202 | 4 फुट 10 इंच × 2 फुट 5 इंच | 12.5 kg |
| `steel-pida` | स्टील का पीढ़ा | पीढ़ा | जिंदल स्टील 202 | 16 इंच × 8 इंच | 2.8 kg |
| `laddu-gopal-khatola` | लड्डू गोपाल जी का खटोला | लड्डू गोपाल जी | मजबूत मेटल फ्रेम | 14 इंच × 8.5 इंच | 1.7 kg |
| `laddu-gopal-jhula` | लड्डू गोपाल जी का झूला | लड्डू गोपाल जी | मजबूत मेटल फ्रेम | 10 इंच × 13 इंच | 4.4 kg |

### Adding or Updating Products

Edit `products` in [data/products.ts](data/products.ts). Optional fields include:
- `price?: number` — numeric INR price (when omitted, the UI displays **कीमत पूछें / Ask for Price**).
- `images?: string[]` — additional photos to enable a clickable thumbnail gallery on the product detail page.
- `warranty?: string` — verified warranty duration shown in the detail spec table.
- `en?: LocalizedProductFields` — English name, category, material, size, warranty, and description.

---

## Contact, Locations & Social Configuration

- **Showroom Coordinates, Maps & Social URLs:** Centralized in `SHOWROOM_LOCATIONS` and `SOCIAL_LINKS` inside [data/translations.ts](data/translations.ts).
  - **Data (Hisar):** `99923-42590` (`29.263542, 75.9986824`)
  - **Rohtak:** `83978-19191` (`28.9122727, 76.5686224`)
  - **Instagram:** `@dadalaai`
  - **Facebook:** Dada Laai page link
  - **YouTube:** `@DadaLaaiofficial`
- **WhatsApp / Phone Links:** Currently route WhatsApp enquiries to `+919992342590` across [Header.tsx](components/Header.tsx), [LayoutChrome.tsx](components/LayoutChrome.tsx), [HomeContent.tsx](components/HomeContent.tsx), [ProductCard.tsx](components/ProductCard.tsx), [ProductDetailContent.tsx](components/ProductDetailContent.tsx), and [Footer.tsx](components/Footer.tsx). Update these if the owner prefers a different primary WhatsApp number.
- **Canonical URL / Metadata Domain:** `metadataBase` in [app/layout.tsx](app/layout.tsx), [app/sitemap.ts](app/sitemap.ts), and [app/robots.ts](app/robots.ts) is set to `https://www.dadalaai.com` for production launch.

---

## Deployment on Vercel

1. Push this repository to GitHub.
2. Import the repository in Vercel with default Next.js settings (`npm run build`).
3. Verify the preview deployment (for example, `https://dada-lai-two.vercel.app/`), including HTTPS geolocation for the **Detect Nearest Showroom** feature (browsers block geolocation over non-HTTPS LAN URLs).
4. Review [docs/OWNER_HANDOFF.md](docs/OWNER_HANDOFF.md) with the founder and confirm pricing, asset rights, and WhatsApp routing before connecting `dadalaai.com`.
