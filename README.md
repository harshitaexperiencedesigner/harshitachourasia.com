# harshitachourasia.com

Portfolio of **Harshita Chourasia**, UX designer working across automotive, SaaS, edtech, healthtech and visual design.

Built with [Next.js](https://nextjs.org) and hosted on Vercel. It started as a Framer site and was rebuilt here so the code is fully owned, with no badge and no subscription.

## Edit the content

Most changes are text edits in `src/content/`:

| File | What it holds |
|---|---|
| `src/content/projects.ts` | All case studies: title, category, year, cover image, text and gallery images |
| `src/content/experience.ts` | Work experience, the process cards and the achievements showreel |
| `src/content/site.ts` | Navigation, hero video and the contact form email |

Images live in `public/images/`. Replace a file with one of the same name, or add a new one and point to it from the content files.

Push to the `main` branch and Vercel publishes the change in about a minute.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Pages

`/` home, `/projects`, `/projects/[slug]` case studies, `/experience`, `/contact`, plus a custom 404.

## Custom components

| Component | What it does |
|---|---|
| `GazeEye` | Halftone eye drawn from a dot grid. The iris follows the cursor, drifts when idle, blinks and floats. |
| `PixelHands` | Two dotted hands reaching for each other in the footer, scattering away from the cursor. |
| `TextStagger` | Line by line reveal for large statements. `*words*` in asterisks use the script accent font. |
| `AchievementReel` | Endless image showreel with captions. |
| `ScrollCounter` | Rolling `01 / 04` counter that tracks the project card in view. |

<p>
  <img src="docs/gaze-eye.gif" alt="GazeEye following the cursor" width="420">
</p>
<p>
  <img src="docs/pixel-hands.png" alt="PixelHands dotted hands in the footer" width="600">
</p>

The original Framer versions of these components are kept in `framer-components/`.

## Design notes

- Background: space blue `#070E1E`, footer `#111`
- Type: BDO Grotesk (put `BDOGrotesk-Variable.woff2` in `public/fonts/`; Inter is used until then), with Betania Patmos GDL as the script accent at 55% Ice White
- Motion respects `prefers-reduced-motion`, and canvas animations pause off screen
