# 19m · what changed from his 19l ratings (28 Dec)

Brief: `BRIEF-19m.md`. Built on 19l in `r19/`. Version `?v=19m`; switcher KEY `r19m-ratings`, handle `19m`. Every 19l behaviour not named here is kept.

## His ratings
- INVITE 8 and JOIN 8: kept.
- GWALLET 7: kept as it is. He'll ask Vince about Google Wallet vs Samsung Wallet.
- OPT 7: option 3.
- Keep or cut: drift, toss and wave kept; **ripple cut**.

## The empty Home (solo, no Pools yet), two options: `&empty=1|2`, default 1
His JOIN note: "bland and boring ... the background is weird ... make sure there's some excitement ... so it's not empty like that."

**Both options**
- **Look:** the welcome's own sky and water, the treatment he rated WELCOME yes 8.
  - The sky gradient: sky 2 to sky 3 by 40%.
  - The welcome's fluid, its same values (swell, damping, tilt 0.24). It starts 52% down and tilts with the phone.
  - This replaces the old flat Home background and the sky-2 slot. The tab bar stays.
- **Layout:**
  - "Pools" and its header stay at the top. The heading and the picks line sit right under them, on the sky.
  - "Start a Pool" (the one sun) rides the water in the thumb zone: its centre is 679pt down at 844 and 508 at 664. "Join a Pool" sits quiet under it, at least 8pt above the tab bar.
- **The invite's physics:**
  - **Tilt:** each piece drifts downhill up to 10pt at its own rate by weight, with a tick at the midpoint.
  - **Drag:** a piece lifts to 1.04 with a deeper shadow and a tap, then follows your finger and leans. A lifted piece never sinks its words under the water. Let go and it drops onto the water: a splash ring, the kept splash sound played quietly, a medium haptic and a bob.
  - **Flick:** reads your finger, so a wide card still skims. It bounces off the screen's edge and comes back to its place.
  - **Nudge:** a landing piece nudges another, with a tick.
- **Stays clear:**
  - Nothing ever covers the heading, the picks line or the buttons. Pieces live between them, and a drag is clamped there with room for the lift and the lean.
  - No piece rests on another's words. A landing is judged box to box at each piece's angle: it lands on top, keeps its layer, slides to the nearest clear spot, or goes back home.
  - The pieces ride the swell together so one never bobs onto another's words: option 1's back card rides with the front one; option 2's tiles ride mostly their shared mean.
  - They all arrive at once.
- **Reduced motion:** still (no drift, bob or face drops); dragging still works, without the skim.
- **Haptics:** all through `hap()`.

**Option 1 · Example Pools on the water**
- The welcome's two cards, stacked as the welcome stacks them:
  - Friday dinners in front.
  - Cabin weekend behind, 0.86 the size, with its name and amount whole above the front card (15pt clear).
- The cards are as large as the band under the picks line allows: 300 wide at 844, about 200 at 664.
- "Example" appears once, in the header.
- Every 6–9s a friend's face (one of that Pool's people) shows on a card:
  - It's 30pt (26 on a small card) and sits inside the photo, beside the name or under it, never on it.
  - A drop forms on its rim and falls into the card's own water (R13b's drop from a face), with a crown, a ring and a soft tick.
  - Then the face fades.
  - A card without room for the face is skipped that time.

**Option 2 · Your picks, floating**
- Up to three picks from "What do you share money for?", including Other's own words, float as small Pool cards in the Pool's colours (red, sun, ink).
  - They use the existing card and water look, with no photo: an icon and the pick's name.
  - Their names are Trips, Your place, Dinners, Your team, Family, or what you typed.
  - With three, two sit in front side by side, 164 wide. The middle one sits behind them, further back on the water (higher, 0.92 the size), its name 26pt clear above them. The front two lean so their inner corners dip, away from its name.
- **Tap a tile:** it's picked up with a splash, and New Pool opens already named after it, in its colour. The name is selected, so typing replaces it (a suggestion, never forced).
- **No picks** (Skip or `ask=0`): Dinners, Trips, Your place.
- The heading is "Start your first Pool".
- There's no "Example": these are your picks, not example data.

**Unchanged:** the invited path's empty Home ("Kayla's Pool shows up here") keeps its slot, since it lasts a moment before her Pool lands.

## OPT: option 3 is the only default
`OB` defaults to 3. Links with `&ob=1` or `&ob=2` still open those options, for reference. The panel no longer shows the trust options.

## The ripple: cut
- Jump in's press-down ripple (R17's ring and the push across the water) is removed. The cannonball stays.
- The kc-ripple keep item is gone.
- The panel shows 19l's ring beside the press now.

