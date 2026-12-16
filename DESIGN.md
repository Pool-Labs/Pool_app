---
version: alpha
name: Pool
description: "Pool, the social layer of money. One Pool and one card for every group you're in. Light, calm, premium; the Pool's water is the signature."
colors:
  primary: "#FFD83A"
  on-primary: "#172B47"
  primary-pressed: "#F2C80F"
  ink: "#172B47"
  ink-2: "#4E5B6E"
  ink-3: "#56627A"
  bg: "#FFFFFF"
  soft: "#F4F6F8"
  line: "#E9ECF0"
  line-tint: "rgba(23, 43, 71, 0.12)"
  sky: "#86CBEB"
  sky-2: "#A9E4FF"
  sky-3: "#DDF4FF"
  sky-link: "#1F6B94"
  red: "#D93042"
  red-2: "#A3101F"
  red-3: "#730816"
  ok: "#17784A"
  on-red: "#FFFFFF"
  pool-red: "#D93042"
  pool-red-tint: "#FCE7E9"
  pool-sky: "#86CBEB"
  pool-sky-tint: "#E4F5FC"
  pool-ink: "#172B47"
  pool-ink-tint: "#E6EAF0"
  pool-sun: "#FFD83A"
  pool-sun-tint: "#FFF6CF"
typography:
  display:
    fontFamily: Fraunces
    fontSize: 34px
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: -0.02em
  display-pool:
    fontFamily: Fraunces
    fontSize: 26px
    fontWeight: 900
    lineHeight: 0.98
    letterSpacing: -0.02em
  money-hero:
    fontFamily: Titan One
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1
  money-row:
    fontFamily: Titan One
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.35
  body-strong:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.35
  secondary:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
  caption:
    fontFamily: Figtree
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.25
rounded:
  xs: 4px
  sm: 12px
  bubble: 20px
  card: 22px
  photo: 24px
  sheet: 30px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  page: 20px
  xl: 24px
  xxl: 32px
  touch: 44px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.full}"
    height: 52px
    padding: 24px
  button-primary-pressed:
    backgroundColor: "{colors.primary-pressed}"
    textColor: "{colors.on-primary}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.full}"
    height: 52px
  button-quiet:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.full}"
    height: 44px
  icon-button:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 44px
  icon-button-soft:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 44px
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.full}"
    height: 44px
  composer:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    height: 48px
  bubble:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.bubble}"
    padding: 12px
  bubble-money-mine:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
    typography: "{typography.money-hero}"
    rounded: "{rounded.bubble}"
    padding: 12px
  receipt-row:
    textColor: "{colors.ink}"
    typography: "{typography.secondary}"
    height: 56px
  money-moment:
    textColor: "{colors.ink}"
    typography: "{typography.money-hero}"
  photo-moment:
    rounded: "{rounded.photo}"
  drippy-popover:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    width: 254px
  hold-glass:
    backgroundColor: "{colors.pool-red-tint}"
    textColor: "{colors.ink}"
    size: 56px
    rounded: "{rounded.full}"
  water:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
  water-on-its-way:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
  fill-card:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
    typography: "{typography.money-hero}"
    rounded: "{rounded.card}"
  fill-card-mark:
    backgroundColor: "{colors.bg}"
    width: 14px
    height: 2px
  sticker:
    size: 56px
  path-node:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
    rounded: "{rounded.full}"
    size: 28px
  look-tile:
    rounded: "{rounded.sm}"
    width: 104px
    height: 66px
  sheet:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
  tab-bar:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    height: 64px
  tab-bar-label:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink-3}"
    typography: "{typography.caption}"
  fill-card-mini:
    backgroundColor: "{colors.red}"
    rounded: "{rounded.xs}"
    width: 24px
    height: 15px
  radar:
    backgroundColor: "{colors.sky-3}"
    textColor: "{colors.ink}"
    height: 340px
  radar-pin:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    size: 44px
  photo-tile:
    rounded: "{rounded.sm}"
  sticker-popover:
    backgroundColor: "{colors.bg}"
    rounded: "{rounded.full}"
    height: 56px
  search-field:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    height: 48px
  list-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: 52px
  text-secondary:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink-2}"
    typography: "{typography.secondary}"
  text-caption:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink-3}"
    typography: "{typography.caption}"
  text-caption-on-sky:
    backgroundColor: "{colors.sky-3}"
    textColor: "{colors.ink-3}"
    typography: "{typography.caption}"
  drippy-name:
    backgroundColor: "{colors.sky-3}"
    textColor: "{colors.sky-link}"
    typography: "{typography.caption}"
  hairline:
    backgroundColor: "{colors.line}"
    height: 1px
  hairline-on-tint:
    backgroundColor: "{colors.line-tint}"
    height: 1px
  highlight-sky:
    backgroundColor: "{colors.sky-2}"
    textColor: "{colors.ink}"
  page-sky:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
  glossy-card:
    backgroundColor: "{colors.red-2}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.card}"
  glossy-card-deep:
    backgroundColor: "{colors.red-3}"
    textColor: "{colors.on-red}"
  status-ok:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ok}"
  water-sky:
    backgroundColor: "{colors.pool-sky}"
    textColor: "{colors.ink}"
  water-sky-glass:
    backgroundColor: "{colors.pool-sky-tint}"
    textColor: "{colors.ink}"
  water-ink:
    backgroundColor: "{colors.pool-ink}"
    textColor: "{colors.bg}"
  water-ink-glass:
    backgroundColor: "{colors.pool-ink-tint}"
    textColor: "{colors.ink}"
  water-sun:
    backgroundColor: "{colors.pool-sun}"
    textColor: "{colors.ink}"
  water-sun-glass:
    backgroundColor: "{colors.pool-sun-tint}"
    textColor: "{colors.ink}"
