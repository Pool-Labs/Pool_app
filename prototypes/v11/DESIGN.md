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

The review bar has two other accents to compare, each applied the same way:
- **Lime:** field `#DDF5A6`, strong `#9BD40F`.
- **Soft rainbow:** a different light hue per field (pink, butter, mint, sky, peach), with the same ink and buttons throughout.

## Type

- **Display:** Fraunces Black with SOFT 100 and WONK 1, after the founder's "pure hot yoga" sign. It is used for every heading, the wordmark and the card art. It has no extrusion, outline or shadow, and is set at -0.02em tracking.
- **Text:** Figtree 400, 500 and 700 for body, buttons and app slices.
- **Sizes:** five on the page: display (hero and section titles), the h3 step title, lede 20px, body 17px and small 14px.

## Layout

The layout follows Klarna's rhythm: big rounded photo cards, soft colour fields and one idea per screen. Text sits left on a single 1280px grid, except the hero and the Drippy section, which are centred.

```
[nav: logo + pool | links | Join the waitlist]
[HERO pink: tunnel of hangout photos turning, "Spend it together" + join field centred]
   -> cards come forward: Apt 4B groceries, Tahoe, Nia's 21st, Sunday pickleball
[Money is social now: text | big photo]
[How a pool works: photo | text, text | photo, photo | text]
[Your crew's money app: photo stack | feature list]
[Meet Drippy, full width on pink: heading, ask chips, wide conversation with option cards you can pick, then a booking receipt and reminders]
[Pool with every crew you're in: two rails of crew cards]
[Collect droplets: one line, one card; tap or swipe through the styles]
[Built for crews, not debt: photo | facts]
[FAQ]
[Waitlist panel on pink]
[Footer: logo, links, fine print. No giant wordmark.]
```

## Principles

- **One memorable thing:** the tunnel hero. Everything after it is quiet and orderly.
- **Real friends, college-aged:** dorms, campus, sports, food and outdoor plans. Nothing staged around drinks.
- **The app shows itself in small honest slices:** chip-ins, a card, a booking, all marked as examples.
- **No 3D remodels, rendered foliage or keyed clouds** until the founder supplies source files or references.
