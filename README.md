# Dada Laai — React + Next.js Storefront

A responsive, Hindi-first product catalogue concept for Dada Laai, built with **React 19 and Next.js App Router**. This is a redesign/demo project based on the screenshots supplied in the conversation.

> Important: this is a demonstration, not an owner-approved production website. Product names, sample prices, weights, sizes and warranty labels were transcribed from visible screenshots where legible. They may be outdated or incomplete. Verify every commercial detail with the owner before publishing. Replace illustrative SVG artwork with original, owner-approved product photographs.

## What is included

- Hindi-first responsive homepage.
- Village-rooted, approachable visual identity with warm cream, haldi yellow, forest green and terracotta accents.
- Product catalogue with category filters and search.
- Individual product detail pages generated from product data.
- Product-specific WhatsApp enquiry links.
- Phone contact links and mobile floating WhatsApp CTA.
- SEO metadata, semantic HTML, keyboard-friendly controls and responsive layouts.
- Product data centralised in `data/products.ts`.
- Local SVG product illustrations so the project runs without external image services.

## Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- CSS (custom responsive design; no UI framework dependency)

Next.js is a React framework. Components such as `Header`, `ProductCard` and `Catalog` are React components, while Next.js supplies routing, metadata and static generation.

## Requirements

- Node.js 20.9 or later
- npm 10 or later

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm start
```

## Project structure

```text
dada-laai-next/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── not-found.tsx
│   └── products/
│       └── [slug]/
│           └── page.tsx
├── components/
│   ├── Catalog.tsx
│   ├── Header.tsx
│   └── ProductCard.tsx
├── data/
│   └── products.ts
├── public/
│   └── images/products/
├── next.config.ts
├── package.json
└── README.md
```

## Product catalogue data

Edit `data/products.ts` to add, remove or update products. Each product has:

- `slug`: unique URL identifier
- `name`: display name (Hindi)
- `category`: must match a category in `categories`
- `material`: material / steel grade
- `price`: numeric INR amount
- `weight`, `size`, `warranty`: optional product information
- `image`: path under `public`
- `description`: short description
- `featured`: whether it appears in the featured section

Example:

```ts
{
  slug: "sample-product",
  name: "नया प्रोडक्ट",
  category: "खटौला",
  material: "स्टील",
  price: 5000,
  weight: "15 kg",
  size: "2 फुट × 3 फुट",
  warranty: "विक्रेता से पुष्टि करें",
  image: "/images/products/khatola.svg",
  description: "प्रोडक्ट का विवरण।"
}
```

## WhatsApp and phone configuration

The current demo uses the phone number visible in the supplied screenshots:

- Data / Hisar: `99923-42590` → `+919992342590`
- Rohtak: `83978-19191` → `+918397819191`

Update these in:
- `components/Header.tsx`
- `components/ProductCard.tsx`
- `app/layout.tsx`
- `app/page.tsx`
- `app/products/[slug]/page.tsx`

Use the correct business WhatsApp number only after confirming with the owner. The demo links currently use the Hisar number.

## Images and brand assets

`public/images/products/*.svg` are original illustrative placeholder drawings made for this demo. They are not photographs of actual inventory. Replace them with owner-provided product photos, ideally:
- one clean front/three-quarter product photo,
- one close-up of weave/material,
- one size/dimension photo where useful.

Keep filenames stable or update the `image` field in `data/products.ts`. Use WebP/AVIF images, compress them, and provide descriptive Hindi alt text.

Do not reuse the existing site's logo, product graphics or photographs in a public/commercial launch without the owner's permission. The screenshots are used here only as redesign references.

## Design rationale

The buyer audience may include customers who are more comfortable browsing in Hindi and contacting a person than using a checkout flow. The interface therefore prioritises:
- clear Hindi labels and readable text,
- large product cards and visible prices,
- simple category navigation,
- direct phone / WhatsApp contact,
- fewer steps between discovery and enquiry,
- lightweight local assets and minimal animation.

The design is village-rooted without making the business look dated: warm colors and familiar language are balanced with consistent spacing, clean typography and a responsive layout.

## Before showing the owner

1. Confirm the exact product list and category names.
2. Confirm all current prices, weights, dimensions, steel grades and warranty terms.
3. Confirm both contact numbers and which number should receive WhatsApp enquiries.
4. Ask for permission to use the logo and original product images.
5. Replace placeholder SVGs with real product photos.
6. Confirm delivery regions, payment methods, customisation and return policies.
7. Test on low-end Android phones and slower mobile networks.
8. Add a privacy notice if an enquiry form or analytics is introduced.
9. Get written approval before connecting the owner's domain or replacing the existing site.

## Suggested next iteration

- Add a proper owner-managed admin dashboard only if the owner wants to update prices/products regularly.
- Add a real enquiry form with spam protection and email/WhatsApp notifications.
- Add location and delivery coverage details after owner confirmation.
- Add real customer testimonials only with permission.
- Add Google Business Profile / social links after verifying official URLs.
- Add analytics and Search Console after launch.

## Deployment

The project can be deployed to Vercel:
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the default Next.js build settings.
4. Deploy to a temporary preview URL.
5. Share the preview privately with the owner for feedback.

Do not point the live business domain to the demo until the owner approves the content and assets.
