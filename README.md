# harshitachourasia.com

Portfolio of **Harshita Chourasia**, UX designer working across automotive, SaaS, edtech, healthtech and visual design.

The site is designed and hosted in [Framer](https://www.framer.com). This repository holds the custom React code components written for it. Each one is a Framer code component with property controls, so it can be dropped onto the canvas and tuned without touching code.

## Components

| Component | Where it lives on the site | What it does |
|---|---|---|
| [`GazeEye`](components/GazeEye.tsx) | Experience section, 404 page | A halftone eye drawn from a 5px dot grid. The iris follows the cursor, drifts when idle, blinks, and the whole eye floats slowly. |
| [`PixelHands`](components/PixelHands.tsx) | Footer | Two dotted hands reaching for each other. The fingertips breathe closer and apart, dots scatter away from the cursor and assemble on entry. A vignette keeps the footer text readable. |
| [`TextStagger`](components/TextStagger.tsx) | Section headings | Line by line reveal that measures real line wraps. Wrap a word in `*asterisks*` to set it in the script accent font. |
| [`AchievementReel`](components/AchievementReel.tsx) | Achievements | Endless, seamless image showreel with captions, pause on hover and faded edges. |
| [`ScrollCounter`](components/ScrollCounter.tsx) | Selected Work | Rolling `01 / 04` counter that tracks which project card is in view, aware of sticky stacked cards. |

<p>
  <img src="docs/gaze-eye.gif" alt="GazeEye following the cursor" width="420">
</p>
<p>
  <img src="docs/pixel-hands.png" alt="PixelHands dotted hands in the footer" width="600">
</p>

## Using a component in Framer

1. In your Framer project, open **Assets → Code → New code file**.
2. Paste the contents of a file from `components/` and save.
3. Drag the component onto the canvas and adjust it in the right panel.

The eye and hand drawings are stored inside the files as compact run-length encoded dot grids, so there are no image files to upload.

## Design notes

- Background: space blue `#070E1E`, footer `#111`
- Type: BDO Grotesk, with Betania Patmos GDL as the script accent at 55% Ice White
- Motion respects `prefers-reduced-motion`, and all canvas animations pause when they scroll out of view.
