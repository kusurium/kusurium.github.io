# Vanilla ♡

A Nekopara-inspired personal web café for Vanilla, live at [vanilla-phu.github.io](https://vanilla-phu.github.io/). The site is built with React, Vite, and CSS. Its 20 chapters include a character archive, sketch gallery, digital bedroom, interactive café, and local-only guestbook.

## Develop and build

Use Node.js 22.12+ and npm.

```sh
npm ci --ignore-scripts
npm run dev
npm run build
npm run preview
```

Vite emits `dist/`. Chapter links use URL hashes, so deep links work without server-side routing. The relative Vite base works on root and project Pages URLs. `public/404.html` is the standalone missing-page screen.

## GitHub Pages deployment

The `vanilla-phu/vanilla-phu.github.io` repository publishes from GitHub Actions. Pushes to `main` run `.github/workflows/pages.yml`; you can also run **Deploy Vanilla** manually from the Actions tab.

The workflow builds the static artifact from the lockfile; it needs no API keys. For rollback, restore the original site commit on a branch and point Pages back at that branch’s `/docs`, or revert the redesign and restore the original Pages setting.

## Personalize

- `src/data/profile.js`: identity, social links, status widgets, archive records, art, project ideas, music, café menu, and opted-in friends. Unknown personal information was intentionally left unclaimed. Set `profile.status` to update the homepage; add records to `music.tracks` with `title` and an optional playable `src` URL.
- `src/assets`: optimized WebP images. Replace asset files and update imports, descriptions, and credits together. The Vanilla portrait, dessert images, watercolor dividers, and animated Nekopara loading GIF came from the supplied references; the four sketch images were carried forward from the old site. This is an unofficial fan site. Nekopara and its characters belong to NEKO WORKs and their respective rights holders. The scrapbook and decorative lettering were inspired by the supplied xiushoppe and juminocore references.
- `src/styles`: color tokens and layout. The two CSS files separate shared framing from chapter-specific treatments. Typography uses Google Fonts with local fallbacks.
- `src/sections`: chapter layouts and interactive features. Public navigation metadata lives in `groups` in `src/data/profile.js`.
- Visitor guestbook entries and listening notes are stored only in that visitor’s browser. Café notes/orders are temporary. Nothing is shared publicly or sent to the site owner.

## Previous design backup

The redesign is based on `33378eb` (the original published layout). The local backup includes a Git bundle of the original repository and a separate tracked-file archive. Restore the bundle with `git clone /path/to/repository.bundle recovered-site`, or extract `previous-design.tar.gz` into a new empty directory to retrieve the old `docs/` site.
