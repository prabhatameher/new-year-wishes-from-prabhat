# New Year 2027 — Wishes, Fireworks & Keepsakes

A refined, mobile-first interactive New Year 2027 web experience built for sharing on **WhatsApp** and **Instagram**.

## Features
- **Fixed Midnight Sky & Jewel-Toned Fireworks** — Glowing multi-colour aerial pyrotechnics launched via the hero button or fixed floating starburst button.
- **Realistic Web Audio Foley** — Mortar thump, sub-bass aerial boom, sky echo, crackling sparks, metallic foil scrape, playing-card riffle, match + ember burn, rubber stamp thwack, crystal glass clink, and camera shutter click.
- **Filterable Fortune Ticket (`01`)** — Brushed champagne-gold foil scratch card across *All*, *Career & Wealth*, and *Travel & Life*, with `1080×1920` Story PNG export.
- **Clean Slate Ritual (`02`)** — Release a 2026 habit or memory into rising amber embers.
- **Bespoke Greeting Card Studio (`03`)** — 4 tones (*Warm*, *Ambitious*, *Gratitude*, *Witty*), 5 metallic card finishes, custom recipient & message, and `1080×1350` PNG download.
- **5-Deck 2027 Bingo (`04`)** — *Ambition*, *Career & Craft*, *Travel & Culture*, *Spontaneous*, and *Balance*, with `1080×1920` Story PNG export.
- **Word of 2027 (`05`)** — Choose a guiding word (*Clarity*, *Momentum*, *Audacity*, *Craft*, *Stillness*, *Freedom*) that softly shifts ambient lighting and stamps onto your greeting card.
- **Dynamic Sharer Personalization** — Pass `?from=YourName` to personalize the animated header, hero greeting, Story exports, and WhatsApp share message.

## CI/CD & Vercel Deployment
This repository includes a **GitHub Actions CI/CD workflow** at `.github/workflows/deploy.yml`:
1. **CI (`validate`)** — Runs on every push and pull request to `main` (`node --check app.js`, `vercel.json` JSON validation, required asset checks).
2. **CD (`deploy-vercel`)** — Runs on every push to `main`:
   - **Recommended (Zero Secrets):** Connect this GitHub repo directly in your [Vercel Dashboard](https://vercel.com/new) (or under your claimed project's **Settings → Git**) for automatic production & preview deploys on every push.
   - **GitHub Actions CLI Deploy (Optional):** Add `VERCEL_TOKEN` (and optionally `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`) under **GitHub Repo → Settings → Secrets and variables → Actions**.

## Local Preview
Open `index.html` with any static server, e.g.:
```bash
python3 -m http.server 4173
```
