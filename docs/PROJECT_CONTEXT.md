# Dada Laai — Project Context & Redesign Notes

## Project goal

Create a modern, easy-to-use, Hindi-first website concept for Dada Laai that is suitable for a village and small-town customer audience. The project is intended as a private redesign proposal to show the business owner, not as an authorised replacement for the current website.

## What the supplied screenshots show

The screenshots supplied by the user show a long, single-page product catalogue with a warm pink background, bright yellow category banners, product cards, prices and product specifications.

Visible product groups include:
- Modern beds / मॉडर्न बेड
- Special palang / स्पेशल पलंग
- Palna / पलना (including VIP and automatic-looking variants)
- Khatola / खटौला
- Pida / पीढ़ा

The screenshots show product information such as:
- Product names in Hindi
- Iron or steel construction
- Jindal Steel 202 and 304 labels on some products
- Dimensions and product weights on some cards
- Prices in Indian rupees
- Warranty durations on some cards
- A call-to-order / WhatsApp-style CTA
- Dada Laai brand mark and phone contacts
- Dāta (Hisar) and Rohtak references
- Instagram, Facebook and YouTube presence
- Map images pointing to Dāta (Hisar) and Rohtak
- A review prompt

## Visible business contact details (verify before use)

- Dāta / Hisar: 99923-42590
- Rohtak: 83978-19191
- YouTube handle visible in screenshot: `@DadaLaaiofficial`
- Website shown in browser: `dadalaai.com`

The demo currently routes WhatsApp enquiries to the first number. Confirm the active WhatsApp number with the owner before any public release.

## Current website UX observations from screenshots

1. The page is very long and relies heavily on image-based product cards.
2. Category headings are large yellow banners with bold Hindi text.
3. Product cards contain key commercial information, but much of it is embedded in the image itself. This is hard to search, select, copy, read with assistive technology, or update independently.
4. There is no clear product detail flow visible in the screenshots; product information is presented as a catalogue grid.
5. The order CTA is prominent, but product-specific enquiry context can be improved.
6. Social proof and location information appear near the lower part of the page.
7. The existing identity is strongly Hindi-first and local. The redesign should retain that familiarity rather than make the brand look like a generic urban luxury store.

## Redesign decisions

- Use a village-rooted, warm, trustworthy identity.
- Keep Hindi as the primary interface language.
- Make product names, prices and specifications real HTML text instead of baking them into product images.
- Add searchable and filterable product categories.
- Give each product its own detail URL.
- Include WhatsApp enquiry links prefilled with the selected product name.
- Keep phone contact visible.
- Avoid requiring account creation, cart or checkout for the initial owner pitch.
- Keep the site light and responsive for mobile-first browsing.
- Use original illustrative SVG artwork as temporary placeholders only.

## Data caveat

Sample product names and some figures in `data/products.ts` are based on visible screenshot text. Screenshot text is not a verified product feed. Some details may be incomplete, misread, old or specific to a variant. Confirm all prices, sizes, weights, materials, grades and warranty terms with the owner before publishing.

## Questions for the owner

1. Which product models are currently available?
2. What are the current prices for every model and size?
3. Which material and steel grades are used for each model?
4. What are the exact dimensions and weights?
5. What warranty is included, and what does it cover?
6. Which phone number should receive WhatsApp enquiries?
7. Which districts / states are served, and what are delivery charges?
8. Can customers customise colours, sizes or patterns?
9. Are payments collected in advance, on delivery, or through another process?
10. Can the owner provide original product photographs and permission to use the logo?
11. Are Instagram and Facebook pages official, and what are their exact URLs?
12. Does the owner want to update products independently through an admin dashboard?

## Demo limitations

- No database, admin panel, cart, checkout, payment integration or enquiry storage.
- No verified product inventory or live stock status.
- No verified delivery / return / refund policy.
- No customer reviews are fabricated or displayed.
- No official logo or product photos have been copied into this demo.
- The contact number is inferred from screenshot text and must be confirmed.
