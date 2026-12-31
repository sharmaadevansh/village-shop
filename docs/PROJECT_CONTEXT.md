# Chaupal Khat Ghar — Design & Architecture Notes

## Project goal

Showcase a clean, approachable, Hindi-first storefront UI tailored for regional and small-town audiences while keeping full bilingual (`hi` / `en`) accessibility and responsive cross-device engineering.

## UX & design decisions

- **Regional familiarity without dated clutter:** Warm sunlit cream, haldi gold, deep forest green, and terracotta accents paired with clean spacing and readable Devanagari typography (`Noto Sans Devanagari` + `DM Sans`).
- **Real searchable specifications:** Product titles, categories, materials, dimensions, weights, and sample prices are structured HTML/TypeScript data rather than text baked into graphics.
- **Voice-accessible discovery:** A local zero-backend assistant supports Hindi, Hinglish, and English voice/text queries and speaks product summaries aloud for users who prefer audio.
- **Mobile-first ergonomics:** Single-column mobile product cards, `16px` form controls to prevent iOS Safari zoom, `>= 44px` tap targets, and safe-area insets.
- **Generic showcase data:** The brand identity (`Chaupal Khat Ghar`, `public/logo.png`), sample prices, dummy phone numbers (`98000-00001` / `98000-00002`), and demo showroom coordinates are fictional placeholders for portfolio representation, paired with showcase product and workshop photos in `public/images/`.
