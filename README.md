# Telangana District Health-Service Segmentation (Hyderabad Focus)

Interactive data analyst case study built from public district-year Health Management Information System (HMIS) aggregates spanning **FY2018–19 to FY2020–21 (Provisional)** across **31 paired districts** in Telangana.

## Verified Findings Summary

- **Model Selection:** K-means (`K = 2`) selected among candidate partitions satisfying the **5% minimum segment-size rule** in both periods (`mean silhouette = 0.370`).
- **FY2020–21 (Provisional) Segments:** `22` lower-activity districts (`71.0%`) and `9` core service districts (`29.0%`).
- **Migration (`FY2019–20` to `FY2020–21` Provisional):** Across `31` paired districts, `26` kept their segment and `5` moved.
- **Hyderabad Focus:**
  - Allopathic OPD Visits: `4,951,514` (`FY2020–21` provisional) vs `5,328,226` (`FY2019–20`).
  - Institutional Deliveries: `84,719` (`FY2020–21` provisional) vs `129,183` (`FY2019–20`).
- **Data Grain & Caveats:** District-year aggregates only (no patient-level, hospital billing, admission, bed, length-of-stay, diagnosis, or readmission records). Recommended costs are planning assumptions, not actual budgets or proven savings.

## Project Structure

- `src/case-study/data/verifiedStudy.ts` — Single source of truth for verified metrics, model selection rationale, and limitations.
- `src/case-study/utils/metrics.ts` & `metrics.test.ts` — Pure calculation helpers and `node:test` unit assertions.
- `src/case-study/hooks/useMotionPreference.ts` — Motion On/Off persistence (`localStorage`) + `prefers-reduced-motion` support.
- `src/case-study/components/` — Top navigation layout, scroll progress indicator, hero topology artwork, and interactive SVG charts.
- `src/case-study/pages/` — Six views: Home, Case Study, Data & Methods, Results, Resources, and Sources & Limitations.

## Local Development & Verification

```bash
npm install
npm run dev
```

Run unit tests and TypeScript / Vite build checks:

```bash
npx --yes tsx --test src/case-study/utils/metrics.test.ts
npm run lint
npm run build
```

## Adding External Source Files (Optional)

If you have the original `.pdf` report, `.ipynb` notebook, or per-district `.csv` tables, place them under `public/resources/` so Vite copies them cleanly to `dist/resources/` during production builds.

## GitHub Pages Deployment

1. Set the repository subpath in `vite.config.ts` if deploying to `https://<username>.github.io/<repo>/`:
   ```ts
   export default defineConfig({
     base: '/<repo>/',
     // ...
   });
   ```
2. Build the static bundle:
   ```bash
   npm run build
   ```
3. Push `dist/` via GitHub Actions (`.github/workflows/deploy.yml`):
   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   permissions:
     contents: read
     pages: write
     id-token: write
   jobs:
     deploy:
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist
         - id: deployment
           uses: actions/deploy-pages@v4
   ```
4. Enable **Pages -> Source: GitHub Actions** in your repository settings.
