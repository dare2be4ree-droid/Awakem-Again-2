# Amber's Alchemy Automation Engine — Setup & Strategy

## What this does

Five Netlify Functions running on your existing stack (Netlify + Neon + Resend), all in your brand voice, light magic only:

| Function | Schedule | Job |
|---|---|---|
| `scheduled-social` | Daily 9am MT | Claude writes 3 on-brand post drafts (IG/Pinterest/FB) → saved to DB → emailed to you to post |
| `scheduled-payment-followup` | Every 6h | Gentle Cash App/Venmo reminders at 24h and 72h for unpaid orders |
| `scheduled-newsletter` | Sundays 10am MT | Claude writes the weekly newsletter → sent to all active subscribers |
| `scheduled-weekly-report` | Mondays 8am MT | Traffic, referrers, orders, subscriber growth digest to your inbox |
| `subscribe` / `track` | On demand | Email capture with welcome + SECOND10; first-party cookieless analytics |

## Install (one time)

1. Copy `netlify/functions/*.mjs` into the repo's `netlify/functions/` folder.
2. Run `db/002_marketing_engine.sql` against Neon (SQL editor in the Neon console — paste and run).
3. In Netlify → Site settings → Environment variables, confirm/add:
   - `DATABASE_URL` ✅ (already set)
   - `RESEND_API_KEY` ✅ (already set)
   - `SITE_URL` ✅ (already set)
   - `ANTHROPIC_API_KEY` ⬅️ new — from console.anthropic.com
4. Ensure `@neondatabase/serverless` is in `package.json` dependencies (it should be already).
5. Push. Netlify auto-registers the schedules from each file's `export const config`.

## Frontend hooks (small additions)

- **Email capture:** POST `{email, source}` to `/.netlify/functions/subscribe` from a footer field, the quiz results screen (`source:"quiz"`), and checkout (`source:"checkout"`). This is your #1 retention lever.
- **Analytics beacon:** paste the snippet from the top of `track.mjs` into the site layout, and fire `add_to_cart` / `checkout_start` events from the cart code (do not touch the herbal quiz's internals — fire `quiz_complete` from the results page only).

## Driving traffic (the "algorithm" outside the code)

Automation can draft and measure, but platforms don't allow fully unattended posting without their business APIs — so the loop is: **engine drafts daily → you post in 2 minutes → weekly report tells you which channel is winning → double down there.**

Priority channels for this brand:
1. **Pinterest** — evergreen, search-driven, ideal for herbal/aesthetic content. Pins keep pulling traffic for months. Aim: 1 pin/day from the daily drafts.
2. **Instagram Reels/TikTok** — apothecary b-roll (pouring tea, soap cutting, candlelight) with the drafted captions.
3. **SEO** — each Grimoire-adjacent topic (public pages 1–7 tier) can become a blog/index page targeting "herbal ___" searches; the 333-botanical Herbal Index is a long-term SEO goldmine.
4. **QR code on product catalog** → already planned for the Grimoire subscription; also point it at the subscribe form.

## Acquisition → retention loop

1. Social/SEO/QR bring visitors → 2. Quiz + welcome discount capture emails → 3. Weekly newsletter keeps the circle warm → 4. Grimoire subscription ($7.77/mo) converts fans to recurring revenue → 5. Payment nudges recover would-be-lost orders → 6. Weekly report tells you what to feed.

## Guardrails baked in

- Payments mention **Cash App ($AmberPatten92) and Venmo (@Amber-Patten-92) only**.
- All generated content is prompted with the **light-magic-only** ethic and no-medical-claims language.
- Herbal Quiz untouched.
- Brand shell uses `#150b26` / `#1f1336` / `#d4af37` with serif type to match Cinzel/EB Garamond.
