# Regis Compliance — Astro on Cloudflare Pages

## Local dev
```bash
npm i
npm run dev
```

## Deploy to Cloudflare Pages
- Build command: `npm run build`
- Output directory: `dist`

## Contact form
Posts to `/api/contact` (Cloudflare Pages Function in `functions/api/contact.js`) and sends email via MailChannels.

## Tender Pack downloads
Put PDFs in `public/downloads/` using these filenames to keep URLs stable:
- regis-capability-statement.pdf
- example-eicr-output.pdf
- example-close-out-pack.pdf
- insurance-and-accreditations.pdf
