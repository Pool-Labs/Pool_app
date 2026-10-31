# Pool homepage v11: design plan

The founder pinned the type (70s soft serif), the hero (the tunnel and the hangout cards that come forward), the reference brands (Klarna and Cash App) and which sections to keep. This plan fixes the rest so the whole page reads as one system.

## Colour

One ground, one ink, one accent. The page is mostly white, with one strong colour used as full fields.

| Role | Hex | Use |
|---|---|---|
| Ground | `#FFFFFF` | Most sections. |
| Step | `#F3F3F1` | Alternate sections and resting surfaces. Separates areas with tone, not lines. |
| Ink | `#172B47` | All text, buttons and icons. This is the navy of the logo's dollar signs, used in place of black. |
| Accent field | `#FFC9E3` | Whole sections in Pool pink: the hero, Drippy and the waitlist. |
| Accent strong | `#FF4FA7` | The pink of the logo's ring. Used on small things only: card art and selected states. |
| Tint text on pink | `#5A2440` | Secondary text on pink fields. |

The colour switch in the nav (prototype only) has two other accents to compare, each applied the same way:
- **Lime:** field `#DDF5A6`, strong `#9BD40F`.
- **Soft rainbow:** a different light hue per field (pink, butter, mint, sky, peach), with the same ink and buttons throughout.

## Type

- **Display:** Fraunces Black with SOFT 100 and WONK 1, after the founder's "pure hot yoga" sign. It is used for every heading, the wordmark and the card art. It has no extrusion, outline or shadow, and is set at -0.02em tracking.
- **Text:** Figtree 400, 500 and 700 for body, buttons and app slices.
- **Sizes:** five on the page: display (hero and section titles), the h3 step title, lede 20px, body 17px and small 14px.

## Layout

The layout follows Klarna's rhythm: big rounded photo cards, soft colour fields and one idea per screen. Text sits left on a single 1280px grid, except the hero and the Drippy section, which are centred.

```
[floating glass nav, 12px below the top: logo + pool | links | colour dots | Join the waitlist]
   phones: logo | Join | menu button -> glass dropdown with the links, the button and the colour switch
[HERO pink: tunnel of hangout photos turning, "Spend it together" + join field centred]
   -> cards come forward: Apt 4B groceries, Tahoe, Theo's 21st, Sunday pickleball
[Money is social now: text | the whirlpool of friends' plans, flowing into the pool]
[How a pool works: photo | text, text | photo, photo | text]   (one band with the section above)
[Your crew's money app: photo stack | feature list]
[Meet Drippy, full width on pink: heading, ask chips, wide conversation with option cards you can pick, then a booking receipt and reminders]
[Pool with every crew you're in: two rails of crew cards]
[Collect droplets: Cash App's card rack. One big rounded pink panel; nine portrait card styles
   hang from clips on wires, fanned in perspective, front card on the right; statement on the right]
[Built for crews, not debt: photo | facts]
[FAQ]
[Waitlist panel on pink]
[Footer: logo, links, fine print. No giant wordmark.]
```

## The whirlpool

"Money is social now" shows the point instead of saying it: many plans, many friends, all flowing into one pool. It also starts the liquid idea the founder wants to explore for the backgrounds.
- **Layout:** 14 rounded 4:5 photo cards on a two-turn spiral, squashed a little so it reads as a whirlpool seen from above. Photos are large at the rim and shrink toward the centre.
- **Flow:** photos drift inward while the whole swirl turns slowly. They drain into a small disc of the accent colour (the pool) and leave a ripple as each one goes. New ones grow in small at the rim.
- **Interaction:** scrolling stirs the flow and dragging spins it with momentum. Pointing at a photo (or tapping it) stops the flow and lifts it with its plan label. The line under the swirl names the featured plan.
- **Fallbacks:** the Pause button stops it. Reduced motion keeps it still and draggable. Without script, the cards sit at their resting positions, rendered at build time.
- **Shared ground:** the section shares its background with "How a pool works", with a tighter seam, so the two read as one.

## Glass

The founder asked for iOS and Instagram-style bars: detached, rounded and see-through. The nav, the desktop colour popover and the phone menu use one glass recipe: white at 72% (94% for the phone menu, so text behind it never shows), a 22px backdrop blur with saturation, a bright top edge, a faint navy outline so the bar holds its shape over white, and a soft drop shadow. A blurred strip behind the bar softens whatever scrolls under it, and the open phone menu dims and blurs the page behind it. The blur sits on a layer behind the nav, so the nav is not a backdrop root and its menu can blur the page as well. Nothing else on the page is glass.

## The card rack

- **Layout:** Cash App's spotlight, a 1400px rounded field holding the rack on the left and the statement on the right. The cards hang from hooks on a chrome rail, fanned in perspective, and shade each other. On phones the statement comes first, and the rack gets its own landscape panel below it.
- **Designs:** a few styles, shown as examples: Pool pink, lime, navy, pearl, the pool's rings, and pool water with sparkles. Some repeat along the rail, as on Cash App's.
- **No logo or wordmark** on any card. Each face is a picture of the card with its sheen, so the rack reads as real cards, as on Cash App's page.
- **Copy** promises no specific customization: droplets "can get your crew's card a new look". Styles are labelled as examples, and droplets have no cash value.
- **Motion:** the cards sway a little with scroll speed and settle; a hovered card turns toward you. Reduced motion turns both off.

## Principles

- **One memorable thing:** the tunnel hero. Everything after it is quiet and orderly; the card rack is the one other picture-led moment.
- **Real friends, college-aged:** dorms, campus, sports, food and outdoor plans. Nothing staged around drinks.
- **The app shows itself in small honest slices:** chip-ins, a card, a booking, all marked as examples.
- **No 3D remodels, rendered foliage or keyed clouds** until the founder supplies source files or references.
