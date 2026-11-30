# Photo shot list (Home page)

Every photo slot currently renders a labelled `[PHOTO]` placeholder. To swap one in:

1. Save the image to `src/assets/photos/` (JPG or WebP, at least 2000 px wide for full-bleed, 1200 px for cards).
2. Import it at the top of the page: `import heroImg from '../assets/photos/hero.jpg';`
3. Pass it to the slot: `<Photo image={heroImg} alt="..." label="..." />`

Astro resizes and converts it to responsive WebP/AVIF automatically.

**Rules (brand voice):** real-looking people, natural light, calm and competent. No hackers in hoodies,
padlock clip-art, glowing code rain or obvious stock clichés. Use only images you have a licence for
(your own shoot, or royalty-free sources such as Unsplash/Pexels). Never show logos of real client companies.

| # | Slot | Shot | Ratio |
|---|------|------|-------|
| 1 | Hero (full-bleed) | Consultant and small-business client at a conference table, laptop open, warm light. Subject on right third (text sits on the left). | 16:9+ |
| 2 | Secure card | Engineer and client reviewing Microsoft 365 security settings on a laptop | 3:2 |
| 3 | Steady card | Friendly help-desk technician with headset on a remote support call | 3:2 |
| 4 | Smart card | Two colleagues reviewing an automation dashboard on a wall screen | 3:2 |
| 5 | Remote support (large) | Technician at dual monitors on a remote session, client on video | 4:5 |
| 6 | Remote support (small) | Office worker at their desk, smiling after a quick fix | 1:1 |
| 7 | Why security-first | Two engineers reviewing a monitoring dashboard, calm and focused | 4:5 |
| 8 | AI with human in charge | Engineer approving an automated fix on a laptop | 4:3 |
| 9 | Who we help: professional offices | Small office team around a table with laptops | 4:3 |
| 10 | Who we help: nonprofits | Nonprofit staff collaborating in a bright shared space | 4:3 |
| 11 | Who we help: growing businesses | Owner and employee reviewing a new laptop setup | 4:3 |
| 12 | Who we help: hybrid teams | Remote employee on a video call from a home office | 4:3 |
| 13 | Founder | Headshot of Imhotep Yakub, natural light, business casual | 4:5 |
| 14 | CTA band (full-bleed) | Consultant and client shaking hands at the end of a meeting | 16:9+ |
