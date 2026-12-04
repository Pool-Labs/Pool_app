# Round 8 structure: one app, three axes

One app on the Stack base, built on the Round 7 kit. Three switchable axes so Hussam can mix:
`?tabs=a|b|c&look=1|2|3&land=1|2|3&voice=play|plain&s=<screen>`. Every screen is reachable by `?s=`.
Names, photos and amounts are examples. The rubric is the `pool-taste` skill.

## Files
```
r8/index.html     the app shell: loads everything, one .k-app
r8/kit.css kit.js copied from r7, extended (k- prefix)
r8/data.js        r7 data + r8 additions (core owns this file)
r8/app.css app.js core app (p8- prefix): tabs, looks, landings, add flow, Home, pool page, Moments, You, Drippy
r8/discover.css discover.js   Discover module (dx- prefix), mounted by window.R8Discover.mount(el, opts)
r8/switcher.js    prototype chrome: right-edge handle, rows Tabs / Look / Landing / Voice, "Where it's from"
r8/sources.json   every borrowed idea, keyed by data-from id
```

## Global rules
- **The + is the one thing that stands out.** On every tab-root screen the only sun-yellow (#FFD83A) element is the centre + in the tab bar: larger (60px disc, ink + icon), raised slightly above the bar. Main actions on tab roots are ink pills or ink outline.
- **Pushed screens hide the tab bar** (pool page, add flow, open pool page, start an open pool, Drippy chat). Their main action sits low in the thumb zone; it is sun-yellow on light backgrounds, ink or white on coloured backgrounds (contrast at least 4.5:1 for text).
- **Back is always visible** on pushed screens, top left, labelled ("Back" or the previous screen's name).
- Tab bar: frosted (`-webkit-backdrop-filter: blur(20px) saturate(1.6)` plus a solid-enough fallback), icon + label, 5 slots with the + in the middle.
- Fonts: Fraunces 900 display (SOFT 100, WONK 1, opsz 144, -.02em, line-height .95), Titan One for money and "Pool", Figtree text. Same as Round 7.
- WebKit-safe: animate only transform and opacity; no `@property`; no `url()` in inline style; storage in try/catch; `-webkit-backdrop-filter` beside `backdrop-filter`. Respect `prefers-reduced-motion`. `?still=1` renders end states with no motion and no switcher.

## Look tokens (both builders use only these for colour, so every look works everywhere)
Set on `<html data-look="1|2|3" data-tabs="a|b|c">`. Core defines the values in app.css.

| token | meaning | look 1 Pool colour | look 2 Sky day | look 3 Night |
|---|---|---|---|---|
| `--t-bg` | page background | flat tint per tab (below) | sky gradient (below) | #0F1D31 |
| `--t-surface` | rows, cards, sheets | #FFFFFF | #FFFFFF | #182B45 |
| `--t-fill` | chips, quiet fills | rgba(23,43,71,.06) | rgba(23,43,71,.06) | rgba(255,255,255,.08) |
| `--t-ink` / `--t-ink-2` / `--t-ink-3` | text | #172B47 / #4E5B6E / #6B7686 | same | #F4F7FB / #B4C0D0 / #8B98AB |
| `--t-line` | hairlines | #E9ECF0 | rgba(23,43,71,.08) | rgba(255,255,255,.09) |
| `--t-bar` | frosted tab bar | rgba(255,255,255,.78) | rgba(255,255,255,.72) | rgba(15,29,49,.78) |
| `--t-pool` / `--t-pool-ink` / `--t-pool-tint` | current pool colour, text on it, its light tint | set by JS from the pool in view | same | same |

Pool colours (from `D.cards`): Friday dinners red #D93042 (ink on it: #fff, tint #FCE7E9), Spring trip sky #86CBEB (ink #172B47, tint #E4F5FC), Apartment 4B navy #172B47 (ink #fff, tint #E6EAF0; in Night use #2A4A78 so it shows), Nia's birthday sun #FFD83A (ink #172B47, tint #FFF6CF).

- **Look 1 Pool colour (my pick):** every pool owns its colour. Home background is a **flat** tint of the front card's colour that cross-fades (opacity) as you swipe the stack; the pool page header and the whole add flow take the full colour. Other tab roots: Moments white (photos bring the colour), Discover sky tint, You sun tint. It doubles as wrong-pool protection: the wrong pool looks wrong. Borrowed from Spotify / Apple Music tinting the screen from the artwork.
- **Look 2 Sky day:** one look everywhere: a calm vertical sky (#A9E4FF at the top, #DDF4FF by 30%, white by 62%), fixed behind content. A faint warm sun at the top right (sun at about 14% opacity, very large radius, no visible edge). Must read as daylight, not a gradient wash: if it looks like an AI wash, cut the sun first.
- **Look 3 Night:** deep navy, open spacing, glossy colour cards that pop (flat colour plus one soft top highlight, no fake 3D). Must not feel claustrophobic: generous space, light text, no stacked dark boxes.
- The add flow uses the pool colour in **every** look (that's the safety feature); looks only change everything around it.

## Tabs
- **A, four jobs (my pick):** Pools · Moments · **+** · Discover · You. Moments stays friends-only; Discover holds strangers, ranks and the map. Drippy lives in each pool and at the top of You.
- **B, one social tab:** Pools · Social · **+** · Drippy · You. Social has three top tabs: Friends (the Moments feed) · Near you (map and open pools) · Ranks (leaderboard).
- **C, Discover first:** Pools · Discover · **+** · Moments · Drippy. You is an avatar at the top left of Pools (Cash App pattern).

## Screens (eye path 1, 2, 3 · the one main action · what was removed)

### Home stack `s=home`
1. Front pool card (cover photo, name, balance in Titan One, faces "6 of 6 in"). 2. Under it, one ink pill "Add to Friday dinners" (names the pool, so preselected is safe). 3. "Just now": the two newest friend moments as one short block ending in See all.
Main action: the centre + (sun). The card button is secondary (ink).
Swipe up/down or tap a card strip to bring a pool front; look 1 re-tints the page. Header: "Pools" (Fraunces) and "New pool" as a quiet icon button; tabs C adds your avatar at the left.
Removed: total across pools, bell, search, promo banners.

### Pool page `s=pool` (pushed, tab bar hidden)
1. Pool header in the pool colour: name, balance, faces, plan line ("Friday 8 pm · Booked"). 2. **Add money** (sun, low, full width; this pool preselected). 3. Drippy line inside the pool ("Friday dinners has $240 and all 6 are in. Want me to find a table for Friday at 8?" with Ask Drippy), then the pool's moments.
Secondary: Card (the pool's virtual card, last 4), Members.
Removed: settings, stats, member amounts.

### + pool picker `s=pick` (full-screen sheet over everything)
1. Title "Add to which pool?" 2. Every pool as a big row (80px+): a colour block in the pool colour, cover photo, name, faces, balance small. 3. Tap a row.
**Nothing is preselected, ever.** Rows stay in the same order as Home (never "recent first": a moving order is how wrong taps happen). No continue button: the tap is the choice, the review is the check. Close (X) top left.
Removed: search, "New pool", recents.

### Amount `s=amount`
The whole screen takes the pool's colour. 1. Pinned chip at the top: "To Friday dinners" with the cover photo and faces and a "Change" affordance (tap: back to the picker, nothing preselected). 2. The amount, huge, Titan One, starting at $0. 3. Quick amounts $20 · $40 · $60 · $100, the keypad, then **Review** (ink on light pool colours, white on red and navy).
Removed: notes, request, "from" picker (it's on review).

### Review `s=review` (its own screen)
1. "Add $40 to **Friday dinners**" (Fraunces) with the pool photo and faces. 2. Facts, one per line: "6 members will see it" · "From your bank •• 4321" · "Arrives when your bank sends it". 3. "Double-check the pool before you slide", then **Slide to add** (a track with a knob; release past 85% to confirm, otherwise it springs back; a visually hidden button for screen readers).
Back always visible ("Back"). Never name a bank; never promise timing.
Removed: fees line (none), edit-amount inline (Back does it).

### Duplicate guard `s=dupe`
Shown when tapping Review with the same amount to the same pool within 5 minutes of the last add (sessionStorage). A sheet: "You just added $40 to Friday dinners. Add another $40?" Primary "Add another $40", secondary "Go back". In the prototype, the second identical add in a session triggers it.

### Landing `s=landed` (axis `land`)
- **1 The card fills (Stack):** the pool card in its colour; the balance steps $240 → $280; a flat fill rises inside the card; faces pop in one by one ("Kayla, Nia and 4 others can see it").
- **2 One full-colour moment (Action):** the whole screen in the pool colour, one moment: your face, "You added $40", the pool name, and "Say something" for an optional note.
- **3 Your money drops in as a photo moment (Threads):** the pool's moment feed with your new moment dropping in at the top (transform only, real physics: falls, settles, no bounce through anything). The photo slot shows "Add a photo"; without a photo it is a colour tile with the amount.
All three end with "Add a photo" (optional, quiet) and **Done** (back to the pool page, the new moment on top).

### Moments `s=moments` (tabs A and C; tabs B: Social › Friends)
Friends only: moments from pools you're in. 1. Row of friends with new moments. 2. Newest moment: photo, who, what, which pool (pool-colour tag). 3. React.
Removed: anything from strangers, amounts on other people's adds are shown only inside pools you're in (they are).

### Discover `s=discover` (module, see the Discover section)
1. Your rank: "Friday dinners is #3 among your friends' pools this month" with the metric ("4 plans done"). 2. Leaderboard (metric chips, scope Friends · Near you). 3. Near you: the map, then open pools. Main action: "Start an open pool" (ink pill; the + stays the sun thing). Sub-screens: `s=dx-ranks`, `s=dx-map`, `s=dx-open` (open pool page), `s=dx-start` (start an open pool).

### You `s=you`
1. You (face, name, Founding badge) and your Drip. 2. Drippy at the top as your assistant (tabs A: a card with Drippy's line and two asks). 3. The rewards path (Founding badge, card looks, Drippy, members-only events, Pool Club tee, a say in what's next) with the next unlock highlighted and its progress. Then quiet rows: Linked bank •• 4321, Cards, Privacy, Help.

### Drippy `s=drippy` (tabs B and C tab; tabs A: from You or a pool)
Drippy as your assistant: Drippy (the existing image, never redrawn), its line, suggested asks as tappable rows, a composer. Never "AI agent".

### Drippy inside a pool `s=pool-drippy`
A sheet from the pool page: the pool's context ("$240, all 6 in, Friday 8 pm"), asks for this pool, composer.

## Discover module contract (dx- prefix, own files)
`window.R8Discover.mount(el, opts)` renders into `el`. `opts`:
`{ tabs: 'a'|'b'|'c', look: '1'|'2'|'3', view: 'all'|'near'|'ranks', deep: '<s param or ''>', app: <the .k-app element>, at: function(screen), tabbar: function(show) }`.
- `view` 'all' (tabs A, C): one scroll: rank, leaderboard top 5, Near you map, open pools. `near` and `ranks` are the Social sub-tabs in tabs B.
- Pushed sub-views (open pool page, start an open pool) render as a `.dx-layer` inside `opts.app`, call `opts.tabbar(false)` and `opts.at('dx-open')`; Back removes the layer and calls `opts.tabbar(true)`.
- Colours only from the `--t-*` tokens, sun only for the pushed screens' main action (Ask to join, Post open pool). `R8Discover.unmount()` cleans up.
- Its data lives in discover.js as `POOL_DATA.dx` (examples), never in data.js.

### Discover content rules
- **Leaderboard metrics:** Plans done (default) · Moments · Drip · Longest going. **Never money.** "Longest going" is the pool's age ("Going since Aug 2025"), never a streak you can lose. Default Plans done: a plan counts when the pool card is used for an outing and someone posts a moment, so it rewards going out together without showing amounts.
- Scopes Friends · Near you. Near you lists only pools that chose to be listed, shown by name and cover with a member count, never faces or names of strangers.
- **Map "Near you":** pins are places with open plans (a court, a trail, an open mic, a study room), never people or live location; neighbourhood level only. Interest chips: Food, Music, Sports, Outdoors, Games, Study. Tap a pin: a small card with the plan and "See plan".
- **Open pools:** plans and chat only. Line on every open pool: "Open pools are for plans. Money stays in private pools." Strangers tap **Ask to join**; the host approves. 18+ tag, Report and Block on every open pool. When a group clicks, the host can "Start a private pool with them".
- **Start an open pool:** interest, plan, place, time, how many people, then Post.

## Pushback built in (say these to him)
1. The + never skips the pool pick, even though a default would be one tap faster.
2. Leaderboard default = Plans done.
3. The map shows places, never people.
4. Look 1 is my pick because it is also a safety feature.
5. Tabs A is my pick: friends and strangers stay apart.
6. Near you ranks only pools that opted in, without strangers' faces.
