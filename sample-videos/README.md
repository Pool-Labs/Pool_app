# Sample short-form videos (Remotion)

Five agency-style vertical sample videos (1080×1920, 30 fps, 16–26 s), built with
[Remotion](https://remotion.dev) following the
[remotion-dev/skills](https://github.com/remotion-dev/skills) best practices:
`spring()` / `interpolate()` animation (no CSS animations), `<TransitionSeries>` scene
timelines with `premountFor={fps}`, assets referenced through `staticFile()`, and type
kept inside the platform safe area. Every video carries a subtle **SAMPLE** watermark.

| # | File | Business | Concept | Length |
|---|------|----------|---------|--------|
| 1 | `out/01-avani-botox-vs-dysport.mp4` | Avani Derm Spa | "Botox vs Dysport" explainer (relaxed pacing) | 25.1 s |
| 2 | `out/02-avani-why-patients-fly-to-st-louis.mp4` | Avani Derm Spa | "Why patients fly to St. Louis" proof video (relaxed pacing) | 25.5 s |
| 3 | `out/03-gurley-no-one-will-know.mp4` | Dr. Judith Gurley | "No one will know. Everyone will notice." premium video (relaxed pacing) | 25.3 s |
| 4 | `out/04-morganco-rendering-to-kitchen.mp4` | Morganco Design Build | 3D rendering → finished kitchen with a before/after wipe slider | 19.4 s |
| 5 | `out/05-enrich-project-reveal.mp4` | Enrich Remodeling | Project reveal | 16.5 s |

## Formats used

1-second hook text, kinetic word-by-word typography, cuts every 1–2 s on the
remodeling videos (the med spa videos hold each scene ~1.5–4.5 s, longer the more copy it carries), countdown lists
(3-2-1), price-menu reveal, before/after wipe slider, review-quote cards with animated
stars, count-up stat counters, a top progress bar, and a CTA end card.

## Content sourcing

All images, copy, prices, stats and reviews come from each business's own website. The
research notes in `research/*.json` record the source URL for every fact. Nothing was
invented. Where a site doesn't publish something, the video leaves it out:

- **Avani:** prices are the per-unit prices on `/resources/pricing/` (BOTOX® Cosmetic
  $13.75/unit, Dysport® $5.50/unit). The site says "There is no universal amount" of
  units, so the video doesn't claim per-treatment totals. The review count is the
  homepage figure, "5 Stars from 625+ Reviews".
- **Dr. Gurley:** the site lists no injectable prices, so the video shows none. Individual
  testimonials carry no star ratings, so the quote card has no stars. The star row is
  tied to the site's "5.0 from 299+ Reviews" badge. "12× Top Doctor" counts the
  St. Louis Magazine Top Doctor years listed on the press page (2011–2025).
- **Morganco:** the rendering and finished photos come from the same project page
  (`/frontenacremodel`). The color change between them is the client's choice, as the
  site explains, and the video says so.
- **Enrich:** the site publishes only finished-project photos, with no before shots,
  project names, prices or logo. So this is a reveal rather than a before/after, and the
  end card uses a type wordmark.

No nude or explicit before/after imagery is used.

## Fonts

The fonts are Google Fonts. Their metadata comes from `@remotion/google-fonts`, and the
font files are self-hosted in `public/fonts/` and loaded with `@remotion/fonts` and
`staticFile()`, so renders work offline and come out the same every time. To re-fetch
them, run `npm run fonts`, which runs `scripts/fetch-google-fonts.mjs` and writes
`src/font-manifest.json`.

## Commands

```bash
npm i
npm run dev                       # Remotion Studio
npx remotion render AvaniBotoxVsDysport out/01-avani-botox-vs-dysport.mp4
npx remotion render AvaniFlyToStLouis out/02-avani-why-patients-fly-to-st-louis.mp4
npx remotion render GurleyNoOneWillKnow out/03-gurley-no-one-will-know.mp4
npx remotion render MorgancoRenderingReveal out/04-morganco-rendering-to-kitchen.mp4
npx remotion render EnrichProjectReveal out/05-enrich-project-reveal.mp4
```

The videos are silent. No music is included, to avoid licensing issues. Add a trending
sound in-app when posting.
