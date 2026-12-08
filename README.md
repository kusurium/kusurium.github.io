# vanillaos ✦ ~

Vanilla’s personal site, live at [vanilla-phu.github.io](https://vanilla-phu.github.io/). It’s a dark-blue terminal sitting at the bottom of the sea: low-poly, dithered 3D fish, moons and stars, a working little shell, and pages about the things I love.

Built with React, Vite and plain CSS. three.js only runs at build time to generate the 3D meshes.

## Pages

| group | pages |
| --- | --- |
| `boot/` | Home (neofetch, clock, moon phase, fortune) · Whoami · Terminal |
| `likes/` | Likes (coding, UI design, gaming, caffeine, sweets) · Games (FPS, sandbox, drawing) · Hobbies |
| `worlds/` | Ocean (depth dive, aquarium) · Sky (moonwatch, orrery, astrology) · Gallery (my drawings + moodboard) |
| `friends/` | Links · Mei’s Orbit · Guestbook |

There’s also a hidden page. Have fun looking.

Press <kbd>Ctrl</kbd> <kbd>K</kbd> anywhere to jump between pages. The status bar switches between the four bundled terminal fonts and three colour themes.

## Develop and build

Use Node.js 22.12+ and npm.

```sh
npm ci --ignore-scripts
npm run dev
npm run build
npm run preview
```

Pages use URL hashes (`#ocean`, `#sky`…), so deep links work on GitHub Pages without server routing. Old hash links from earlier designs are redirected via `legacy` in `src/data/site.js`.

## Where things live

- `src/data/site.js`: all text, page list, socials, facts, poems, moodboard groups.
- `src/three/glyphs.js`: the 3D icons. A tiny WebGL2 renderer draws low-poly models with a Bayer-dither, pixel and glimmer shader into one atlas, then copies each glyph into its canvas. Add a model to `models` to get a new glyph.
- `src/three/shapes.js` + `scripts/glyph-geometry.js`: the meshes. At build time three.js turns these into packed vertex data, so it never ships to the browser.
- `src/utils/perf.js`: the `fx` toggle. Auto switches to lite on slow devices (lower glyph and backdrop frame rate, no blur or glow filters).
- `src/components/Backdrop.jsx`: the pixel sky-to-sea background (stars, meteors, moon, fish schools, bubbles).
- `src/components/term.jsx`: panes, typewriter, scramble, meters, reveal/tilt effects, modal and the page palette.
- `src/sections/`: page content. `sky-math.js` computes the real moon phase and sun signs.
- `src/styles/`: `base.css` (tokens, layout, chrome), `pages.css` and `worlds.css` (page styles).
- `src/assets/ref/`: moodboard references saved from around the internet. They belong to their original artists; only the four drawings in `src/assets/art-*.webp` are mine.
- `src/assets/fonts/`: Latin subsets of JetBrains Mono, Iosevka Term, Code New Roman and Comic Shanns Mono, all under the SIL Open Font License (licences included).

All animation respects `prefers-reduced-motion`: the backdrop and 3D icons render a single still frame, and transitions are turned off.

The guestbook is stored only in the visitor’s own browser and is never sent anywhere.

## Deploy

Pushes to `main` run `.github/workflows/pages.yml` (**Deploy Vanilla**), which builds `dist/` and publishes it to GitHub Pages. The previous café design is kept on the `vanilla-cafe-backup` branch.
