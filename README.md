# Neonforge

A cyberpunk storefront for a small, expensive catalogue of cybernetic hardware:
home page with a hero, disciplines, atelier and vault picks; a shop with search,
category, price and sort filters; product pages with options, specs and escrow
details; a slide-out manifest; a checkout with delivery fields, payment choice
and promo codes; and a persisted order receipt.

## Run it

```sh
bun install
bun run dev        # http://127.0.0.1:5173
bun run build      # dist/client (assets) + dist/store/index.js (Worker)
```

## Make it yours

- `src/data/products.ts` is the vault: products, categories, prices, specs and
  copy. Images live in `public/images`.
- `src/app/pages/*` are the screens; `src/app/components/*` the pieces (nav,
  manifest drawer, product card, footer, primitives).
- `src/styles.css` holds the tokens: near-black canvas, cyan and magenta
  accents, Space Grotesk for display type and JetBrains Mono for HUD labels.
- `src/worker/index.ts` handles `/api/orders` and `/api/newsletter`. The
  checkout is a demo: swap the order handler for a Stripe Checkout session
  (keep the secret in Sites → Secrets) or save orders to D1.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.
