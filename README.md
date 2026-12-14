# Futures Trading with Kelly Ann

Redesign of futurestradingwithkellyann.com. Next.js (App Router), Tailwind CSS v4, shadcn/ui, Motion, Zustand.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
```

## Where the content lives

There is no backend. Everything is a file, and every page is prerendered.

| To change | Edit |
| --- | --- |
| Prop accounts: prices, rules, codes, ratings | `src/data/props.json` |
| Kelly Ann's notes per account (keyed by account id) | `src/data/notes.json` |
| Color-coded ranking of all firms | `src/data/rankings.json` |
| Giveaway winners by month | `src/data/winners.json` |
| Videos and shorts, and their descriptions | `src/data/videos.json`, `src/data/video-descriptions.json` |
| Expected moves | `src/data/expected-moves.json` |
| Testimonials, terms | `src/data/testimonials.json`, `src/data/terms.json` |
| Top deals, ranked picks, navigation, social and affiliate links | `src/lib/site.ts` |
| Colors (from `reference/`), radius, shadows (light and dark) | `src/app/globals.css` |
| Default columns of the Prop Rules table | `src/lib/fields.ts` |
| Logo, portraits and banner; sister-site logos | `public/images/brand`, `public/images/partners` |
| Background and border effects | `src/components/effects`, styled by the `fx-`, `magic` and `btn` classes in `src/app/globals.css` |

## Connecting a backend later

- **Forms:** `src/components/site/mail-form.tsx` opens the visitor's email app. Replace `openDraft` with a request, and add a bot check such as Turnstile.
- **Data:** each JSON file is read through one module in `src/lib`. Swap the import for a fetch there.
- **Old URLs:** `next.config.ts` redirects every `.html` address from the previous site.
