# signalridgeit.com

Astro static site for Signal Ridge IT, deployed on Cloudflare Pages.

## Run locally

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # production build to dist/
npm run preview    # serve the production build
```

## Where things live

| Path | What |
|---|---|
| `src/styles/tokens.css` | Brand colours, fonts, radii as CSS variables |
| `src/config/site.ts` | Phone, emails, hours, service area, booking link, analytics token |
| `src/components/Photo.astro` | Photo slot (real image or labelled placeholder) — see `docs/PHOTO-SHOTLIST.md` |
| `src/pages/` | One file per page |
| `public/_headers` | Security headers (CSP, HSTS, etc.) for Cloudflare Pages |
| `brand-kit/` | Original brand kit v1 |

Placeholders the owner still needs to supply are shown in `[BRACKETS]` and highlighted amber on the page.

## Cloudflare Pages settings

- Build command: `npm run build`
- Output directory: `dist`
- Framework preset: Astro
- Node version: from `.node-version` (24). Astro 7 needs Node 22.23.4 or newer.
- Production branch: `main`
- `*.pages.dev` URLs send `X-Robots-Tag: noindex` (see `public/_headers`) so the draft is not indexed.
- DNS for signalridgeit.com is NOT connected yet: do not add the custom domain until launch.