## Panel
- **The two empty Home options** as phone previews: tap one to open it with two picks.
- **CHANGES:**
  - Option 1 and option 2, each a before (19l's Home, same picks) and after, with its clip (`k-empty1`, `k-empty2`).
  - Jump in without the ripple (19l's clip beside the new one).
- **RATE:** `EMPTY` only.
- **KEEPS:** `facedrops` and `tiles`.

## Harness
- A new quick kind, `m19`, runs the 19m checks:
  - geometry at 844 and 664;
  - 18 frames clear of the words and buttons, with a tilt each way, plus a pull up past the words and down onto the buttons;
  - drift by weight, lift, drop, flick;
  - words never covered, measured every frame;
  - face drops every 6–9s, clear of the names;
  - tiles from picks and from no picks, and a tap that opens New Pool named;
  - reduced motion.
- 19l's ripple check is now a ripple-cut check.
- The old slot checks now read the stage (`.r19-empty`). The 19c slot check is replaced by the 19m geometry check (`EHGEO`).
- Before stills now come from 19l (3d4332e, `/tmp/r19l-wt`).

## Judge pass 7 (blind judges on 19m: option 1 8 / 7.5 / 7.5, all Yes; option 2 6.5 No / 6 No / 6.5 Yes; `verdicts/judge-*-7.md`)
Folded into 19m (still `?v=19m`, KEY `r19m-ratings`). Option 1 is the pick now; option 2 stays on the board to compare.

**Option 1**
1. **No dead water.**
   - The water starts 64% down (was 52%) and the stack rides it down.
   - The front card's foot sits 108pt above "Start a Pool" at 844 (was about 200), and 51pt at 664. The sun stays in the thumb zone and isn't crowded.
   - The front card's foot sinks only as far as keeps its lowest word ("3 in") 12pt above the surface at rest.
   - The slosh on a tilt is gentler (0.08, as on the invite's pile), so over 18 frames with a tilt each way every word stays at least 6pt above the water (closest 7.8pt at 844, 9.7 at 664).
   - The cards are as large as the space allows: 316 wide at 844, 255 at 664.
2. **"Example" left the header.**
   - One line sits under the stack, on the water: "Example Pools · yours will look like this", 13. It rides with the dock and stays under the surface on a tilt.
   - **Not as briefed:** it's in ink, not ink 2. Ink 2 measures 3.9:1 on the water (under 4.5); ink measures 7.7–7.8:1 against the water pixel under it.
3. **The title** is "Start your first Pool" on both options. The heading sits 24pt under "Pools" (was 8), and 16 at 664 (was 2).
4. **The face drops read at arm's length.**
   - A friend's face shows at 38pt (36 on a smaller card) with a 3pt white ring, inside the card's photo, never on its name.
   - The drop is 12pt wide (was 9), with a larger crown and ring, and falls into the card's band.
   - The band rises 3pt under a lighter surface line (600ms), and the amount counts up $20 ($95 → $115, $340 → $360).
   - After a card's second add, it resets quietly 4.5s later: the band settles back and the amount fades to its own. The number never runs away.
5. **No overlap (B's frame 4).**
   - The back card stays under the front one in every frame. It no longer jumps to the top when lifted, flicked or landed.
   - Each frame, a moving card is checked against the other as drawn, box to box at their angles, with 14pt of margin. The other card is nudged away first (the back card up, the front card down, with a tick). Then the moving one goes only as far as stays clear, sliding along the edge.
   - The harness checks every frame of k-empty1's play and of hard pulls each way at 844 and 664: at least 8pt from either card's words, and the order never changes.
   - **Also fixed:** a resting card's clamp no longer reserves room for a lean. That reserve had pushed the front card up into the back card when it was nudged.
6. **Tap to start.**
   - Tapping a card (not a drag) splashes and opens New Pool named after it, in its colour, with the name selected and the ideas row following it.
   - The example cards are chosen from his picks where one matches: Trips → Cabin weekend; Dinners and nights out → Friday dinners. The rest are defaults, and there are always two.
   - **Not offered:** Roommates → Apartment 4B. The card exists in the data, but the repo has no photo for it.

**Option 2**
7. **Tile colours:** sky, red and ink, never sun.
8. **Each tile reads as a Pool:**
   - the Pool's colour above;
   - its own water band across the bottom: 44% of its height, in the band colour, with the lighter surface line, as on the small Pool card.
9. **New Pool's ideas follow the pick**, for tiles and for option 1's cards:
   - Trips: Spring trip, Beach house, Lake days.
   - Dinners: Taco Tuesday, Sunday brunch, Birthday dinner.
   - Your place: Groceries, House stuff, Movie nights.
   - Your team: Team trip, Season kit, Away games.
   - Family: Mom's birthday, Family trip, Holiday dinner.
   - Other: Weekend plans, Birthday, Road trip.

10. **The same waterline as option 1** (so he compares like with like): the water 64% down, the tiles riding it, so the tiles' foot sits 100pt above "Start a Pool" at 844 (was about 210) and 44pt at 664. Every word stays at least 6pt above the surface through the 18 tilt frames at 844 and 664 (closest 36.8pt, "Your place"). Checked with `m19` only; the geometry check (in the full suite) now expects 120pt or less at 844 for both options, and I measured it directly.

**Panel**
- The pick line: the three judges and I pick 1, now with tap-to-start; 2 is there to compare.
- The before and after marks and captions are redone on the new build.
- The `k-empty1` clip ends with a tap that opens New Pool, and `kc-facedrops` shows the amount stepping up.

**Harness**
- `m19` adds checks for:
  - the water line, the gap above the sun, the header gap, the line under the stack (text, 13, contrast against the water pixel under it), and no "Example" in the header;
  - words above the water;
  - the layer order and the 8pt clearance in every frame, moving or not;
  - nudge-then-hold on hard pulls;
  - tap-to-start on both cards, with their ideas;
  - picks that match no example;
  - the face size and ring, the drop size, the band rise and lighter line, the $20 steps and the quiet reset;
  - option 2's tile colours and bands, and the ideas following Trips.
