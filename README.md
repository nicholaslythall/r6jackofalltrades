# Jack of All Trades

A React and TypeScript tracker for the Rainbow Six Siege achievement. The 20 Pathfinders count towards the main total. Striker and Sentry are optional.

## Build and open

With Node.js 20 or newer, run these commands from the project folder.

```sh
npm ci
npm run build
```

Open `jack-of-all-trades.html` in a browser. The build bundles the app, styles, and icons into that one file. You can run the file offline by double-clicking it.

Win dates and progress are held in the browser’s local storage. Keep the HTML at the same path and use the same browser profile to retain progress when you rebuild. Copying the HTML to another device gives you a fresh tracker there.

## Publish to GitHub Pages

Run `npm run build:pages` to generate `docs/index.html`. Commit that file with the source changes and push to `main`. GitHub Pages uses the `/docs` folder on `main` as its publishing source. The hosted tracker keeps its own progress in each browser profile.

## Source files

- `src/app.tsx` renders the tracker and handles checkbox changes.
- `src/roster.ts` defines the operator order and icon assignments.
- `src/wins.ts` reads, writes, and sorts recorded wins.
- `src/app.css` contains the visual styles.
- `index.html` and `scripts/build.mjs` assemble the standalone file.

Run `npm run typecheck` to check the types without rebuilding. The operator icons are from [r6operators](https://github.com/zerobertoo/r6operators) and include the original MIT licence.
