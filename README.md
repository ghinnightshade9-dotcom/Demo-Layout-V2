# NATTA COSMIC — Mobile-First Hybrid Overlay v4

A mobile-first 9:16 HTML/CSS/JS overlay for Streamingin Embed / URL.

## Layout behavior
- The composition is designed as one portrait phone layout (1080 × 1920 reference ratio).
- It fills the available browser/embed viewport directly (100vw × 100dvh), so the whole layout is visible on a phone without desktop mode, manual zoom, or scrolling. The reference design canvas is 1080 × 1920; on devices with a different screen ratio, the layout adapts to the actual portrait viewport.
- The outer cosmic background remains opaque.
- The gameplay window, Top Donation, Top Like, and Music Playlist bays are empty and transparent.
- Only decorative borders, corner stars, and subtle edge/glow animations are drawn around those bays. No text, icons, lists, charts, placeholders, or visualizers are drawn inside them.
- The ticker strips above and below gameplay are decorative moving light accents only.

## Files
- `index.html` — layout structure
- `style.css` — 9:16 responsive scaling, background, frames, and animations
- `script.js` — lightweight initialization and reduced-motion support

## Local preview
Open `index.html` directly in a mobile browser, or run a local static server:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to Vercel
1. Upload the contents of this folder to the root of a GitHub repository.
2. Import the repository into Vercel.
3. Select **Other** as the framework preset; leave build command empty and set output directory to `.`.
4. Deploy and copy the HTTPS URL.
5. Paste the URL into Streamingin's Embed / URL element.
6. Set Embed background to `transparent`, opacity to `1`, and fit the embed to the full portrait canvas.

## Streamingin layering
Keep this overlay as the visual base. Add native game capture and native widgets above it, positioning them inside the empty frames. The HTML overlay does not read Streamingin event data or replace native widgets.


## v5 layout revision
- Kept the overall overlay canvas in portrait 9:16 (1080 × 1920 design basis).
- Reduced the gameplay frame height from 44.2% to 35.5% to give the header and lower widgets more balanced space.
- Reorganized the lower widgets: Top Donation and Top Like are now stacked vertically in the left column; Music Playlist is one full-height panel in the right column.
- Shortened the decorative footer and ambient strip.
- All widget interiors remain transparent and empty; only their borders and edge animations are rendered by this page.
