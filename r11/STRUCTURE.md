# Round 11: Home final and the swipe that adds money

Built on `r10/` with only two parts changed. Everything locked in Rounds 8–10 stays.
Switch on the right-edge handle or `?slide=0..2` (plus r10's `&s=<screen>&p=<pool>&amt=<n>&still=1`). Home is fixed to the Wallet. Names, photos and amounts are examples.
Files: `app.js` (r10 patched: `wallet()`, `jnRows()`, `renderReview()`, the Round 11 physics block above the slide handlers, `slideDown/Move/Up`), `r11.css` (p11- classes), `switcher.js` (swipe only, ratings `SWIPE-0..2`). Everything else is r10 unchanged.

## Home (final, no rating)
The Wallet: the tops of the other pools above the front card, fixed order, solid pool colours. Each back card's top now has two lines: name and balance, then its latest moment (face + "Kayla added $40 · 1 h"). "Just now" stays under the stack and skips any moment already on a card, so nothing repeats.

## The swipe (one board, three options; every option hints before you touch it with a hop right or up every 3.2 s)
- **0 · Swipe 1, with a nudge**: the knob is the pool's photo; it hops right with one overshoot now and then, and three slight arrows on the track glint as it does. Both stop at the first touch.
- **1 · Drop it into the pool** (Swipe 1 + 2): the knob is your $40 (a flat drop in the pool's deep tone, outlined); the pool's photo waits at the end of the track. Slide it on and let go: it sinks in, a ring spreads across the pool, four flat drops jump out and fall back under gravity, the pool bobs on a spring, then the check.
- **2 · Fill the card** (Swipe 2 + 3): the pool's card (photo, name, balance) holds its liquid. Drag up anywhere on the card to raise it, like the Control Center slider; the surface mounds as it rises. Past 85%, let go: it keeps its momentum, overshoots once, three drops jump from the surface, it sloshes and settles, then the check. Short of that, it drains back.
Physics: gravity 2600 px/s², drops point along their path and stretch with speed; springs are damped (no endless wobble). Reduced motion: no nudges, no splash, it confirms straight away. VoiceOver keeps the hidden "Add $40 to Friday dinners" button.
