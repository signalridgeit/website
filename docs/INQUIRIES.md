# Inquiry delivery

The draft accepts inquiries by email. Both form previews stay disabled by default.

To activate direct submissions in Cloudflare Pages, configure each environment separately.

1. Create a Turnstile widget for the exact site hostnames. Set the public build variable `PUBLIC_TURNSTILE_SITE_KEY` and the runtime secret `TURNSTILE_SECRET_KEY`.
2. Set the runtime secret `INQUIRY_WEBHOOK_URL` to a private HTTPS webhook that accepts JSON, routes to the approved inbox, and returns a 2xx only after accepting the inquiry. Keep its URL private. Treat submitted values as untrusted plain text. Do not use them as mail headers.
3. Set `PUBLIC_INQUIRIES_ENABLED=true` for build and runtime and redeploy. Test both forms on the preview domain and verify inbox delivery before enabling production.

Payload fields are `kind`, `name`, `email`, `company` and `message`. Contact adds `size` and `platform` (array). Check adds `scale` and `cloud`. No Turnstile tokens are forwarded.

Use `node --test tests/inquiry.test.js` for isolated tests. Astro dev alone does not serve Pages Functions.
