# Pool homepage v12: design plan

v12 keeps everything the founder approved in v11: the tunnel hero, Fraunces, the Cash App card rack, the floating glass nav, the whirlpool, and Drippy's booking step. It adds one idea from the research, Pool as the map. Every demo on the page shows who's in, what happens next, what Drippy is doing and where the money went, the way Uber's map shows where the car is.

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

## Grounds

Each section's ground drips into the next. A seamless SVG drip tile (`assets/fx/drips.svg`) is drawn as a CSS mask on the top edge of every section, filled with the colour of the section above. A faint pool-floor light (`assets/fx/caustics.webp`) plays over everything in soft-light blend at 26%. Both are CSS only. The prototype menu switches between drips and light (the default), drips only, light only, and plain.

## Type

- **Display:** Fraunces Black with SOFT 100 and WONK 1, at -0.02em tracking. It is used for every heading and the wordmark. The prototype font slider swaps the display face among 12 faces; the logo keeps Fraunces.
- **Text:** Figtree 400 to 800.
- **Sizes:** display, h3, lede 18 to 20px, body 16 to 18px, small 14px. Numbers use tabular figures.
- **Hero headline options** (prototype menu): "Spend it together", "Everyone's in", "Nobody fronts. Nobody chases." and "Stop being the bank". Any option over 20 characters steps down a size, and the two-sentence one breaks between its sentences.

## The page

```
[floating glass nav: logo | links | three dots (prototype options) | Join the waitlist]
[HERO pink: the tunnel of hangouts, headline, lede, the "Friday dinners" ring chip, email field]
[What: text | the whirlpool of friends' plans]
[Fix: text + cited figure + "The usual way / With Pool" switch | the Tahoe chat, two ways]
[How: three photo rows with app slices]
[Features: photo stack | the Klarna-style list]
[Drippy pink: mascot, ask chips, the chat with steps, options, a group yes and a receipt | six jobs | the nudge picker]
[Groups: two rails of group cards]
[Card rack: Cash App's hanging cards | "Get your own custom Pool card"]
[Recap pink: text | the tap-through story]
[Why: photo | six facts, then the comparison table]
[Build pink: text + cited figure | the pool builder]
[Join: the waitlist, with why-we-ask hints and the group card after joining | three photos]
[FAQ: frosted questions]
[Footer]
```

## The map motif

One visual answer, repeated: faces, a progress ring or bar, a plain-language status, then "Booked".
- **Hero chip:** "Friday dinners" goes from 3 of 6 in to 6 of 6, then "Booked" with a pink check. The host's chip-in is the head start, so the ring never starts empty.
- **The Tahoe chat, with Pool:** the meter fills, each friend's row lights up, and the status line reads "Maya said yes. Drippy books it when all 6 are in", then "One more and Drippy books it", then a navy "Booked" pill. The host's yes comes first, so the page never shows a booking nobody approved.
- **Drippy:** each step ticks over (a spinner, then a green check) before every answer and every booking: what it searched, what it kept, what it held, what it paid.
- **Receipts:** every booking shows the card, a confirmation number and who chipped in.

Status words are "in", "not in yet" and "Booked", never "owes". Nudges are private, and nobody is named for being late.

## Glass

The nav, the desktop prototype popover and the phone menu share one glass recipe: white at 72% (94% for the phone menu), a 22px backdrop blur with saturation, a bright top edge, a faint navy outline and a soft shadow. A blurred strip behind the bar softens what scrolls under it. Nothing else is glass.

## The card rack

Cash App's spotlight: a rounded field holding a rail of hanging cards fanned in perspective, with the statement beside it. Cards are flat pictures of the card with sheen and SVG-printed details (Pool, the pool's name, the last four digits and the expiry). The copy promises no custom art: droplets buy new looks from preset styles.

## Motion

- The tunnel turns; the whirlpool flows inward and responds to scroll and drag; the rails scroll; the card rack sways with scroll speed; the recap story advances every 3.6 seconds while in view.
- Every moving piece has a pause or stops on reduced motion. Reduced motion shows end states: the ring reads "Booked", each chat jumps to its end, and Drippy's steps appear already done.

## Principles

- **One memorable thing:** the tunnel hero. The rest is calm, with one interactive demo per section.
- **Show, then say:** each claim has a demo beside it, marked as an example.
- **Real friends, college-aged:** dorms, campus, sports, food and outdoor plans. No drinks, no brand logos.
- **Cited figures only:** Zelle 2026, Ally 2025 and Hall 2018, each with a source chip. Everything else is labelled as an example.
