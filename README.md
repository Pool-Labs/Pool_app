# Pool app prototypes (branch `app-prototypes`)

Static, tappable design prototypes for the Pool app, one folder per design round. No build step: serve the repo root as static files (Vercel: framework none, no build command, output = root).

```
index.html        hub listing the rounds
fonts/  img/      shared fonts and example photos (placeholders)
r6/               Round 6: Pool in six worlds (one folder per world)
r7/               Round 7: three structures on one shared kit (kit.css, kit.js)
r10/              Round 10: Home stacks (?home=1-4), the swipe that confirms (?slide=0-3), pool chat with Drippy (?chat=1-4)
r9/               Round 9: the Round 8 lock plus motion and Drippy in the feed
r8/               Round 8: one app with switchable tabs, look and landing
  STRUCTURE.md    eye path, main action and removals for every screen
  app.*           core app (p8- classes); discover.* the Discover module (dx- classes)
  sources.json    every borrowed idea, by reference id
img/r8/           Round 8 place photos (credits in CREDITS.md)
  data.js         example content (names, photos and amounts are examples)
  switcher.js     prototype chrome: switch options, show where ideas came from
  <option>/       index.html + sources.json (borrowed ideas, by reference id)
```

Round 8 reads `?tabs=a|b|c&look=1|2|3&land=1|2|3&voice=play|plain`; the handle on the right edge switches them. Every page supports `?s=<screen>` deep links and `?still=1` for stills. The real app code will live on `main`.
