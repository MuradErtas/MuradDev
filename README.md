# muradertas.dev

Personal portfolio of Murad Ertaskin, built with Next.js (App Router), TypeScript and Tailwind CSS and deployed on Vercel. Two of the projects, RL Snake and the Transformer vs. LSTM comparison, are live demos backed by Python (FastAPI + PyTorch) services on Railway.

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Without any environment variables the demo pages look for a FastAPI server on `http://localhost:8000` (development only).

## Environment variables

| Variable | Used by | Notes |
| --- | --- | --- |
| `RL_SNAKE_API` | `/api/rlsnake/*` | Base URL of the RL Snake FastAPI service. `https://` is added if missing. |
| `SLM_COMP_API` | `/api/slm/*` | Base URL of the language-model service. |
| `NEXT_PUBLIC_QUANTIUM_DASH_URL` | `/quantium` | Optional override for the embedded Dash app. |
| `NEXT_PUBLIC_STREAMLIT_DEMO_URL` | `/streamlit-demo` | Optional override for the embedded Streamlit app. |
| `NEXT_PUBLIC_WEBSCRAPER_DEMO_URL` | `/webscraper-demo` | Optional override for the embedded Streamlit app. |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`, `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | Contact form | If any is missing the form falls back to opening an email draft. |

In production, a missing `RL_SNAKE_API` or `SLM_COMP_API` makes the matching routes answer `503` instead of silently calling localhost.

## How the demos talk to Python

```
browser ──► /api/<demo>/* (Vercel route handler) ──► app/lib/backend.ts ──► FastAPI on Railway
```

- `app/lib/backend.ts` is the single backend client: URL normalisation, a hard timeout on every request, and consistent JSON errors. Errors that look like a cold start include `waking: true`.
- Health routes never return the backend URL.
- `app/hooks/useDemoBackend.ts` probes `/api/<demo>/health` when a demo page opens and keeps pinging for up to two minutes while a sleeping Railway service starts. `app/components/DemoStatus.tsx` shows that "waking up" state with progress, and controls unlock once the server answers.

| Route | Timeout to backend | `maxDuration` |
| --- | --- | --- |
| `/api/*/health` | 20 s | 30 s |
| `/api/rlsnake/start` | 25 s | 30 s |
| `/api/rlsnake/step`, `/reset` | 15 s | 30 s |
| `/api/slm/generate` | 55 s | 60 s |

## Project structure

```
app/
  page.tsx                  Homepage
  projects/                 Filterable project archive
  <project>/page.tsx        One page per project
  api/                      Proxies to the Python services
  components/               Site chrome, cards, project hero, demo status
  constants/projects.ts     The project catalogue (titles, copy, links, cover images)
  hooks/useDemoBackend.ts   Wake-up / health polling for demos
  lib/backend.ts            Shared server-side backend client
public/projects/*.svg       Project cover images
scripts/generate-covers.mjs Generates the cover images
```

To add a project, add an entry to `app/constants/projects.ts`, a cover in `public/projects/`, and a page under `app/`. The homepage, archive, page header and "next project" link all read from the catalogue.

## Cover images

Covers are SVGs generated from code so they share one art direction and stay sharp at any size:

```bash
node scripts/generate-covers.mjs
```

## Design notes

- Dark theme by default with a light theme toggle (saved in `localStorage`).
- Fonts via `next/font`: Inter Tight (UI), Instrument Serif (accents), JetBrains Mono (labels).
- Tokens live at the top of `app/globals.css`. Tailwind's `slate` and `blue` scales are remapped in `tailwind.config.js` so older utility-styled sections match the palette.
- Motion respects `prefers-reduced-motion`.
