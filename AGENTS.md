# Architecture
- Keep shipping eligibility arithmetic in the browser-safe shipping module, using integer cents; the local cart cannot observe Shopify checkout discounts.
- Render the session-scoped shipping dialog only on the homepage using Radix focus management; preserve Shopify checkout links and cart storage.- Checkout UTM attribution lives in src/lib/attribution.ts, module memory only (no storage/cookies), captured on CartProvider mount; why: carry campaign source to Shopify without tracking state.
