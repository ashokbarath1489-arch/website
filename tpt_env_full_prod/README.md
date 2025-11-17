
# Tirupathur District Environmental Portal — Production Repo

This repository is a production-ready scaffold for an open-source environmental portal for Tirupathur district.
Features included:
- Bilingual UI (English + Tamil)
- Leaflet map with sample GeoJSON and support for ArcGIS/Sentinel-2 NDVI embeds
- Sample **real-like** datasets for air, water, soil, biodiversity, and green cover (mocked but realistic)
- Downloadable charts (PNG via html2canvas) and CSV export
- Admin panel (simple password-protected UI) for uploading reports (uploads saved via Netlify Function + GitHub)
- Community submission portal using Netlify Functions to commit to `data/submissions.json`
- Deployment-ready for Netlify / Vercel / GitHub Pages

**Important:** This repo includes mock/sample data to get started. Replace `data/*.json` with your real datasets or provide the CSV and use `src/utils/csvToGeoJSON.js` to convert.

## Quick start (local)
1. `npm install`
2. `npm start`

## Deploy to Netlify
1. Push repo to GitHub.
2. In Netlify, connect the repo.
3. Set environment variables:
   - `GITHUB_TOKEN` (personal access token with `repo` scope)
   - `GITHUB_OWNER` (your GitHub username or org)
   - `GITHUB_REPO` (repo name)
   - `ADMIN_PASSWORD` (optional, for admin panel simple auth)
4. Build command: `npm run build`, Publish directory: `build`

## Data files
- `data/air.json` — daily PM2.5 stations (sample)
- `data/water.json` — water quality samples with WQI
- `data/soil_samples.geojson` — 50-grid soil samples (coordinates + properties)
- `data/biodiversity.json` — species list
- `data/green_cover.geojson` — sample polygons for green areas

## NDVI / ArcGIS integration
This project includes an example **ArcGIS iframe embed** and instructions to publish a Sentinel-2 NDVI layer using platforms like:
- Google Earth Engine (export GeoTIFF / tile service)
- Sentinel Hub or AWS Public Sentinel-2 tiles (requires account)
- ArcGIS Online (publish a hosted tile layer)

## Security notes
- The Netlify function commits to your repository and requires `GITHUB_TOKEN`. Keep it secret.
- For production admin access, use Netlify Identity / OAuth / Auth0 instead of the simple password.

