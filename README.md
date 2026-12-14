# SafehaStore — Premium E-Commerce Demo

A fully functional, bilingual (Arabic RTL by default / English) e-commerce demo inspired by the shopping experience of major marketplaces, with an original SafehaStore blue brand identity.

## Run locally

```bash
cd SafehaStore
node server.js
```

Open **http://localhost:3000** in your browser.

No dependencies, no build step. You can also simply open `index.html` directly in a browser (some browsers restrict `localStorage` on `file://`; the server avoids that).

## What is included

- Branded first-open intro splash (blue SafehaStore identity, centered logo/name, "خلينا ندخل في الموضوع..." tagline, loader and fade-out). Shows only on the first visit; replay with `?intro=1`
- Responsive header: search, location selector, language toggle, wishlist, live cart counter, mobile menu
- Horizontal category navigation (9 categories) with an auto back-and-forth scroll on mobile that pauses when you touch it
- Mobile polish: larger touch targets, rounded search, always-visible quick add, and a sticky buy bar on product pages
- Auto-playing hero slider with 4 promotional banners
- Six curated product sections (Best Sellers, Recommended, Trending, New Arrivals, Special Offers, Top Deals)
- Full product detail pages with a 5-image gallery, playable demo video for selected products, quantity, reviews and related products
- Working cart: add/remove, quantity controls, subtotal, shipping, promo code `SAFEHA10`, localStorage persistence
- Checkout with customer info, Egyptian address fields, payment methods (Cash on Delivery, demo card, PayPal, Vodafone Cash) and confirmation page
- Search, category filter, price range, rating filter and sorting
- Pages: Home, All Products, Product Details, Cart, Checkout, Wishlist, Login/Register, Account, Contact, About
- Owner dashboard at `#/admin` (link in footer and account page). Demo password: `safeha2026`. Add/delete products, edit price/old price/stock, apply a discount percentage, search the catalog, and restore the original catalog. Changes persist in localStorage and appear across the whole store.
- Empty states for cart and wishlist, toasts, graceful image fallbacks

## Notes

- All prices are in Egyptian Pounds (EGP).
- Payments are simulated — no real transactions occur.
- Product photos are loaded from Unsplash; a branded SVG placeholder is generated automatically if an image fails to load.
