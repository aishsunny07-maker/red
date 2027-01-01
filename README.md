# Red Flag — Fine Fragrance

A static, client-side luxury fragrance storefront built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Configured to build cleanly and deploy directly to **GitHub Pages** with zero backend dependencies.

## Features

- **Editorial Storefront:** Crisp Alabaster (`#FAF9F7`), Soft Stone (`#F0EDE8`), Obsidian (`#1A1A1A`), and restrained Crimson (`#8B1E24`) palette paired with *Cormorant Garamond* and *Plus Jakarta Sans*.
- **Catalog & Smart Filtering:** Eight curated fragrances with scent family filters (`All`, `Woody`, `Amber`, `Floral`, `Fresh`, `Oud`) and price/featured sorting.
- **Product Detail Drawer:** Dynamic bottle size pricing (`30ml`, `50ml`, `100ml`), full Olfactory Pyramid (Top, Heart, Base notes), longevity and sillage bars, and one-click add to bag.
- **3-Step Scent Finder Quiz:** Interactive consultation matching mood, time of day, and preferred accords to the right *Red Flag* edition.
- **Live Search Overlay:** Instant filtering across fragrance names, families, concentrations, and individual notes.
- **Persistent Shopping Bag:** `localStorage`-backed cart with quantity controls, free-shipping progress bar ($150 threshold), and simulated checkout confirmation.

## Local Development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## Build Locally

```bash
npm run build
npm run preview
```

## Publish to GitHub Pages

This project uses `base: './'` in `vite.config.ts`, state-based navigation (zero 404 refresh issues), and bundled asset imports so it works under any GitHub Pages subpath (`https://<username>.github.io/<repo-name>/`).

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial Red Flag storefront"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```

2. Build and deploy the `dist` directory to the `gh-pages` branch:
   ```bash
   npm run deploy
   ```
   (`predeploy` automatically runs `npm run build` before publishing.)

3. In your GitHub repository, open **Settings → Pages**, set **Source** to **Deploy from a branch**, select the `gh-pages` branch and `/ (root)` folder, and save. Your storefront will be live within a minute.
