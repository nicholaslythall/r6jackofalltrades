# Jack of All Trades

A React and TypeScript tracker for the Rainbow Six Siege achievement. The 20 Pathfinders count towards the main total. Striker and Sentry are optional.

[Open the live tracker](https://nicholaslythall.github.io/r6jackofalltrades/)

![Jack of All Trades tracker showing the attacker and defender checklists](assets/tracker-screenshot.jpg)

## Build and open

With Node.js 20 or newer, run these commands from the project folder.

```sh
npm ci
npm run build
```

Open `jack-of-all-trades.html` in a browser. The build embeds the operator icons from the pinned upstream npm package in the single HTML file, which you can open offline.

Win dates and progress are held in the browser's local storage. Keep the HTML at the same path and use the same browser profile to retain progress when you rebuild. Copying the HTML to another device gives you a fresh tracker there.

## Publish to GitHub Pages

Push source changes to `main` to build and deploy the tracker with GitHub Actions. The workflow runs `npm ci` and `npm run build:pages`, then publishes the generated `docs/index.html` as a Pages artifact. Run `npm run build:pages` locally to generate the same HTML for inspection. The hosted tracker loads the operator icons from the pinned r6operators release on jsDelivr and keeps its own progress in each browser profile.

## Source files

- `src/app.tsx` renders the tracker and handles checkbox changes.
- `src/roster.ts` defines the operator order and icon assignments.
- `src/wins.ts` reads, writes, and sorts recorded wins.
- `src/app.css` contains the visual styles.
- `index.html` and `scripts/build.mjs` assemble the standalone file.

Run `npm run typecheck` to check the types without rebuilding. The operator icons are from [r6operators](https://github.com/zerobertoo/r6operators) and include the original MIT licence.
