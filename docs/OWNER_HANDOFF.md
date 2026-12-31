# Portfolio Walkthrough — Talking Points

## Short introduction

"This concept demonstrates a Hindi-first, mobile-friendly storefront designed for regional and small-town furniture shoppers. Instead of embedding product details inside flat images, every model has searchable specs, bilingual Hindi/English switching, a voice-enabled product assistant, and direct enquiry links."

## Demonstration flow

1. Open the homepage on desktop and resize or switch to a mobile viewport.
2. Show the Hindi-first navigation bar, scrollspy pills, and right-aligned `हिंदी | EN` toggle.
3. Interact with the clickable hero product slideshow.
4. Scroll to the catalogue, filter by category, search in Hindi or English (including by weight/size), and sort models.
5. Open a product detail page, test the optional city/village message customizer, share button, and related products.
6. Test the bottom-right **Voice & Chat Assistant** (`बोलकर पूछें` / `Ask · Voice`) with audio playback and quick chips.
7. Show the **Demo Showroom Locator** and browser GPS distance detector.

## UX & technical highlights

- Searchable HTML product specifications rather than text-only graphics.
- Bilingual Hindi/English state persisted in `localStorage` across routes.
- Accessible voice playback (`speechSynthesis`) and speech-to-text (`SpeechRecognition`) with graceful fallbacks.
- All product photos, locations, contacts, and brand assets in this build are generic demonstration placeholders.
