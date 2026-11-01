# Pool homepage v12: design plan

v12 keeps everything the founder approved in v11: the tunnel hero, Fraunces (now for the hero headline only), the Cash App card rack, the floating glass nav, the whirlpool, and Drippy's booking step. It adds one idea from the research, Pool as the map. Every demo on the page shows who's in, what happens next, what Drippy is doing and where the money went, the way Uber's map shows where the car is.

## Colour

Pastel pink everywhere, never white (the founder's rule). Three pinks alternate as section grounds, and one navy ink carries all text.

| Role | Hex | Use |
|---|---|---|
| Pink | `#FFC9E3` | Hero, Drippy, the year recap, Build your pool. Also the accent field inside panels. |
| Blush | `#FFE4F0` | What, the fix chat, How, Groups, Why, the waitlist. |
| Rose | `#FFD3E7` | Features, the card rack, the FAQ. |
| Ink | `#172B47` | All text, buttons and icons: the navy of the logo's dollar signs. |
| Strong pink | `#FF4FA7` | The logo ring's pink, on small things only: progress, rings, card art, selected states. |
| Tint on pink | `#5A2440` | Secondary text on pink. |
| Done green | `#1E7A39` | Only for "Chipped in" and Drippy's finished steps. |

White appears only as surfaces: the chat and app panels, the form fields, the glass.

Every colour is a token, so the prototype's Colour switch can recolour the page:
- **Grounds:** `--g1`, `--g2` and `--g3` (strong, light, mid). The build tags each section with its role (`data-g`) and the role above it (`data-p`, which draws the drips).
- **Surfaces and text:** `--surface` for panels, `--ink` for text, `--on-ink` for text on ink-filled buttons, `--veil` for see-through chips, and `--field`, `--soft`, `--tint` and `--strong` for accents.
- **Energetic palettes** use the logo's own colours as grounds with the navy ink: hot pink, hot pink and navy blocks, pink and yellow blocks, and a party cycle of pink, yellow, aqua and lime (`data-c`). On these saturated grounds the pool light steps back.
- **Navy** swaps the founder's two colours: navy grounds, pastel pink type, pink buttons with navy text, and lighter navy panels.
- **Blocks** turns every other section navy, with pink type (`data-alt`). The rest go pink, and each drips into the next.
- **Fixed whatever the palette:** the story slides, the card art and the footer keep their own colours.

## Grounds

Each section's ground pours into the next as liquid. `drips.py` writes an inline SVG edge into every section at build time, seeded so each seam differs. It's filled with the colour of the section above (`fill:var(--prev)`), so every palette works. Everything moves, gently:
- **The band's edge** swells in slow, low waves (`.sw` ellipses).
- **The drips** (`.fg`) flare out of the band, narrow to a neck and end in a round bulb. Each one stretches and pulls back on its own 6 to 11 second rhythm.
- **Drops** (`.dp`) gather in the bulb of the long drips, stretch out, break off and fall, then fade.
- **A goo filter** (`#goo`: blur, then an alpha threshold) melts the band, drips and drops into one liquid. That gives the soft joins and the neck that snaps when a drop breaks off.
- **Sizing:** the SVG uses `preserveAspectRatio="xMidYMin slice"` at a fixed height (`--dh`, 104 to 150px), so drips keep their shape at any width. There are no tile seams and no gaps. Sections that drip start their content below `--dh`.
- **Background options** in the prototype menu: drips (the default), waves (the seams flow, `assets/fx/wave.svg`), ripples and plain. The pool-light layer and its caustics tile were removed: the founder didn't want them.
- **Cost:** edges animate only while on screen (`.dedge.run`), ripples are made only for visible sections, and reduced motion stops all of it.

## Type

- **Display:** Titan One for every heading, the wordmark and the card prints (the founder's pick, November 2026), at a 0.92 size factor.
- **Hero headline:** only the line people land on keeps Fraunces Black, with SOFT 100 and WONK 1 (`#hero-h` sets its own `--fd`).
- **Text:** Figtree 400 to 800.
- **Sizes:** display, h3, lede 18 to 20px, body 16 to 18px, small 14px. Numbers use tabular figures.
- **Hero headline options** (prototype menu): "Spend it together", "The social layer of money", "Your life is social. Now your money is too.", "Money, made social", "Social spending for everyone", "Do life together. Money included.", "Experience money together" and "Nobody fronts. Nobody chases.". Any option over 20 characters steps down a size, and the two-sentence one breaks between its sentences.

## The page

```
[floating glass nav: logo | links | three dots (prototype options) | Join the waitlist]
[HERO pink: the tunnel of hangouts, headline, lede, the "Friday dinners" ring chip, email field]
[What: text | the whirlpool of friends' plans]
[Fix: text + cited figure + "The usual way / With Pool" switch | the Tahoe chat, two ways]
[How: three numbered bubbles (soft-cornered cards, the middle one tinted), each a photo with an app slice and its text]
[Features: photo stack | the Klarna-style list]
[Drippy pink: mascot, then one chat window: the conversation scrolls inside it, idea bubbles and a type box sit at the bottom]
[Groups: two rails of group cards, always moving, stopping under the pointer or a finger]
[Card rack: Cash App's hanging cards | "Get your own custom Pool card"]
[Recap pink: text | the tap-through story]
[Why: photo | six facts. No comparisons with bill-splitting apps: Pool is the social layer of money]
[Build pink: heading and a tap-the-words sentence of four native pickers | a card with the pool card, one big number, one line and Save; the cited figure sits below as fine print]
[Join: the waitlist, with why-we-ask hints and the group card after joining | three photos]
[FAQ: frosted questions]
[Footer]
```

## The map motif

One visual answer, repeated: faces, a progress ring or bar, a plain-language status, then "Booked".
- **Hero chip:** "Friday dinners" goes from 3 of 6 in to 6 of 6, then "Booked" with a pink check. The host's chip-in is the head start, so the ring never starts empty.
- **The Tahoe chat, with Pool:** the meter fills, each friend's row lights up, and the status line reads "Maya said yes. Drippy books it when all 6 are in", then "One more and Drippy books it", then a navy "Booked" pill. The host's yes comes first, so the page never shows a booking nobody approved.
- **Drippy:** each step ticks over (a spinner, then a green check) before every answer and every booking: what it searched, what it kept, what it held, what it paid. Spending answers show one total and their rows on one scale.
- **Receipts:** every booking shows the card, a confirmation number and who chipped in.

Status words are "in", "not in yet" and "Booked", never "owes". Nudges are private, and nobody is named for being late.

## Glass

The nav, the desktop prototype popover and the phone menu share one glass recipe: white at 72% (94% for the phone menu), a 22px backdrop blur with saturation, a bright top edge, a faint navy outline and a soft shadow. A blurred strip behind the bar softens what scrolls under it. Nothing else is glass.

## The card rack

Cash App's spotlight: a rounded field holding a rail of hanging cards fanned in perspective, with the statement beside it. Cards are flat pictures of the card with sheen and SVG-printed details (Pool, the pool's name, the last four digits and the expiry). The copy promises no custom art: droplets buy new looks from preset styles.

## Motion

- The tunnel turns, the grounds move (see Grounds), and the whirlpool flows inward and responds to scroll and drag. The rails scroll, the card rack sways with scroll speed, and the recap story advances every 3.6 seconds while in view.
- Every moving piece stops on hover, touch or reduced motion. Reduced motion shows end states: the ring reads "Booked", each chat jumps to its end, and Drippy's steps appear already done.

## Principles

- **One memorable thing:** the tunnel hero. The rest is calm, with one interactive demo per section.
- **Show, then say:** each claim has a demo beside it, marked as an example.
- **Real friends, college-aged:** dorms, campus, sports, food and outdoor plans. No drinks, no brand logos.
- **Cited figures only:** Zelle 2026, Ally 2025 and Hall 2018, each with a source chip. Everything else is labelled as an example.
