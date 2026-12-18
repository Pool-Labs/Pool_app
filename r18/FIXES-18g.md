# 18g · fix pass (18h), from the three judges (verdicts/judge-*-18g.md)

Scores: MSG 7.5 / 7.5 / 7.5 · NAME 8 / 8 / 8 · OUTSIDE 7 / 7 / 6.5 · WORDS 8 / 8 / 8. All Yes. All three rank Sunlight > Sunrise > Afloat and pick Hangouts.
Build as **18h** in `r18/` (keep `r18f/` as the before). Version `?v=18h`. Everything not named stays as 18g. The three sun modes all stay (he picks); improve them.

## The Messages sun
1. **Badge 13**: Figtree 13/700, min-width 22, height 22 (iOS's badge), the 2pt ring. Remove the 11 `badge` exception from DESIGN.md (13 stays the floor). Add the badge to the size check.
2. **Two suns on Moments**: the Messages sun gets the hairline-soft shadow, not the float shadow; the tab bar's + stays the one raised sun. Reconcile DESIGN.md's tab-bar line ("the + is the one sun circle") with the Messages sun.
3. **Sunlight reads at arm's length**: a crisper highlight (about 14 × 9, white 70% → 0) that travels up to 10pt opposite the tilt, and the shadow shifts up to 2pt the other way.
4. **Zoom open**: the badge and the sun's shadow fade out as the zoom starts (80ms) and come back when it shrinks home.

## The web page (outside the app)
5. **The sun page ends sun, not cream**: #FFD83A at the top to #FFE680 (the sun's gloss) at the waterline. Never the sun tint.
6. **The button sits in the water, level**: like the composer on a Pool's water: its top edge at least 8pt under the surface, water around it. No roll at all; a vertical bob of at most 2pt with the swell. On a sun Pool's water the button stays ink.
7. **Water with a surface, never a slab**: the Pool page's water look on every colour: the lighter surface line and the visible swell (red and ink especially; check the stills). About the bottom 24% at 844 (the button in it).
8. **No dead gap**: centre the group (face, line, card, going row, plan, trust) in the space above the water, at 844 and 664.
9. **No-cover card**: hide the faces stack on the card (the going row says who's in), on every surface where the going row is also shown. If filling the water to the card's top edge (no lighter air band) still passes the contrast line (≥ 12) on every surface, do that, with the 2px white edge and the float shadow; otherwise keep 18g's deepened air.

## The link preview (og, 1200 × 630)
10. **Bigger, simpler**: drop the left text column (Messages prints "Kayla invited you to Cabin weekend" under the picture). The card about 800 wide, centred, above the water; Kayla's face 140 with a 5px white ring overlapping the card's top-left corner; the water along the bottom about 70px with its surface line; the page colour as 18g. The card's words must be at least 12pt at the bubble's width (268): check and report. Re-render all 8 and the Messages mock.

## Words
11. **"Your part" → "Add to Cabin weekend"** (the sheet's title): "part" reads like a share of a bill. The sun stays "Add $50"; the button that opens it stays "Add my $50".

## The rest
12. **Start a hangout** (renamed this round, still white with grey fields): the app's sky with white fields, as every R18 sheet. Don't change anything else on it.
13. Panel: refresh every still and clip that changed; the og stills at the new layout. DESIGN.md: the og and web page specs updated; lint 0/0. Checks: add the badge size, the button's rotation (0), the sun page's lowest colour, the og words' size at 268; run all. Stills at 844 and 664.

Report: what changed, the checks count, the og word size at 268, the contrast table's lowest rows if they moved, and any doubt.
