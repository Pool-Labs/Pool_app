# Round 19 · 19m: his 19l ratings (28 Dec 2026)

Build on 19l in `r19/`. Version every file `?v=19m`. Switcher KEY `r19m-ratings`, handle `19m`. Keep every 19l behaviour not named here. Targeted checks while you iterate, the full suite once at the end.

## His ratings
- INVITE yes 8 ("very interactive and unique"): locked.
- JOIN yes 8: "the screen where it says 'Your first pool goes here. Start a pool or join a pool.' The page is just bland and boring. The background is weird as well. Let's make sure there's some excitement, there's some stuff going on (the pools, the water, whatever it may be) on the actual page, so it's not empty like that."
- GWALLET yes 7: Apple Wallet is the main thing; keep the Android options as they are.
- OPT yes 7: **option 3** ("cool, interactive ... gamifying the boring experience"). `ob=3` is the only default; 1 and 2 stay reachable by URL for reference.
- Keep or cut: drift, toss and wave kept; **ripple cut** (remove Jump in's press ripple and its kc-ripple).

## The empty Home (solo path, no Pools yet): two options, `&empty=1|2`, default 1
Both use the welcome's own sky and water, the exact treatment he rated WELCOME yes 8: the sky gradient, the Pool's water filling the lower part and tilting with the phone, and the same fluid. This replaces the current flat background. The tab bar stays. The water starts at about 52% of the height, so "Start a Pool" (the sun) rides the water in the thumb zone, like the welcome's Get started, with "Join a Pool" quiet under it. The heading sits on the sky. The picks line stays ("Start one for your trips, your place or nights out.").

**Option 1 · Example Pools on the water**
- Two example Pool cards ride the water, behind and around the buttons, never under them: Friday dinners in front, Cabin weekend behind and smaller. They are the welcome's cards, labelled "Example" once.
- They use the invite's physics: tilt drift by weight, drag-lift-drop with a splash and a haptic, a flick that skims back, nudges between cards.
- Every 6–9 seconds, a friend's face drops into a card's water as a drop (the R13b drop from a face), with a soft tick. It shows what a Pool feels like when people add.
- Heading on the sky: "Your first Pool goes here".

**Option 2 · Your picks, floating**
- Each pick from "What do you share money for?" (up to 3, including their Other text) floats on the water as a glossy Pool-coloured tile: an icon and the pick's name, e.g. "Trips", "Run club".
- Tapping a tile starts New Pool already named after it (a suggestion they chose, never forced), with a splash as it's picked up.
- With no picks (Skip or `ask=0`), three everyday tiles: "Dinners", "Trips", "Your place".
- Tiles bob, drift with tilt and can be tossed (the same physics).
- Heading on the sky: "Start your first Pool".

**Both:**
- Reduced motion: static.
- One sun.
- Nothing ever covers the heading, the picks line or the buttons (sample 18 frames at 844 and 664).
- Haptics through `hap()`.
- The judges' rule from R17 applies: calm, premium, nothing toy-like. Cards and tiles use the existing card and water looks, with no new ornament.

## Panel and harness
- **CHANGES:**
  - Empty Home: 19l → option 1, and 19l → option 2, each a before|after with a clip (`k-empty1`, `k-empty2`).
  - Jump in without the ripple.
- **RATE:** `EMPTY` "The empty Home: 1 example Pools or 2 your picks (say which)". RATE holds only that.
- **KEEPS:** `facedrops` (option 1's drops from faces), `tiles` (option 2's tap-a-tile-to-start).
- **Stills** (each also as s664-*):
  - `r19-home-empty1`, `r19-home-empty1-drag`;
  - `r19-home-empty2`, `r19-home-empty2-nopicks`;
  - `r19-home-empty2-tap` (New Pool opened from a tile).
- **Clips:** `k-empty1`, `k-empty2`.
- Update the checks for the ripple cut, and add checks for both options.
- Write `FIXES-19m.md` and a 19m section in `STRUCTURE.md`. Work only in r19/. Don't commit or deploy.
