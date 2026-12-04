# Rio Espinosa — Portfolio

A quiet, editorial portfolio for Rio Espinosa. Built with Astro 7, TypeScript,
hand-written CSS, and vanilla JavaScript. Fonts and images are self-hosted.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:4321.

```bash
npm run build      # static site in dist/
npm run preview    # preview the production build
npm run check      # Astro + TypeScript diagnostics
npm run og         # regenerate og.png and apple-touch-icon.png
```

## Content

Personal details live in `src/data/site.ts`. The final domain is set by
`site.url` there.

- **Projects:** Guise, Juanscan, and ProMorph in `src/content/projects/`.
  Jobber is kept as a draft and is excluded from the site.
- **Writing:** two posts in `src/content/writing/`.
- **Project media:** covers and galleries in `public/images/projects/`.
  Project preview videos live at `public/guise-preview.mp4` and
  `public/juanscan-intro.mp4`.
- **About:** six photos in `public/images/about/`, with the Taipei 101 photo
  pinned as the center of the fan.
- **Portrait:** `public/portrait.jpg`, with the square crop at
  `public/images/rio-espinosa-avatar.jpg`.
- **Social card:** `public/og.svg` and `public/og.png`.
- **Resume:** `public/ESPINOSA_RESUME.pdf`, served from `/resume.pdf`.

Project cards use a 31:18 cover ratio (1600 × 930). Gallery images can use any
ratio; the modal fits them with `object-fit: contain`.

Large source media is kept in `src/assets/originals/` and is not committed.
The optimized files in `public/` are what ship.

## Deploying

The output is fully static:

- Build command: `npm run build`
- Output directory: `dist`
- Node: 22.23.4 or newer

Set `site.url` in `src/data/site.ts` before a production build. Canonical URLs,
Open Graph tags, the sitemap, RSS links, and structured data all derive from it.

## Structure

```text
public/
  images/projects/      # covers, galleries, preview posters
  images/about/         # About fan photos
  images/blog/          # article images
  guise-preview.mp4
  juanscan-intro.mp4
  ESPINOSA_RESUME.pdf
  favicon.svg
  og.svg / og.png
src/
  components/           # header, intro, work list, modals, writing list
  content/
    projects/           # Markdown project entries
    writing/            # Markdown posts
  data/site.ts          # profile, links, experience, research
  layouts/BaseLayout.astro
  pages/                # home, work/[id], writing/[id], feeds, robots, llms
  styles/global.css     # tokens, reset, typography, shared UI
```
