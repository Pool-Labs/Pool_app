# Pool app prototypes (branch `app-prototypes`)

Static, tappable design prototypes for the Pool app, one folder per design round. No build step: serve the repo root as static files (Vercel: framework none, no build command, output = root).

```
index.html        hub listing the rounds
fonts/  img/      shared fonts and example photos (placeholders)
r6/               Round 6: Pool in six worlds (one folder per world)
r7/               Round 7: three structures on one shared kit (kit.css, kit.js)
  data.js         example content (names, photos and amounts are examples)
  switcher.js     prototype chrome: switch options, show where ideas came from
  <option>/       index.html + sources.json (borrowed ideas, by reference id)
```

Every page supports `?s=<screen>` deep links and `?still=1` for stills. The real app code will live on `main`.
