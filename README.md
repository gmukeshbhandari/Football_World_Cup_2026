# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

# ⚽ FIFA World Cup 2026 Schedule

A complete, professional React app showing all 104 matches of FIFA World Cup 2026.

## Features

- **All 104 matches** — Group Stage through Final, with Nepal Standard Time (NPT)
- **Nepali calendar dates** — every match shows the corresponding Bikram Sambat date
- **Filter & Search** — by stage, group, team, or keyword
- **Quick stage pills** — one-click to filter by tournament stage
- **Bookmark system** — save matches to "My List"
- **Groups tab** — all 12 groups with team standings layout
- **Stadiums tab** — all 16 venues with details and match counts
- **Match detail popup** — full info on click
- **Dark theme** — deep navy + gold design

## Project Structure

```
src/
├── main.jsx                  # React entry point
├── App.jsx                   # Root component + state
├── index.css                 # All styles (dark theme, responsive)
├── data/
│   ├── matches.js            # All 104 matches + stage styles
│   ├── groups.js             # 12 groups × 4 teams
│   └── stadiums.js           # 16 stadiums
│   └── standings.js          # Points
│   └── matchResults.js
├── hooks/
│   └── useLocalStorage.js    # Save Favorite Game
│   └── useMatchFilter.js     # Custom hook: filter + group by date
|   └── useMatchStatus.js
|── utils/
|   └── nepalTime.js
└── components/
    ├── Header.jsx             # Navigation bar + logo
    ├── FilterBar.jsx          # Search + select filters
    ├── MatchCard.jsx          # Individual match tile
    ├── MatchModal.jsx         # Match detail popup
    ├── ScheduleView.jsx       # Main schedule tab
    ├── GroupsView.jsx         # Groups tab (12 group tables)
    ├── StadiumsView.jsx       # Stadiums tab (16 venue cards)
    ├── TodaySection.jsx       # Todays Match Detail
    └── MyListView.jsx         # Bookmarked matches tab
```

## Setup & Run

### 1. Install dependencies

```bash
npm install
```

### 2. Start development server

```bash
npm run dev
```

Open http://localhost:5173

### 3. Build for production

```bash
npm run build
```

## Tech Stack

- **React 18** with hooks
- **Vite 5** for dev server and bundling
- **Barlow Condensed** + **Barlow** fonts (Google Fonts)
- Pure CSS (no CSS framework — custom variables + responsive grid)

## Times

All match times are displayed in **Nepal Standard Time (NPT, UTC+5:45)** — exactly as listed on FIFA's official Nepal schedule.

## Data Source

- https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/scores-fixtures?country=NP
