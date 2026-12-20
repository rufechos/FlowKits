# FlowKits

Bilingual (EN/ES) storefront for the AI Operations OS kit.

- `web/` — Astro static site. `/en/` (USD) and `/es/` (EUR) landing pages, thank-you pages, sitemap with hreflang, JSON-LD `Product` + `FAQPage`.

## Develop

```bash
cd web
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in web/dist
```

Requires Node 22.23.4 or later.

## Configuration

All external links are environment variables (see `web/.env.example`). While a checkout or form URL is empty, the page shows a "coming soon" state instead of a broken link.

## Deploy

Vercel project with **Root Directory** `web`, framework preset Astro.

The paid product files are not stored in this repository.

Current deployment: https://flowkits-six.vercel.app (Vercel team "Tienda digital", project `flowkits`). `SITE_URL` is set as a project environment variable.