---

# Pool design system

This file is the single source of truth for how Pool looks and moves. Every screen, prototype round and builder (person or agent) reads it first and checks its work against it. Values here win over values in any prototype's CSS. It changes only through the gate at the end, after Hussam has rated a round.

## Overview

Calm, guided, premium screens that a first-timer understands without thinking, with one or two moments of real surprise. Light and open, never dark. Real, candid photos of people. Everyday screens are quiet and familiar; the signature moments carry Pool's uniqueness: the Pool's water, the drop when a friend adds, Fill the card, the peel, holding the glass to approve, the stickers you make. Money is always instantly readable. One look across every screen.

The look comes from the website: Fraunces 900 for titles, Titan One for "Pool", money and the card, Figtree for everything else; ink, sky, sun and glossy red. Each Pool has its own colour, and that colour shows only inside its Pool, mostly as its water.

## Colors

- **Ink** (#172B47) is all primary text, ink buttons and icons. **Ink 2** (#4E5B6E) is secondary text. **Ink 3** (#56627A) is the lightest text allowed; it passes 4.5:1 on white and on sky-3. Nothing lighter carries words. On sky 2, the very top of the page sky (Home, Moments, Discover, You), ink 3 is 4.45:1: a line that can scroll through the top of the sky uses ink 2 (R17).
- **Sun** (#FFD83A) is the one action colour: at most one sun button per screen. Pressed: #F2C80F.
- **White** (#FFFFFF) is every surface: bubbles, cards, sheets, the composer. **Soft** (#F4F6F8) is the only grey surface, used rarely (quiet buttons). **Line** (#E9ECF0) is every hairline.
- **Sky** (#86CBEB, #A9E4FF, #DDF4FF) is Pool's day palette: highlights, the sky page option, Drippy's name colour (#1F6B94).
- **Glossy red** (#D93042 → #A3101F → #730816) is the glossy card and a red Pool's water, always as a vertical deepening, never as a glow.
- **Pool colours** (red, sky, ink, sun, each with a light tint) belong to one Pool and appear only inside it: its water, its hold glass, its tint.
- **Never**: dark screens, gradient washes, glows, beige or cream, neon purple, decorative colour. Red is never used for a money amount (it reads as a loss); amounts are ink.
- **The Pool page background is the Pool's own light tint** (locked 9 Dec, R13c option 2 after the system: "slightly darker colors … sharper and cleaner", yes 8). Sky and Photo-led pages were rejected. On a tinted page, hairlines use line-tint (ink at 12%) so receipt rows stay visible.

## Typography

- Three families only, all from the website: **Fraunces 900** (soft, wonky, opsz 144) for screen and Pool titles; **Titan One** for "Pool", money and the card; **Figtree** for every other word.
- Body text uses exactly three sizes: **16** (body, buttons at weight 700), **14** (secondary), **13** (caption, the minimum anywhere). Hierarchy inside body text comes from weight and colour, never from new in-between sizes.
- Display and money sizes sit outside the three: display 34, Pool title 26, money hero 34, money row 20.
- Money uses tabular figures. Minus is the true minus sign (−$86). Sentence case everywhere; no all-caps labels, no tracked-out micro text.

## Layout

- 4px grid. Steps: 4, 8, 12, 16, 20, 24, 32. Page side padding is 20 on every screen. Touch targets are at least 44×44.
- One obvious action per screen, low and in the thumb zone. Eye path designed in three steps: what do I have, what just happened, what can I do.
- Navigation (locked R8): tabs Pools · Moments · + · Discover · You. Back is top-left, always "‹ Pools" style text or a 44pt round button.
- **The tab bar** (`tab-bar`, R17): a floating white pill 64 tall, frosted at white 88% with a blur (so its labels keep 4.5:1 over photos scrolling under it), labels 13 in ink 3 (`tab-bar-label`), the current tab in ink; the + is the one sun circle.
- Group with whitespace and single hairlines, never boxes inside boxes. At most one primary button per section.

## Elevation & Depth

- Mostly flat. Bubbles and cards: a hairline-soft shadow at most (0 1px 1.5px ink at 7%).
- Floating things (composer on the water, popovers, sheets, a lifted sticker): the float shadow (0 10px 30px -12px ink at 28%).
- Headers that content scrolls under take the page's own colour, blurred (82% page colour plus blur), with a hairline once scrolled. Never a white or differently coloured band (cut 9 Dec: "the blur to match the color of the background").

## Shapes

- Radii: 4 extra small (the mini Pool card only), 12 small (popovers, chips that are controls, photo tiles), 20 bubbles, 22 cards, 24 photos, 30 sheets, full for pills, avatars and round buttons.
- Avatars are circles. Stickers are die-cut shapes with an even white edge and a soft shadow.
- No ink outlines on UI chrome (rejected R13). Outlines only where they mean something (the hold glass rim at 24% ink).

## Components

- **Primary button**: sun pill, ink text, 52 tall, one per screen. **Ink button**: for the one action on photo or coloured backgrounds. **Quiet button**: soft grey, 44 tall. **Icon button**: 44 round, white; on a white sheet it sits on soft (`icon-button-soft`), with a 13 ink 2 label under it when the icon alone isn't obvious (R15: Details, Freeze).
- **Composer** (locked R13b–c): white pill, 48 tall, floating inside the Pool's water: a bare **+** on the left (the only way to add money on the Pool page), the field, **Drippy's button** on the right. Drippy's button opens **Drippy's popover** (anchored, 254 wide, 12 radius, float shadow, no scrim, three plain rows).
- **Chat** (locked R13b–c): white bubbles with ink text, names in ink 3 above a run, Drippy's messages marked by its name (sky link) and avatar, never boxed differently. **Money moments**: receipt rows (avatar, who, what, amount in Titan One at the right, hairlines above and below); a friend's add can be a big money moment (+$40 in Titan One). **Photo moments** are the big objects: full-width photo, 24 radius, caption below.
- **The water** (locked R12, R13b): the Pool's colour at the bottom of the Pool page, 0.3pt of depth per dollar, the composer floating in it, a slow swell, tilt with the phone. A friend's add is a teardrop falling from their face (crater, crown, jet). A spend lowers it.
- **Hold to approve** (locked R13b): a 56 round glass with a little water as a hint; hold and it fills with the Pool's colour, label beside it never crossed, "You approved · 2 of 3", then the payment lands as a receipt row.
- **Stickers** (locked R13b–c): die-cut, 56; make your own from a photo (cut out on the phone); drag lifts to 1.15 with a growing shadow and slaps on; a flick throws it in an arc; outside a photo it springs back.
- **Fill the card** (locked R11–12, rebuilt and locked R14 on 10 Dec) is how you add money; the unlock is the **peel** (locked R12). The card shows the Pool's cover as a plain centred crop (any photo, faces or not). The Pool's water rests at the bottom with the amount in solid white under its surface ("+$40", money 34, with "Drag up to add" under it); no digits counting and no number filling in (cut R14). The thumb moves the water 1:1 under it (the surface mounds under the thumb and the waves run to the edges) up to two 14×2 white marks on the card's edges: at the brim, 12pt under the top, on a phone-height card, and never more than 160pt of travel (on a taller card the marks sit lower). Haptic ticks every $10, closing in to every $2 from 85%; within $4 the marks go to full white. Let go past them (or flick from past half way) and the water surges over the top and **covers the whole card** (his call: "the liquid can just cover the whole card"); the amount rides up with the surface and stops at the card's middle, so no waterline is left across the card's name or balance. Short of the marks, the water drains back and sloshes. The water tilts with the phone. One colour in the card.
- **The landing** (locked R14, option 2, yes 8): you fill the card in a **sheet** over the Pool's chat (the sheet part as is; the Pool page behind steps back to 0.94 with rounded corners and an ink 10% dim, as an iOS page sheet). Let go past the marks and the sheet drops away: your amount rises from the composer as your own message, a **money bubble** (`bubble-money-mine`: the water's red, deepening to red 2, radius 20, padding 12, the amount in Titan One 34, the caption "On its way · lands when your bank sends it" under it in 13 ink 3, outside the bubble). Your face sits at its foot, drops the locked teardrop into the water (as a friend's drop does), and fades about 600ms later (your own messages carry no face, as in Messages). The water rises 0.3pt per dollar, and your amount rides on top as a flat lighter layer (`water-on-its-way`: the Pool's colour flat, over the settled water's deepening, one soft 3pt edge, no line or glow) until the bank sends it, then merges. Nothing to tap: you are already in the Pool. The balance does not change while it is on its way.
- **Card present** (kept R14 from option 1; used in R15 as the way into the card screen): a card lifts and grows to Home's proportion, **350×221** (Home's front card, a real card's 1.586; corrected 12 Dec from "350×300", which was never Home's size), on one spring (ζ 0.8, about 95% by 240ms), like Apple Wallet presenting a card, its water lagging behind the move. **Also when you add from Home or +** (his call 12 Dec, `addlift` keep): the card presents, then slides into the Pool, where the landing's bubble and drop play (to build with those flows).
- **The card screen** (locked R15 option 1, yes 8, 12 Dec; from Apple Wallet's Apple Card screen, with Cash App's card-tab controls): the Pool page's header card button opens it as the **sheet** (as is), and the card comes in by Card present. Top: X left, "Card" centred (body-strong 16), and on the right one soft pill with two `icon-button-soft` buttons labelled in 13 ink 2 under them: **Details** and **Freeze** (Cash App puts copy and lock there). Then the card, the balance line ("$240" money-hero with "in Friday dinners", 14 ink 2), a **Who can use it** row (56, line icon, the members' faces trailing, chevron; it opens a small sheet: each person's card, "Drippy pays with a one-time card when you all approve", the tap limit), and "Your spends" as receipt rows. The one sun button, low: **Tap to pay** (his idea; locked R15b, yes 8). Frozen, it reads "Unfreeze to pay": one tap melts the ice, then pays.
- **The card face** (`fill-card`, covered state, locked R15): the whole card is the Pool's water; the Pool's name (body-strong 16) top left, "Pool" in Titan One 20 top right, the holder (14, 600) bottom left, "•• 2048" bottom right, all white ≥ 4.5:1; the cover photo shows through the water at 6% (2px blur); on the card screen it takes the float shadow and a 1px white 16% top edge. No network logo, no bank name, no chip. At rest it is still and covered. **Tilt** (locked R15b): the water sloshes away from the high side and the level drops with it, opening up to a third of the card onto the Pool's cover photo (Home's top scrim, words ≥ 4.5:1); levelling flattens the slope first (about 150ms), then the water flows back over; the surface line never sits across a word.
- **Card details** (kept R15): Face ID first (the iOS glyph resolving to a check), then the number in Titan One 20 with expiry and CVC (14) printed on the card in place of its bottom row, by a wipe, never a fade; tap the number to copy; a **toast** (ink pill, 44 tall, 16 bold white, top of the sheet, also the live region) says "Card number copied". Hidden again after 60s and when the sheet closes.
- **Freeze** (`fill-card` frozen state, locked R15b, yes 8; Revolut's frozen card done as Pool's water): only your card freezes. The water stops mid-wave; ice nucleates in the corners first, then along the edges, as seeded rounded lobes that meet unevenly (16pt feather); fine fronds (1pt stems, 0.75pt branches, at most 60pt in) grow with it at white 45%, settling to 25%, never within 12pt of a word. It ends as one even pane: the Pool's colour under white 22% and a 14% sky-3 wash, a faint grain, a 6px blur. Each word turns ink once, as a whole word, in a 120ms wipe after the ice covers it. Frozen while tilted, the surface stays slanted (it's ice); over a photo gap the veil is 10% so the photo keeps its colour. The line "Frozen. Your card won't work until you unfreeze it. Friends' cards still work." (14 ink 2). Unfreeze melts it from the middle out and the water moves again. Firm haptic as it closes, soft as it melts. Reduced motion: a 200ms cut.
- **Tap to pay** (locked R15b; Apple Pay's presentment in Apple Wallet): Card present lifts the card to the top of a plain page, then Face ID, a contactless glyph and "Hold near reader" (16 bold) with "Pay with your Pool card •• 2048" (14 ink 2) and "Example"; Done is an ink check, "Done" and the amount, and the card's water dips to show the spend for the 900ms beat; then the snap sheet (no banner: you paid from inside Pool). For real on iPhone v1, the button opens Apple Wallet with the Pool card ready (an issuer app can present its own card); a Pool-drawn presentment needs Apple's NFC & SE Platform entitlement (iOS 18.1+, US). Android: Google Wallet or Pool (HCE). Card not in Wallet yet: "Add to Apple Wallet".
- **A card tap becomes a moment** (kept R15, yes 8; he will decide after release whether users like it): after you pay, an iOS banner ("You paid $64 at Seoul Garden", "Snap the table for Friday dinners"); it opens the **sheet** with "Snap the table" (display-pool 26), a viewfinder (24 radius) and the iOS shutter (68 white disc in a 4pt white ring), or "Post without a photo". The sheet drops away and your photo moment (240 wide, 24 radius) and your `bubble-money-mine` ("−$64", caption "Seoul Garden · your card •• 2048") rise from the composer as one right-aligned group, like a sent message; the water lowers 0.3pt per dollar with one slosh; the balance updates without rolling digits.
- **Headers over chat** also fade the chat out over 8pt under their bottom edge (R15), so no text reads through the blur.
- Cut in R14: the whole-screen landing (option 3 and its 64 money size), the card opening into the screen, the number filling with the water.
- Cut in R15: everyone's cards as a stack (option 3, no 4: "doesn't make sense to see all that info"), a card screen with no main action (option 2 as a structure; its controls live on in option 1), the ••• menu, the cover at 10% under the water.
- **Rewards are Droplets** (R16, locked 12 Dec, his pick: "let's do droplets for now"): You is titled "Your Droplets"; a look to open is a "New droplet"; progress reads "4 moments to your next droplet"; the caption is always "Droplets have no cash value." No coins, points, credits or balances anywhere. Progress counts **moments you're part of** (a photo, a plan made or done, a vote, a check-in, a sticker, an add, a spend), each the same, never dollars. Unlocks are reached, never spent. **The group's rewards live in the Pool, yours on You** (R16 lock, options 1 and 3 together: "let's do both for now"), and a moment a group does together counts for everyone in it.
- **Streak mark** (new, locked R16): weeks in a row that a Pool did something together. A 16×20 drop glyph in the Pool's colour (ink outside the Pool), the number in Titan One 20 (13 on the meta line) and always its unit, "weeks" (13 ink 3): a number never stands alone. It leads the Pool page's meta line ("7 weeks · 1 moment to a new look · Example") and sits on each Pool's row on You under "A week counts when anyone in the Pool shares a moment." **Streaks are about doing things together, never money** (his rule: "too extractive ... we need the users to be trusting the app"): an add still counts, but no copy ever asks anyone to add or spend to keep, save or thaw a streak; never "add", "$" or "+" as its call to action. **The reminder**: one quiet line on the last day, in the meta line only, the unit kept: "7 weeks · ends tonight" (13 ink 2), with "a photo or a plan keeps it" only when the line still fits on one line. No push to spend.
- **The frozen streak and the iced Pool page** (new, locked R16, lock fixes 16d; his note: "exaggerate it ... the sound of ice cracking"; the judges': the ice is the card's pane, never hand-drawn, and it never touches the money): a missed week freezes the streak. On the mark, the drop glyph itself turns to ice (sky 3, a 1px white rim with a sky line outside it, a tiny frond), freezing from the bottom up; the number stays ink; no pane, no box (R16e, after an iPhone check: it must read "frozen" at arm's length in a second). **The Pool page's edges frost over** with the card's Freeze pane at frost strength (white 55% at the edge under a 25% sky-3 tint, its faint grain, a 6px blur), feathered over 40pt (light by the first bubble at 20pt), no ragged or wavy edge; in the header, its sides and a soft wash in its top corners only, over the Pool's own tint, never behind the title or the balance. Fronds: 1pt branching stems at white 70% settling to 45% (as on the card's Freeze), at most 10 per edge, mostly in the corners, never across a button, the title, the balance or a bubble. **The money is never iced**: the water keeps the Pool's saturated colour and its slow swell; a clearly visible ice skin forms on its surface (white 30%, about 10pt, a 1px white top edge, two or three fronds in it), growing in from the walls. About 1.4s (the corners first), with **ice cracking and creaking** (synthesised in Web Audio: band-passed noise snaps over a low knock, stick-slip creaks; quiet; unlocked on the first tap), a tick on every crack and a firm haptic as it closes. Frozen, a faint glint in the pane moves with the tilt. The header stays three lines (no layout shift): the meta line reads "7 weeks · frozen". The chat's frozen row says it once, trust included: "Friday dinners froze at 7 weeks. Share a moment to thaw it." and under it "Your money and cards work as normal." (13 ink 3). **Any moment from anyone thaws it**, slowly (about 2.6s): one feathered radial clearing from the middle of the page outward (the header's tint returns evenly), drips running down the frost into the water, the skin breaking with a soft crack and a small wave, ticks as it goes; this week counts (7 becomes 8) and the chat says who did it ("Friday dinners thawed · 8 weeks in a row" / "Tess's photo thawed it."). **A streak is never lost**: no melt to zero (cut R16). Every word stays ≥ 4.5:1. Reduced motion: a 200ms crossfade.
- **The path** (new, locked R16 on You; Duolingo's path, Apple Fitness's unearned outlines, Burger King's next unlock first): one vertical path of unlocks that the water (sky 2 deepening toward sky) fills from the bottom; your level is its surface, with your count ("46 moments", body-strong 16) in the gutter under it, never across a row's words. **Plain circles on one thin line** (his note: "just circles and a thin line between them, like progress ... more premier"; the R12 You): the line 2pt, ink where reached and ink 12% ahead; reached, a 28 ink circle with a white check (`path-node`); the next, a 44 ring with its progress (3pt ink on ink 12%, from the last count to its own); ahead, a quiet 28 outline (2pt ink 12%). No icons. Drippy's face only in the Full Drippy circle. A look waiting is a 44 circle: the Pool's colour as a 3pt rim, the white peel cover inside with its curl. Each row: the unlock (body-strong 16) and one line (13): "Yours", "4 moments to go" or "At 60 moments" (never a column of bare numbers). Said once, above it: "Moments with your Pools count for everyone in them." Coming back near a line, the water rises: ticks every 10%, closing in to every 3% from 75%, doubles in the last 8%; the ring fills with it and the line is crossed in one frame with a thump. When a look waits, one sun dot (10, a 1px ink 12% rim and a 2pt white ring) on the You tab.
- **The peel** gains a state, **the white peel cover** (R16): a plain white sheet 3pt inside the card, so the card's colour shows as an even rim (a sticker on a card), radius card − 3, a soft drop shadow; "A new look" (body-strong 16) and "Peel from the corner" (13 ink 3) centred. At rest its corner is turned up (about 15% of the width; half on a 44 circle), so the colour under it shows in the first second. Its back is a slightly darker white with the fold's shading only, the corner reflected across the fold, so the curl is curved. The peel keeps R12's fold line and the haptic build-up; past 42% of the diagonal it comes away with a thump, the look runs and its tile fills in the set with a tick. Then **Wear it** (sun) and **Keep it for later** (quiet) (his note: "give the users more optionality instead of forcing them").
- **Photo moment** gains a state, **the sealed look moment** (R16): the Pool's covered card under the white peel cover at the photo-moment width (240, radius 22), its corner turned up, "Friday dinners unlocked a new look" and "Anyone can open it" under it. Anyone opens it for everyone: the look goes into everyone's set ("Caustics is in everyone's set in Friday dinners"), each person wears it or not, and the moment reads "You opened it · Caustics".
- **The look set** (new, R16): looks are behaviours of the Pool's own water in its own colour, never a texture or a new colour; the Summer set (example) is six: Caustics, Fizz, Clear, Ripple, Tide, Deep. Small cards (`look-tile`, 104×66) in a 3 × 2 grid: yours live, in colour, named in 13 600 ink; unopened ones quiet outlines (1px ink 12%) with a small folded corner, named in 13 ink 3 (Apple Fitness awards). The fair line under it: "One of these three. Each is equally likely, and you never get one twice." A new look is drawn fairly from the unopened ones. **Clear** is the Pool's photo through the card's colour, sharp, at 50% (multiplied, so the words keep 4.5:1; his note: "the image of the pool, but with the color of the card ... almost like an outline"). The fair line sits right under the six. Then, set apart by a hairline and always there, never a surprise: **Your photo · always yours**, its tile a real photo through the Pool's colour (an example until you pick one), a real file input for images (the iPhone photo picker); the picture becomes the card's cover through the Pool's colour, lighter than Clear so faces read (a brighter picture under a 42% multiply). Its sheet shows your card with it and asks: **Wear it** (sun) or **Pick another** (quiet). On a card, the moving looks stay 8pt clear of every word.
- **Your looks** (on You, new, R16): the look set under the streaks: "Summer set. Tap one of yours to wear it on your Friday dinners card." One tap, a tick, and the card presents with it on (Card present, in the sheet: "On your Friday dinners card · change it any time"); the one you wear has a 2pt ink ring 2pt out and "Wearing" under its name (13 ink 3). Switch any time. Under You's collapsed title the list fades out over 8pt (the header rule), so nothing reads through its blur.
- **Haptics and the gyroscope** (his rule, R16: "let's make sure we always incorporate them"): a tick on every crack of the freeze and as the thaw goes, the peel's build-up, the rise, wearing a look and the set's reveal; a firm haptic where something closes. The water and the ice catch the tilt. On iPhone Safari 26.5 and later a page can't make haptics; the app uses real ones.
- Cut in R16: the sealed pass in the Wallet (option 2) and streaks on Home's card labels (Home stays as locked), the dollar mark toward a look, the warning "add anything to keep it", melting to zero, the path's icons (tee, ticket, app icon, drop in a square), the other names (Drip, Drops, Floaties, Waves).
- **The Moments tab** (locked R17, his yes 8): Home's page and header; the faces row (Instagram stories: 64 circles, a 2.5pt sky ring while new, a tap opens their page); one continuous feed, newest first. A photo moment is a receipt-row header (avatar 40, "Nia spent on hot pot" 16, the mini Pool card and "Friday dinners · 12 min" 13, the amount as a money row), the photo (24 radius, at most 4:5) with its stuck stickers, then the caption with the sticker button at its right; no "… stuck one on" line. Money moments are plain receipt rows with the sticker button at the far right of the second line. A friend's add arrives as a row whose slot opens from 0, and the locked drop (12pt, it lets go within 150ms) falls from that row's avatar into its mini card, whose water rises with a lighter surface line for 600ms. Double-tap a photo and your latest sticker slaps on (1.25 → 1, ζ 0.5). The sealed look moment takes the receipt-row header.
- **The mini Pool card** (`fill-card-mini`, R17; a stretch of the card face): 24 × 15, radius 4 (`rounded.xs`), the Pool's water at its level with the card face's deepening, a 1px white 16% top edge, no words. Used in receipt rows to say which Pool. Its water rises when a friend's drop lands.
- **The sticker popover** (`sticker-popover`, R17; a variant of `sticker`, replacing the inline tray on the screens R17 touched): every moment has one quiet sticker button (the sticker icon, ink 3, 44 to touch), the only way in. It, or a long-press (450ms, a tick; Messages tapback), opens the popover as iOS's context-menu focus: nothing moves, the rest dims (white 60%), the moment stays sharp on a white plate, and a white pill (radius full, the float shadow, 56 tall) floats above it (on a photo, above the button, over the photo; on a money row, above the row so the held row stays readable; under it only when there is no room) with your recent four, then "+" to make one. On a photo, tap one and it flies onto a free spot that covers no face (56), or drag it or flick it (the locked lift, slap and flick); on a row, it lands on the avatar's bottom-right as a 28 die-cut. A tap anywhere closes it. The Pool page keeps its inline tray until R21 conforms it.
- **A friend's page** (R17, his yes 8; existing parts, no new part): pushed ("‹ Moments", swipe-back, no tab bar); face 88, the name in 26, "In 2 Pools with you"; "Pools you share" as rows (64: the covered card at 44 × 28, the name, the streak mark); "Moments together" as photo tiles; one sun action, low: **"Message Nia"** (locked R17 17h), which opens "You and Nia", a Pool of two (the Pool page's header and composer, money optional; plans and money start inside it, R18). Everyone gets the same action; with no shared Pool the page shows "No Pools together yet" (14 ink 2). No money, no counts of what they added.
- **Photo tile** (`photo-tile`, R17; a variant of `photo-moment`): square, radius 12, 4pt gaps; 3 columns, or 2 when there are four or fewer; a stuck sticker shows small (24).
- **The light radar** (`radar` and `radar-pin`, new, R17, his yes 8; Pool's own: the water as a place): a field about 340 tall, full bleed, white at the centre to sky 3 at the edges, fading into the page (32 at the top, 40 at the bottom). Two rings in line-tint 1pt at 0.5 and 1 mi (1 mi = 84pt), labelled "0.5 mi" and "1 mi" (13 ink 3) at 6 o'clock, alone (24pt clear of every pin). You sit at the centre: your face 56, a 3pt white ring, the float shadow. At most five pins, the nearest (44 photo circles with a 2pt white ring and the hairline-soft shadow, the name under in 13/600 ink, one line, inside the page padding, 8pt off the rings, nothing between 5 and 7 o'clock). On arrival the locked drop falls onto your face and three ripples leave it; one more on pull to refresh; no idle loop. A ripple is a 2pt sky ring at 70% fading to 0 before the field's sides (2.4s, ease-out). A ripple passing a pin bobs it like a buoy (down about 3pt, k 190, ζ 0.5) with at most one tick per 400ms. Tilt drifts the pins up to 6pt toward the low side, each a little differently; you stay put. Reduced motion: still. A filter answers with one ripple from you: as the ring reaches each pin it bobs, then a non-match sinks 8pt, scales to 0.92 and fades (300ms, a spring), leaving a small ring at its spot, and a match rises from 8pt below, 40ms apart.
- **Discover, top to bottom** (locked R17 17h): the title and lede; "Your plans" (only while you have one); the search field; the radar; "This week near you" (72 rows) with its count; "Start an open Pool". No rank row (cut R17 17h); leaderboards need a new home (You, R20).
- **The search field** (`search-field`, new, R17 17h; Apple Maps' search): 48 tall, radius full, white with the hairline-soft shadow and the magnifier (20, ink 3); the placeholder "Find a plan" in 16 ink 3; focused, it gets the float shadow and no outline, the title folds away and Cancel appears at its right, with what you're into, popular near you and recent searches as rows under it. At rest, "For you · Sports, Food, Music" (13 ink 2) sits under it. Typing narrows the radar and the list live, with the matching letters bold; it offers to save a whole word as one of yours ("Karaoke is in For you"). No match is never a dead end: "Nothing for karaoke nearby yet" (13 ink 2) inside the radar under your face, and a quiet "Start a karaoke Pool" under it.
- **List row** (`list-row`, named R17 17h for the rows already in use): a full-width row, 52 tall with one line (64–72 with a second line or a photo), 16 ink, a second line in 14 ink 2, a 20 chevron in ink 3, hairlines between rows. "Your plans" on Discover, the list of your plans (72 rows like Discover's, "Past" collapsed at the end) and the Reminders row on a joined page are list rows, no new parts.
- **Reminders** (R17 17h): on a joined open Pool, under the sun "Add to calendar" (the phone's calendar), a quiet list row: the bell, "Reminders", "Day before · 2 hours before". It opens an options sheet as Calendar's Alert picker: At the start, 1 hour before, 2 hours before, Day before (checks, several allowed) and, for a repeating Pool, "Every week" with a standard switch. The default mix is on approval, the day before and 2 hours before (the 2-hour one carries the leave-by time; three in one day is the spam line).
- **Notifications** are iOS's own banner (familiar, system, not a part): the app icon 20, "Pool", "now", the title in 14 body-strong ("You're in · Pickup basketball") and the body in 14.
- **Open Pools** (R17): plans only, said once ("Plans only. Money stays in private Pools."). An open Pool repeats (weekly, monthly) or happens once: a repeating one reads "Every Sat · 10 am" in lists, with the iOS repeat glyph (14, ink 3), and "Every Saturday · 10 am" / "Next: Sat, Dec 19 · about 2 hours" on its page; its people are "regulars"; joining one makes you one of them ("see you every Saturday", "Added every Saturday to your calendar"). Its page is the Pool's own light tint, sky or red for now (see the open questions). Joining: your face (28) lifts from the button's centre and comes up the left gutter into the gap in the going faces, with a crown in the Pool's deep colour.
- Not yet designed: new Pool and joining (R18), onboarding (R19), the rest (R20); whole-app pass R21. Each round adds its parts here through the gate.

## Do's and Don'ts

**Familiar, never reinvented** (people's brains predict these; changing them feels broken): tab bar, back and swipe-back, chat bubbles and the composer at the bottom, the keyboard, sheets that slide up, long-press for a menu, pull to refresh, Face ID, standard switches, segmented controls, numeric keypad for amounts.

**Pool's own** (where uniqueness lives; never copied from another app): the water and the drop, Fill the card, the peel, the hold glass, stickers you make, Drippy, the Pool's colour, the website type.

- Do take a familiar pattern from a real shipped app (Mobbin: Messages, Cash App, Apple Wallet, Instagram, Partiful, Locket) and name the source. Don't invent a gesture where a standard one exists.
- Do keep each screen to the fewest choices that work (Hick's law); hide what most people never use.
- Do give every money moment a haptic and a sound-quality detail (cross-modal: small details read as quality); the haptic crescendo near a line.
- Do narrate waits: any wait over a second says what is happening, step by step.
- Do keep the app fresh with content (moments, looks, drops), not with redesigns of familiar parts.
- Motion: interface transitions 140–240ms, ease-out cubic-bezier(.2,.9,.25,1); physics (water, drop, sticker) uses real springs and gravity; no idle bobbing except the water's slow swell; honor reduced motion.
- Don't: eyebrow labels above titles, decorative chips or badges, stat strips, fake "live" dots, numbered headings, nested cards, gradient text, glows, emoji as icons, posed stock photos, filler words (seamless, elevate), em-dashes in UI copy.
- Words never used: crew, split, owes, instant(ly), fronting, chasing. Pool always has a capital P. No interest, earn, yield. Examples are labelled.

## The bar

The quality bar is a few finished screens that every new screen must sit beside without looking out of place: Home with the Wallet card and its water (R12 A), Fill the card and its landing in the Pool (R14 option 2, locked 10 Dec: `/r14/?opt=2&s=review&p=fd&amt=40`), the Pool page (R13c after the system, option 2, locked 9 Dec: `/r13c2/?opt=2`), and the card screen (R15 option 1, locked 12 Dec: `/r15/?opt=1&s=card&p=fd`). New screens borrow their colours, type and parts.

## The gate

Prototype rounds (`r##/` folders) are the playground: anything goes there. Nothing joins this file until Hussam has rated it, and then it passes three questions:
1. Can a part we already have do this job exactly as it is? Use it.
2. If not, can one stretch to cover it (a new size or state)? Add the variant to that part.
3. If neither, does it earn a place as a new part? Add it with its own spec.
After any change: `npx -y @google/design.md lint DESIGN.md`, then update `DESIGN-PLAN.md`.

Open questions (waiting for his call):
- **Pool tints as whole pages** (R17): the sky and red tints work as a full page; the sun tint reads cream (never cream) and the ink tint reads grey. Until he decides, open Pools use sky or red only. Options: keep to sky and red, a stronger tint step for sun and ink, or the tint only as a header band.
