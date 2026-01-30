# Cloudflare Pages settings

**Framework preset:** Astro

**Build command:** `npm run build`

**Build output directory:** `dist`

## Environment variables (Build)
- `NODE_VERSION=20`

## Functions
This repo includes a Pages Function at `functions/api/contact.js`.
It will be available at:
- `POST /api/contact`

### Runtime env vars (Pages > Settings > Functions)
Optional:
- `TO_EMAIL=enquiries@regiscompliance.com`
- `FROM_EMAIL=no-reply@regiscompliance.com`

