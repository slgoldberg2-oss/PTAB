# PTAB Equity Grid

Cook County · New Trier Township · Assessment Year 2025  
Section V — Comparable Sales Grid Builder

## What it does

Enter up to 5 property PINs (Subject + 4 Comps) and their Total Assessed Values. The app auto-fills all 25 Section V fields by looking up each PIN across two datasets:

- **New Trier dataset** — address, neighborhood, land sq ft, class, age, bathrooms, living area, fireplaces, sale date/price, land assessment
- **2025 Residential PTAB Chart** — design/stories, exterior construction, dwelling units, basement type, AC, garage

## Deploy to Railway

1. Push this repo to GitHub
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub repo
3. Select this repo — Railway auto-detects Node.js and deploys
4. Your app will be live at a `*.railway.app` URL within ~2 minutes

No environment variables needed.

## Run locally

```bash
npm install
npm start
# Open http://localhost:3000
```

## Project structure

```
ptab-equity-grid/
├── server.js          # Express server — serves frontend + /api/pin/:pin endpoint
├── package.json
├── public/
│   └── index.html     # Frontend UI
└── data/
    ├── nt.json        # New Trier dataset (23,196 properties)
    └── ptab.json      # 2025 Residential PTAB Chart (18,194 properties)
```
