# HYROX BKK — Training Plan Web App

14-week training plan website for BYD HYROX Bangkok 2026, Men's Doubles Open.
Deployed to GitHub Pages via GitHub Actions.

## Stack

- **React 18** + **Vite 5** — no router, pure state-driven navigation
- **No CSS framework** — all styles are inline React style objects
- **Fonts** — Barlow Condensed (headings/labels) + Outfit (body), loaded from Google Fonts
- **Storage** — `localStorage` via the thin async adapter in `src/App.jsx`

## Design tokens

All colours live in the `C` object at the top of `src/App.jsx`:

| Token | Hex | Use |
|---|---|---|
| `bg` | `#080D1A` | Page background |
| `surface` | `#0D1424` | Card / panel background |
| `surfaceHigh` | `#111929` | Elevated surface (active states) |
| `border` | `#1C2535` | Default border |
| `borderHi` | `#2A3A52` | Active / focused border |
| `text` | `#E8EDF8` | Primary text |
| `muted` | `#5A6A82` | Secondary text |
| `dim` | `#3A4A62` | Tertiary / disabled text |
| `lime` | `#C8FF00` | Accent — active tabs, Race phase |
| `limeD` | `#9AC400` | Darker lime (hover states) |

Session type colours are in the `SESSION` map — each has `stripe`, `bg`, `badge`, and `label`.

## Project structure

```
├── src/
│   ├── main.jsx        React entry point
│   └── App.jsx         All components and data (single file)
├── index.html
├── vite.config.js      base: "./" for GitHub Pages compatibility
├── package.json
└── .github/
    └── workflows/
        └── deploy.yml  Build + deploy to GitHub Pages on push to main
```

## Local dev

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # output → dist/
npm run preview   # preview the production build locally
```

## Deployment

Push to `main` — the Actions workflow builds and deploys automatically.

**First-time setup** (do this once in the GitHub repo settings):
1. Go to **Settings → Pages**
2. Set **Source** to **GitHub Actions**

The live URL will be `https://<username>.github.io/<repo-name>/`.

## Data model

Tracker entries are stored in `localStorage` with keys prefixed `bkk:`.
Each entry is a JSON string: `{ type, week, result, notes, savedAt }`.

`type` is one of: `intervals` | `half_sim` | `full_sim` | `5km`

## Editing the plan

All training data lives in the `PHASES` array in `src/App.jsx`. Each phase has:
- `weeks[]` → each week has `sessions[]`
- Each session: `{ day, type, name, detail, key?, sim? }`

`type` must match a key in the `SESSION` map to get the right colour stripe.
