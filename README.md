# SHAIDS Meet the Team

The team showcase for **SHAIDS — Students Hive of AI & DS** at Datta Meghe College of Engineering (DMCE). The site presents the current **2026–27** team and preserves the **2025–26** team as an interactive archive.

## Highlights

- **Animated landing** — choose an academic year from a pair of floating folders, with a cursor glow, drifting orbs, parallax, and frosted "spectral tile" lighting.
- **Two distinct experiences** — a violet neon interface for 2026–27 and a cream, sepia-toned CRT archive for 2025–26.
- **Full roster** — 18 members for 2026–27 and 17 records for 2025–26, each with role, bio, and social links.
- **Record dialog** — open any member for a detailed view, move through the roster with `←` / `→`, and close with `Esc`.
- **Responsive and accessible** — fluid layouts, a skip link, focus handling, and `prefers-reduced-motion` support.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | React 18 |
| Build tool | Vite 5 |
| Routing | React Router 6 |
| Styling | Hand-written CSS design system (`src/styles/globals.css`) |
| Icons | Hugeicons |

## Getting started

Requires Node.js 18 or newer.

```bash
git clone https://github.com/Muhammadsaqlain-n1/shaids-meet-the-team.git
cd shaids-meet-the-team
npm install
npm run dev
```

Open <http://localhost:5173>.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Routes

| Route | Page |
| --- | --- |
| `/` | Landing and academic-year selection |
| `/team/2026-27` | Current team |
| `/team/2025-26` | Archived team |

Unknown routes fall back to the landing page.

## Project structure

```text
public/
  shaids-logo.png          Official SHAIDS badge
  team/2025-26/            Archive portraits
  team/2026-27/            Current portraits
src/
  components/              Viewers, graphics, spectral tiles, shared UI
  data/                    team2025.js, team2026.js, siteLinks.js
  pages/                   TeamHome, Team2026, Team2025
  styles/globals.css       Design system, themes, and animations
```

## Updating the roster

Roster data lives in `src/data/`:

- `team2026.js` — current team
- `team2025.js` — archived team

Each entry includes a name, role, bio, image path, and optional social links. Add the portrait to `public/team/<year>/`, then reference it with a root-relative path such as `/team/2026-27/jane-doe.png`. If a portrait is missing, the UI renders a placeholder automatically.

## Deployment

The app is a static single-page site. Build with `npm run build` and serve the `dist/` folder. Configure the host to rewrite unknown paths to `index.html` so direct links to `/team/2026-27` and `/team/2025-26` resolve correctly.

## Branding and credits

The SHAIDS badge and team portraits belong to SHAIDS, DMCE. Fonts are loaded from Google Fonts: Michroma, Space Grotesk, and Space Mono.

## React Bits

`components.json` is configured with the React Bits registries. Installing from the official registry requires a license key:

```bash
# .env.local
REACTBITS_LICENSE_KEY=your_key_here
```

Then run the desired installer, for example:

```bash
npx shadcn@latest add @reactbits-starter/spectral-tiles-tw
```

The Spectral Tiles effect used on this site is a locally maintained implementation in `src/components/SpectralTiles.jsx`, so the project builds without a license key.
