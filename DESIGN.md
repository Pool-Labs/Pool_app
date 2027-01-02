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
  icon-button-messages:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 44px
  count-pill:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    height: 22px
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
  fill-card-water:
    backgroundColor: "{colors.pool-sky}"
    textColor: "{colors.ink}"
    typography: "{typography.money-hero}"
    rounded: "{rounded.card}"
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
    backgroundColor: "{colors.sky-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
  card-builder:
    backgroundColor: "{colors.sky-2}"
    textColor: "{colors.ink}"
    typography: "{typography.display-pool}"
    rounded: "{rounded.sheet}"
  invite-sheet:
    backgroundColor: "{colors.sky-2}"
    textColor: "{colors.ink}"
    typography: "{typography.secondary}"
    rounded: "{rounded.sheet}"
  invite-page-sun:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    typography: "{typography.secondary}"
  og-image:
    backgroundColor: "{colors.sky-2}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    width: 1200px
    height: 630px
  segmented-control:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    typography: "{typography.secondary}"
    rounded: "{rounded.sm}"
    height: 36px
  switch:
    backgroundColor: "{colors.ink}"
    rounded: "{rounded.full}"
    width: 51px
    height: 31px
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
  grouped-list:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.card}"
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
- **Sun** (#FFD83A) is the one action colour: at most one sun button per screen. Pressed: #F2C80F. Moments' Messages sun (`icon-button-messages`, R18 18g) is an icon button in sun, not an action button, with the hairline-soft shadow; the tab bar's + stays the one raised sun (his ask: "yellow ... so it almost mimics the sun").
- **White** (#FFFFFF) is every surface on top: bubbles, cards, fields, the composer, popovers, the tab bar. **No white page or sheet backgrounds** (locked R18, his rule 17 Dec: "I don't want a white background anywhere ... always needs to be alive"): pages are the app's sky or a Pool's tint; sheets are the app's sky (`sheet`: sky 2 at the top to sky 3 by 40%, as Home's page); invite sheets are the app's sky too, whatever the Pool's colour (the contrast rule below). On the sky, quiet buttons are white with the hairline-soft shadow and hairlines are line-tint. **Soft** (#F4F6F8) is the only grey surface, used rarely (quiet buttons on white). **Line** (#E9ECF0) is every hairline on white.
- **Sky** (#86CBEB, #A9E4FF, #DDF4FF) is Pool's day palette: highlights, the sky page option, Drippy's name colour (#1F6B94).
- **Glossy red** (#D93042 → #A3101F → #730816) is the glossy card and a red Pool's water, always as a vertical deepening, never as a glow. Outside a Pool it is one thing only: **the unread count on Moments' Messages sun** (`count-pill`, the iOS badge, R18 18g).
- **Pool colours** (red, sky, ink, sun, each with a light tint) belong to one Pool and appear only inside it: its water, its hold glass, its tint.
- **A card never sits on its own colour** (R18 18g, his note: "if it's a red card with red liquid and then a red background, there's no contrast"). Every surface a card sits on is measured with CIEDE2000 at each card edge: the page just outside the top, both sides at the band's height, and the page below the bottom, each against the card just inside it (a 7 × 7 median 8pt out and 7pt in). **ΔE00 ≥ 12** (the line between 18f's red invite, 0.3, and its sky invite, 12.9). The pairing: in the app every invite sheet is the app's sky (sky 2 to sky 3, ink words); outside the app (the web page, the og image) a red, ink or sun Pool sits on the same sky and a sky Pool on sun (`invite-page-sun`: #FFD83A easing to #FFE680, the sun's gloss, at the waterline; never the sun tint; ink words). Never a red page or sheet for an invite. When a pairing fails, the card's own colours deepen, never a new colour: a sky Pool's no-cover air is its band (#5FAFD7) at the top easing lighter to the horizon (2.3 → 13.4 on the invite sheet). Covers: Home's front card, New Pool's card on its sheet, the Pool's card in a DM, the invite sheet, the web page, the og image and the Messages preview, every colour with and without a cover (r18/STRUCTURE.md, 18g).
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
- **The tab bar** (`tab-bar`, R17): a floating white pill 64 tall, frosted at white 88% with a blur (so its labels keep 4.5:1 over photos scrolling under it), labels 13 in ink 3 (`tab-bar-label`), the current tab in ink; the + is the one raised sun circle (the float shadow). Moments' Messages sun (`icon-button-messages`) sits flat beside it with the hairline-soft shadow, so the + stays the one that floats.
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
- **Discover, top to bottom** (locked R17 17h): the title and lede; "Your plans" (only while you have one); the search field; the radar; "Hangouts near you" (72 rows) with its count ("6 this week"); "Start a hangout" (R18 18g). No rank row (cut R17 17h); leaderboards need a new home (You, R20).
- **The search field** (`search-field`, new, R17 17h; Apple Maps' search): 48 tall, radius full, white with the hairline-soft shadow and the magnifier (20, ink 3); the placeholder "Find a plan" in 16 ink 3; focused, it gets the float shadow and no outline, the title folds away and Cancel appears at its right, with what you're into, popular near you and recent searches as rows under it. At rest, "For you · Sports, Food, Music" (13 ink 2) sits under it. Typing narrows the radar and the list live, with the matching letters bold; it offers to save a whole word as one of yours ("Karaoke is in For you"). No match is never a dead end: "Nothing for karaoke nearby yet" (13 ink 2) inside the radar under your face, and a quiet "Start a karaoke Pool" under it.
- **List row** (`list-row`, named R17 17h for the rows already in use): a full-width row, 52 tall with one line (64–72 with a second line or a photo), 16 ink, a second line in 14 ink 2, a 20 chevron in ink 3, hairlines between rows. "Your plans" on Discover, the list of your plans (72 rows like Discover's, "Past" collapsed at the end) and the Reminders row on a joined page are list rows, no new parts.
- **Reminders** (R17 17h): on a joined hangout, under the sun "Add to calendar" (the phone's calendar), a quiet list row: the bell, "Reminders", "Day before · 2 hours before". It opens an options sheet as Calendar's Alert picker: At the start, 1 hour before, 2 hours before, Day before (checks, several allowed) and, for a repeating Pool, "Every week" with a standard switch. The default mix is on approval, the day before and 2 hours before (the 2-hour one carries the leave-by time; three in one day is the spam line).
- **Notifications** are iOS's own banner (familiar, system, not a part): the app icon 20, "Pool", "now", the title in 14 body-strong ("You're in · Pickup basketball") and the body in 14.
- **Hangouts** (R17, under an older name; renamed R18 18g, his call between **Hangouts** and **Public Pools**, Hangouts shown, `&name=public` shows Public Pools): plans only, said once ("Plans only. Money stays in Pools."; "Hangouts are 18+. You approve everyone who asks."; "Money only moves inside Pools, never in hangouts."). **A Pool always holds money and cards; a hangout holds none.** Starting one is a page on the app's sky with white fields and chips (18h), as every R18 sheet: the white and the hairline-soft shadow on the visible pill only (no ring around it), the form fading out over the 8pt under the header. A hangout repeats (weekly, monthly) or happens once: a repeating one reads "Every Sat · 10 am" in lists, with the iOS repeat glyph (14, ink 3), and "Every Saturday · 10 am" / "Next: Sat, Dec 19 · about 2 hours" on its page; its people are "regulars"; joining one makes you one of them ("see you every Saturday", "Added every Saturday to your calendar"). Its page is its own light tint, sky or red for now (see the open questions). Joining: your face (28) lifts from the button's centre and comes up the left gutter into the gap in the going faces, with a crown in its deep colour.
- **Sheets** (`sheet`, changed R18): the R15 page sheet as is (the page behind at 0.94, ink 10% dim, 30 radius, stacked sheets for a second step), on **the app's sky** (sky 2 at the top to sky 3 by 40%), never white. Words at the top of a sheet use ink 2 at the least (ink 3 is 4.3:1 on sky 2). Fields on a sheet are the normal white `search-field` with the hairline-soft shadow; rows sit on the sky with line-tint hairlines; a sticky part (the card on New Pool) carries the sky at its own height and fades out over 8pt.
- **Where messages live** (locked R18, option 1, his yes 7; Instagram's feed with its inbox top right; 18g his "yes": "yellow instead so it almost mimics the sun"): **Moments' Messages sun** (`icon-button-messages`, a variant of `icon-button`): 44 round at the right of Moments' title row, a glossy sun (a radial highlight #FFE680 at the top left through #FFD83A to #F2C80F at the lower edge, a 1px white 30% top edge, the hairline-soft shadow (18h: the tab bar's + stays the one raised sun); a crisp gloss 14 × 9, white 70% → 0; no glow, no rays, no outline), the speech-bubble line glyph in ink (22, 2pt line). Unread is a count, never a dot: the **iOS badge** (`count-pill`: glossy red, the number in white Figtree 13 bold (13 stays the floor), 22 tall and at least 22 wide, a 2pt ring in the page's colour, at the sun's top right; the button's label says it: "Messages, 2 unread"). **How it comes alive is his pick of three** (`&sun=`): **1 Sunlight** (the gloss travels opposite the tilt, up to 10pt, and the shadow shifts up to 2pt the other way; press squishes to 0.9 with a light haptic; Messages grows out of the button, the iOS zoom, about 320ms, the badge and the sun's shadow fading as it starts (80ms), and closing shrinks it back and they return); **2 Sunrise** (still at rest; when a message arrives the sun dips 6pt and rises over about 700ms with one overshoot, then the count drops in with a tick and one tiny ring; press sinks 4pt); **3 Afloat** (it bobs ±1.5pt on a 4s rhythm and drifts up to 3pt with the tilt; press dips 4pt to 0.94 with one ring and a light haptic). Still under reduced motion; the tilt only once motion is allowed (without it, Sunlight rests and Afloat only bobs). It pushes **Messages** (‹ Moments, no tab bar): the title (34), a soft 44 New message button (pencil), the search field, Requests (a `list-row` with a soft 44 person glyph), then people only as `list-row`s (face 44, the name in 16, bold when unread, the last line in 14 ink 2 with "You: " when yours, the time at the right in 13 ink 3, the sun dot 10 under it when unread). Pool chats stay in their Pools. **Home keeps "Just now"** (cut R18: every chat on Home, and every chat behind one button on Pools). Messages may get its own tab one day; not now (his note, 17 Dec).
- **A DM** (locked R18, his yes 7; a composition of locked parts, no new part): the app's sky to sky 3 as its page; the header in the page colour blurred, the 44 round back, the name in 26 and how you know each other (13: "In 2 Pools with you", "No Pools together yet", "Regular at Pickup basketball"), never "Example" there; white bubbles with the hairline-soft shadow and no ring, yours ink, a face 28 at the foot of their run; photo moments at 240; stickers as in a Pool (long-press focus on a white plate with the pill above it, double-tap to stick). The composer floats with **+** and Drippy's button: the + opens the `drippy-popover` with Start a Pool with [name] · Photo · Make a sticker (iMessage's + is where Apple Cash lives); Drippy's own rows are Find a time · Find a spot · Plan something together. **A new DM**: the two faces (56, overlapping 12) and "You and [name]" at the top of the thread (they stay after the first message), "Say hi with a sticker" over the `sticker-popover` pill (four, no +), a quiet "Start a Pool together". **New message** (a sheet): "To: name or @username" (a `search-field`), New Pool as the first row, then In your Pools and From your plans, filtering live with the matching letters bold. **Requests** (Instagram's): someone you share no Pool with lands in Requests; their thread shows "Dani wants to message you." with sun Accept and quiet Delete where the composer goes.
- **New Pool** (`card-builder`, new, locked R18, his yes 7; Monzo's Create Pot with the card on top, Instagram's new group chat): a tall sheet over the current screen where **the card is the progress** (no dots, no bar): Home's front card at 350 × 221 (280 under 700 tall; 200 × 126 with the keyboard up) that you build as you go, then 240 × 151 (168 × 106 under 700 tall, its cover faces-first) from step 3, sticky, with its line under it once money is set (13 ink 2: "$50 each to start · then $20 every week"). Four steps, each a 26 title (under 700 tall, steps 3 and 4 move their title into the header's title slot): **1 Name** (the field, three ideas); **2 Make it yours** (Color as four 40 swatches in 44 targets, tapping one drops the locked teardrop in its colour onto the band and the colour blooms out through the water; Cover photo and Goal as rows, the goal on the locked keypad); **3 Who's in** (search, "Friends on Pool" with round checks, ticking a face flies it onto the card's faces; Invite with a link after the friends); **4 How money works** (his words: "who can spend from it ... how much the initial contribution is ... a toggle ... and a custom toggle instead of showing a million options"): Who can spend as a `segmented-control` (Everyone · Some people; Some people shows who's in as faces 44 with names in 13 and round checks, you always on) with "Everyone who can spend gets their own card. Everyone can add." (13 ink 3); **Start with** (a `list-row`: "$50 each" or "Optional", to the locked keypad, sun Set, quiet "No start amount"); **Add automatically** (a `list-row` with a standard `switch`, off): on, a `segmented-control` Weekly · Every 2 weeks · Monthly, a quiet text button **Custom** (a small sheet: "Every 3 weeks" as its title, a stepper with − and + 44 and the unit as a segmented control Days · Weeks · Months, sun Set) and "Each time · $20 each"; "Each person opts in when they join. Nobody is charged without saying yes." (13 ink 3). Step 3's sun is Next; step 4's is "Start [name]". From Home the card glides into the Wallet's front slot (the cards behind dim to 25% only where it passes over them); from a DM it shrinks into the thread as the Pool's card. **Pools have no dates or times**; Once · Weekly · Monthly stays on starting a hangout.
- **The segmented control** (`segmented-control`, new, R18; iOS's): 36 tall in a 44 target, a track at ink 8% on the sky (soft on white), a white thumb with the hairline-soft shadow that slides on `--duration`, labels 14 at 700 in ink. **The switch** (`switch`, named R18 for R17's standard switch): 51 × 31, ink 16% off, ink on, a white knob.
- **The Pool's card in a chat** (a stretch of `photo-moment`, locked R18): Home's front-card look at 240 (the cover faces-first, the band with the name, the amount, the faces and "N in"), radius 22, words left-aligned, never a holder name or a card number; captioned under it with who started it and who's in (13 ink 3: "You started Cabin weekend · Nia is in"); a tap opens the Pool. It is also the creator's first moment ("You started Cabin weekend", the card captioned "Nia, Tess and Kayla are in", then the invite row with a quiet Share).
- **The invite** (`invite-sheet`, `invite-page-sun`, `og-image`, locked R18, his yes 8; Luma's and Discord's invite sheets; his notes: "colors that grab attention, pop ... not white and bland", and in 18g "how it looks outside the app when someone doesn't have the app ... unique and not white"). With Pool, the link opens the invite sheet over Home (never over the Pool's chat), **the app's sky whatever the Pool's colour** (the contrast rule): Kayla's face 40 with a 3pt white ring and "Kayla invited you"; the card (words left-aligned, the float shadow, its faces said once by the going row under it); the going row (faces 28); the plan line "$50 each to start · then $20 every week, if you opt in" (14 ink 2); the trust line; sun **Jump in**, quiet "Not now". **Without Pool, the web page**: the page colour (the app's sky; sun for a sky Pool, #FFD83A to #FFE680 at the waterline), "Pool" in Titan One and the same group, centred in the space above the water; **the Pool's own water** in about the bottom 24% (the Pool page's engine and look in its colour: the lighter surface line, the visible swell, tilting with the phone once motion is allowed on the first tap; an ink Pool's water about 18% and never darker than ink, its top the Pool page's lighter layer); the sun **Get Pool to jump in** sits in the water as the composer sits on a Pool's water (its top edge well under the surface, water around it), level, bobbing at most 2pt with the swell (on a sun Pool's water it is the ink button). Nothing crosses words. **The link preview** (`og-image`, 1200 × 630; Messages prints "Kayla invited you to Cabin weekend" under it, so the picture carries no text column): the card, big (about 690 wide) and centred, its bottom clear of the Pool's water, its words sized for the picture (the name 60, the amount 120, "3 in" 54 in the frame: each at least 12pt when Messages shows it 268 wide); Kayla's face 140 with a 5px white ring set on the card's top edge, right of the name and inside the centre square (285–915), so a square crop keeps it; the water along the bottom (about 64, its surface line); the page colour as the web page's. A link page per Pool (Open Graph tags can't read a query). **No cover** (`fill-card-water`, a variant of `fill-card`; his note: "if there's no picture, just have it like the water"): the card reads as the Pool's water: it fills to the card's top edge with the surface line about 12% down, the slow swell, the water deepening to the bottom; only a sky card on the app's sky (where the fill would fail the contrast line) keeps an air above the surface, 25% down (its band at the top easing lighter); the name, the amount and "N in" on the water; where the going row says who's in (the invite sheet, the web page) the card shows no faces stack. **The cover prompt**: inviting with no cover first opens a small sky sheet, "Add a cover first?" (26), "Friends see it in the invite." (14 ink 2), the card as friends will see it, sun **Choose a photo** (the cover picker, then the share), quiet **Share without one**.
- **Jump in is the cannonball** (new motion, locked R18; kept 17 Dec, his call; the card fill on joining is cut): the sun squashes (0.96, 80ms, a tick); your face (56, a 3pt white ring, the float shadow growing with the lift) lifts from it while the sheet slides down and away (240ms) and the Pool page rises behind it; the face flies one gravity arc (apex about 140pt above the button, about 560ms in the air, a spin under 20°) and **cannonballs** into the Pool's water left of the composer's middle: it pierces the surface and sinks out of sight (the water clips it; nothing floats), a crown of the Pool's water rises about 30pt round the entry (a thin sheet, denser at its edges, a lit rim) and its points pinch off into 8–12 droplets that arc and fall back, each with a tiny ring where it lands; 160ms later a jet shoots up about 60pt, thins and drops back; rings run to both walls and reflect once; **the composer bobs** (down about 4pt, ζ 0.5); a heavy thump and a splash (a short band-passed noise burst over a low knock, then a few bright plinks; quiet; unlocked by the tap). The level doesn't change: a face adds no money. Reduced motion: the sheet crossfades to the Pool page.
- **The first minute** (locked R18): 500ms after the splash, the centred line with your face 28, "You jumped in", and "Say hi with a sticker" over the `sticker-popover` pill; your sticker is your first message (96, right-aligned) and the inviter answers. Under the answer, quietly: one centred line (14 ink 2, "Kayla set $50 each to start, then $20 every week") and a quiet button **Add my $[amount]** (44; R18 18g, his note: "Set up mine seems a bit confusing"; `&mine=deposit` shows "Deposit $[amount]"; never "pay my portion" or "put in"); nothing sun, no push. It opens **"Add to [Pool]"** (a sky sheet, 26; "Your part" until 18h read like a share of a bill): the amount in Titan One 34 with a quiet Change (the locked keypad), a `switch` row "Add $20 every week" (off), "You can stop any time." (13 ink 3), sun **Add $50**. Add: the sheet drops, the locked drop falls from your face into the water (0.3pt per dollar), your receipt row "+$50" (its caption "and $20 every week" when the switch is on), the balance updates.
- **Hangouts keep Once · Weekly · Monthly** (R18, a `segmented-control` under the plan; weekly as one row of seven 44 circles, S M T W T F S, as iOS Clock's repeat picker, "Every Saturday" under it); Pools have no dates.
- Cut in R18: every chat on Home and every chat behind one button on Pools (options 2 and 3) with their Pool-row group avatar; the card fill on joining (the surge, the slosh, "Your card for Cabin weekend" and Add to Apple Wallet there); the soft-fill search field on sheets (18c).
- **Withdraw with the water** (new, locked R20b, option 1, his yes 8: "very nice and interactive"): a tall sheet whose whole ground is the Pool's water. The amount (money-hero, a 20 pencil beside it) and "Up to $85, your share" sit above it; drag anywhere, up is more, whole dollars, a tick every $5, a thump at your most and at nothing. The tilt moves the surface, never the amount. "Drag the water up" becomes "Fee $3.00 · You'll receive $37.00" as soon as there is an amount, and the sun Review sits in the water. **The hint is quiet** (his note: "more lowkey and less in the face"): a grabber 36 × 5, white 85%, 12pt under the surface, and a 20 arrow in ink 2 above it only until the first move. A tap on the number opens the locked keypad (Set). A slider for VoiceOver with the same steps. Found behind Your share, never on the Pool page.
- **The Pool account** (new, locked R20b, his yes 7 and his words): money you keep when a Pool ends. The choice: sun **Keep in Pool account**, quiet **Withdraw to bank**. On Pools, one white row under the Wallet (64, radius card, a 40 disc of still water): "$85 in your Pool account", "Ready for your next plan". Its sheet: Start a Pool with it, Withdraw to bank. New Pool can use it (a `switch` row, "Use your $85"). Never called a balance (each Pool has one) and never "keep it ready".
- **No limits is the normal** (locked R20b, his yes 7): nothing about limits shows until one is set. New Pool has a quiet More options; the organizer's Pool settings one row, "Spending limits · Off", opening Each card and Where cards work as two rows. The first deposit says once "Anyone in this Pool can spend from it."
- **The private ask** (locked R20b, his yes 7): a decline's sun "Ask Kayla to raise it" is one tap; the row becomes "Asked Kayla · Only she sees it". She gets a notification and a sheet with the hold glass at 88, centred. Nothing goes in the chat.
- **Pools' page is the sky all the way down** (R20b).
- **The water says how things are** (new, locked R20c, `stillwater` keep): every water surface moves while Pool is live and rests while Pool is waiting (offline, or still loading). Resting water stops where it is and keeps a gentle curve at 40% of its swell, never a flat slab; the tilt stops too. Back online it moves again with one small slosh. It never carries the news alone: a line says it.
- **You** (locked R20c, option 1, his yes 7; Threads' and Instagram's gear): the title "You" (34) with a white 44 gear on its line, the face 56 with the name and @, then "Your Droplets" (26) and the R16 page as locked, on the app's sky. It opens at the top; a droplet that's waiting is one white row there ("New droplet", "Ready to peel"). The gear scrolls away with the title.
- **Grouped list** (`grouped-list`, new, R20c; iOS's grouped list, Cash App's settings rows): a white group on the sky, radius 22, the hairline-soft shadow, `list-row`s inside (52, or 64 with a second line), a 22 line icon in ink with no tile behind it, hairlines inset past the icon, values in ink 2. Section words above in body-strong 16.
- **Settings** (locked R20c, his yes 7): Banks and Pool account, Your cards; Your details, Notifications, Privacy and security; Message the founder, Terms; Sign out (iOS's alert); Delete account as red 2 words under it. **A page someone opens to do a job never suggests a different one** (his note: "We dont want to shove it down their throat"): the bank page holds the Pool account's amount with Withdraw, the linked banks and Link another bank, and no Start a Pool.
- **Deleting an account** (locked R20c, his yes 8): a page, "Delete your account?", with the money first (your share of all your Pools, one tap to see each; the Pool account; the fee; You'll receive and by when), then three plain lines, one ink button "Withdraw and delete my account", quiet "Keep my account", Face ID. The money leaves; everything else is deleted after 30 days unless you sign in. Never a dead end: a deposit still clearing follows by itself, a Pool you organize goes to someone you can change.
- **Notifications** (locked R20c, his yes 7): the Lock Screen stacks by Pool, the title is the Pool, the body is who did what, and a tap opens that exact place. Per Pool: Everything, Just money, Off. Card and bank alerts are always on, said in one line. Never a push to deposit or spend, never a streak warning. iOS draws the small card, so colour and water can only come on press and hold (R20d).
- **The end of Moments** (locked R20c, `feedend` keep; Instagram's "You're all caught up"): "You're all caught up" (26), one line, and the feed ends in the app's water under the tab bar, which rocks once with a tick when you reach it. No falling drop.
- **Trouble** (locked R20c, his yes): each one says what happened, that the money is safe, and one thing to do. Offline is one line under the title ("You're offline. Your card still works.", Try again) with "Updated 2 min ago" in the hint's place; a deposit offline explains itself and never starts. A bank that signed Pool out is a red 2 line on its row and one sheet. A payment not settled is a normal receipt row marked **Pending**, its amount in ink 2; when it settles the row says what came back and the total and water correct together.
- **A new person's Moments** (locked R20d for now, START 1, his yes 7; stretches Home's empty page): the sky, three photo prints floating on the water (Example photos, matched to what they said they share money for), one sun button, Choose photos, which opens the iPhone's picker. Say who's in one and it starts the first Pool with that photo as its cover. His condition: Pool is not a photo app ("I don't want it to be confused with an image app"). If people take it for one, switch to the examples feed (START 2, built in `r20d/`). The heading is his (R20e, `nextone` keep): **"Which memories would you create again?"**, then "Choose photos. Start a Pool to pay for the next."
- **Opening Pool** (locked R20d, his yes 7): the last thing you saw, with its age in the hint's place and its water resting; new numbers wake the water and what's new drops in. Slow connection is said after 3 seconds. No spinners, no grey shapes.
- **The held notification** (new, locked R20d, his yes 8): press and hold a money notification and it opens in the Pool's own water over the photo. A spend lowers the water and uncovers the photo; a deposit falls as a drop and raises it. Send a sticker, Open. The small card stays iOS's.
- **The plan tonight** (new, locked R20d, part of the same yes 8): a Live Activity as a whole card in the Pool's colour, who's in as faces, the water one step up for each, and one white button, **I'm in** (his words; never "I'm here"), then You're in. Never on for money.
- **Ideas to start on Discover** (locked R20d, `hangideas` keep): when nothing is nearby, three hangouts to start, matched to their answers. One tap opens a finished plan with Post it; Change something opens the form filled in. Pool never writes a person's messages for them (`readymsgs` cut).
- R19's onboarding and R20a's other locks (a declined card, leaving, the drained recap, a returned deposit) are in `r19/STRUCTURE.md` and `r20/STRUCTURE.md`; their specs join this file at R21. Waiting for his ratings (R20f): flying money during a long first load, and how many people then who (the idea has his yes 7; the slider and the naming are new). **Water (R20f, his note "choppy and bad"):** the surface is always a smooth curve at the phone's full sharpness, one even white edge, swells never narrower than about half the screen, see-through at the top so what floats shows under the line. Not yet designed: the whole-app pass R21, which starts from R18's list of pages and sheets that are still white (r18/STRUCTURE.md). Each round adds its parts here through the gate.

## Do's and Don'ts

**Familiar, never reinvented** (people's brains predict these; changing them feels broken): tab bar, back and swipe-back, chat bubbles and the composer at the bottom, the keyboard, sheets that slide up, long-press for a menu, pull to refresh, Face ID, standard switches, segmented controls, numeric keypad for amounts.

**Pool's own** (where uniqueness lives; never copied from another app): the water and the drop, Fill the card, the peel, the hold glass, stickers you make, Drippy, the Pool's colour, the website type.

- Do take a familiar pattern from a real shipped app (Mobbin: Messages, Cash App, Apple Wallet, Instagram, Partiful, Locket) and name the source. Don't invent a gesture where a standard one exists.
- Do keep each screen to the fewest choices that work (Hick's law); hide what most people never use.
- Do give every money moment a haptic and a sound-quality detail (cross-modal: small details read as quality); the haptic crescendo near a line.
- Do narrate waits: any wait over a second says what is happening, step by step.
- Do keep the app fresh with content (moments, looks, drops), not with redesigns of familiar parts.
- Motion: interface transitions 140–240ms, ease-out cubic-bezier(.2,.9,.25,1); physics (water, drop, sticker) uses real springs and gravity; no idle bobbing except the water's slow swell (and the Messages sun's Afloat, if he picks it); honor reduced motion.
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
- **Hangouts or Public Pools** (R18 18g): Hangouts shown; `&name=public` shows Public Pools ("Start a public Pool", "Money stays in private Pools.").
- **The Messages sun's motion** (R18 18g): Sunlight, Sunrise or Afloat (`&sun=1|2|3`); "Add my $50" or "Deposit $50" (`&mine=deposit`).
- **Pool tints as whole pages** (R17): the sky and red tints work as a full page; the sun tint reads cream (never cream) and the ink tint reads grey. Until he decides, hangouts use sky or red only. Options: keep to sky and red, a stronger tint step for sun and ink, or the tint only as a header band.
