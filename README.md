# Futures Trading with Kelly Ann

The FTWKA website, built from the approved prototype in `reference/`. Next.js (App Router), Tailwind CSS v4, Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

## Pages

| Page | Route |
| --- | --- |
| Home | `/` |
| Prop Rules | `/prop-rules` |
| Live Streamers | `/live-streamers` |
| Contact Me | `/contact` |

Giveaway Winners and LiveWire Indicators in the menu open their own sites. Addresses from the earlier site redirect to the closest page (`next.config.ts`).

## Where the content lives

There is no backend. Everything is a file, and every page is prerendered.

| To change | Edit |
| --- | --- |
| Prop accounts: prices, rules, codes, partner links | `src/data/props.json` |
| Partner order, promo tags, review videos, logos | `src/lib/partners.ts` |
| Platform logos in the Prop Rules table | `src/lib/platforms.ts`, files in `public/images/platforms` |
| Videos, newest first. Add `"short": true` to a YouTube Short | `src/data/videos.json` |
| Testimonials (real quotes, keep them word for word) | `src/lib/testimonials.ts` |
| Live schedule and host bios | `src/lib/hosts.ts` |
| Menu, social and outside links | `src/lib/site.ts` |
| Colors, buttons and effect styles | `src/app/globals.css` |

Partner cards and the scrolling deal ribbon at the top take their code, lowest price and highlights from `props.json`, so they always match the table. Tradesyncer is a tool, not a prop firm, so its details are in `src/lib/partners.ts`.

## Effects

`src/components/effects` holds the hero candles, the drifting sparks, the sparks on copied codes and the pointer glow. To reuse them in a new section: `className="reveal"` fades a block in on scroll, `data-fx="tilt"` or `data-fx="glow"` makes a card react to the pointer, and `className="beam"` runs a light around a border. All of them switch off for visitors who ask for reduced motion.

## Before launch

- **Forms:** the contact form and newsletter open the visitor's email app. Replace `openEmail` in `src/lib/email.ts` with a request to the email service.
- **Partner logos:** for a new partner, add a square image with its own background (192 × 192) to `public/images/partners` and set `logo` in `src/lib/partners.ts`. Cards show initials until then.
