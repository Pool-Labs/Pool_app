# Round 17 · Moments and Discover, a light review

## 17h · final (`FINAL.md`, his board of 16 Dec: MOM yes 8 · FRIEND yes 7 · DX yes 7 · JOIN yes; rankrow=cut; this section wins over everything below)
17g is pinned in `/r17g/` as the Before. Four changes, nothing else:
1. **A friend's page: the sun is "Message Nia".** It opens "You and Nia", the Pool of two (money optional), as before. "Make a plan", its sheet, the round Message button and `&act=` are gone. Imani gets "Message Imani". Plans and money start inside that chat in R18.
2. **The filter is one search, locked.** Options 1 and 3 and `&flt=` are removed with their code and CSS; 17g's fixes stay.
3. **The rank row is cut from Discover.** The ranks screen stays in the code, reachable only by the `s=dx-ranks` deep link. **Leaderboards need a new home (You, R20).**
4. **Plans you join live in the app and on the phone's calendar, with reminders.**
   - **"Your plans":** a list row at the top of Discover, above the search, only while you have a plan. It pushes the list of your upcoming plans in date order (72 rows like Discover's), with "Past" collapsed at the end (example: Hot pot night, Wed, Dec 9). A plan opens its open Pool page, and that page's back returns to the list.
   - **The joined page:** the sun "Add to calendar", then a quiet Reminders row ("Day before · 2 hours before"). The row opens an options sheet like Calendar's Alert picker: At the start, 1 hour before, 2 hours before, Day before, and "Every week" for repeating plans. The default mix is on approval + day before + 2 hours before; the reason is in the code.
   - **Notifications** are iOS banners (icon 20, "Pool", "now", title, body). `&r17=notify` plays the four in order, with the caption "Example · how reminders arrive". The icon is the favicon as a PNG (`r17/img/app-icon.png`).
- **DESIGN.md through the gate (lint 0/0):**
  - New `search-field` part.
  - `list-row` added to the components: FINAL.md says to reuse it, but it was not in DESIGN.md, so I named the rows already in use rather than make a new part.
  - Discover listed top to bottom without the rank row; the notification banner as a system pattern; the reminders.
  - The friend's page says Message; the friend's-action open question is closed.
- **Example data:** the one-time open Pools now fall in the coming week (today is Wed, Dec 16 in the example), so Your plans reads in date order. Deep link `&in=court,mic` starts with you already in.
- **Fixed on the way:** after joining a weekly Pool, Discover's row said "8 going"; it now says "8 regulars".
- **The panel** (`?v=17h`, `r17h-ratings`) shows only the four changes as 17g | 17h of the same state, plus the notifications clip. It rates FRIEND-MSG, SEARCH, PLANS and REMINDERS. Nothing he has already rated, no Keep/Cut, no Feel it.
- **The harness:** new stills (Your plans row, list and Past; the joined page; the reminders sheet; the four notifications; 390×664 of the joined page and Your plans) and clips `notify` and `plans`. Checks: 338 of 338 pass.
- **Doubts:**
  - Plans you host (Finals study session) are not in Your plans yet; that belongs with new Pools (R18).
  - The 1-hour and at-the-start reminders are options only; nothing plays them.
  - Not checked on a real iPhone.

## 17g · the filter, one fix loop (`FIXES-FILTER.md`; blind judges: F1 6.5/6.5/6.5, F2 6/7/6, F3 5.5/5.5/5; all three fixed, he decides; this section wins over everything below)
- **All three:**
  - **The answer is timed to the ripple.** The ring carries it: as it reaches each pin, the pin bobs 3pt. A non-match then sinks 8pt, scales to 0.92 and fades (300ms, spring easing), leaving a small ring at its spot. Matches rise from 8pt below, at least 40ms apart. Any pin the ring never reaches changes when the ring ends. The list still changes at once.
  - **No match:** "Nothing for karaoke nearby yet" (13, ink 2) sits inside the radar under your face, and the ring labels step aside. The quiet "Start a karaoke Pool" stays under the radar. There is no count and no "None yet".
  - **Distinct photos:** eight open Pools, no two on the same photo. Run club and Noodle night are cut. Pickleball and Acoustic jam have new photos from Unsplash, like the others (`img/r8/pickleball.webp`, `jam.webp`, credited in `img/r8/CREDITS.md`).
- **F1 (the row):**
  - The row is For you, a 44 round "+", yours (your own first, then Sports, Food, Music), then More.
  - "+" and More open the same medium sheet, "Show plans for": every category, then "Add your own" with its label above the field, three ideas and Done. "+" puts the cursor in the field.
  - A category chosen in the sheet joins the row while it is chosen. The chosen pill stays in view, and the right-edge fade is 24pt.
  - The radar field is 300. Its places are unchanged: a uniform scale put names on the rings, so instead the ripple grows as if the field were 340 and still reaches every pin. The list now starts above the fold at 390×664.
- **F2 (one search):**
  - The focused field is white with the float shadow and no ink outline. The search panel continues the page's own gradient, so there is no band edge.
  - At rest, "For you · Sports, Food, Music" sits under the field. FIXES asks for ink 3, but on the sky ink 3 falls under 4.5:1, so it is ink 2, per the DESIGN.md note.
  - The placeholder is "Find a plan".
  - "Save “…” as one of yours" offers whole words only: the known word you are typing ("pick" offers "pickleball"), or what you typed once you press Return. Saving shows the toast "Karaoke is in For you".
- **F3 (set it on you):**
  - "For you | Everything" is a segmented control, with Edit at its right.
  - Under it is your list. Each name is a 44-wide button that shows just that one and leaves your list alone; tap it again for For you.
  - Adding a word never unticks the others. Your own tiles are white with the hairline shadow and the word inside in 16 body-strong. No tile has an ink outline, and "Add your own" is a white tile with an unboxed field.
  - Your face no longer opens Edit.
- **Also:** the Discover footnote is ink 2, because on a short list it can sit in the tab bar's shadow.
- **Versions:** `?v=17g`. Checks: 382 of 382 pass.

## 17f · the friend's action, locked (his 17d ratings at the end of `RATINGS.md`: Make a plan yes 8, Message yes 7, Start a Pool no, the rule no; this section wins over everything below)
- **The dock:** the sun "Make a plan with Nia" opens the "Plan with Nia in…" sheet. Message, the quiet second action, sits on the sun's left in the same dock: a 52 round white button with the hairline shadow, a speech bubble, aria-label "Message Nia" (Instagram's profile: Follow, then Message). It opens "You and Nia", the Pool of two.
- **Removed:** Start a Pool, `&act=` and the panel's options for the friend's action. The panel shows the locked result as five stills instead (`act-locked`, `act-1`, `act-2`, `act-r`, `act-rp`).
- **The no-shared-Pool rule is gone:** Imani gets the same two actions, and her sheet lists only "A new Pool with Imani". "No Pools together yet" stays.
- **Everything else from 17e is unchanged;** the filter options are untouched while the blind judges score them. Versions are `?v=17f`; the ratings key stays `r17e-ratings`, so ratings already given in the panel are kept. Checks: 368 of 368 pass (the Start a Pool and option checks were replaced).

## 17e · the filter (`FILTER.md`, his note of 13 Dec: "we would want to have one, just not in that way... and something a bit custom"; this section wins over everything below)
The Before is 17d, pinned as it was at e435170 in `/r17d/` (its own panel hidden). Only Discover changed. Everything in LOCK.md still holds, and the "All vibes" pull-down stays cut.

**Shared by all three** (`&flt=1|2|3`, default 1; the app keeps `&flt=` in the address):
- **For you** is the default: plans matched to what you're into (example: Sports, Food, Music; onboarding sets these first in R19).
- **Ten example open Pools.** The four new ones are Pickleball, Run club (weekly, Thu), Acoustic jam and Noodle night. Their photos are crops of the repo's court, trail, open mic and hot pot photos (`r17/img/fl-*.webp`; the noodle crop has no faces). Each open Pool has one or two interests (`o.ints`) and repeats or happens once.
- **The radar never moves a place.** The four new spots follow the fix 2-1 rules one by one. The radar shows the nearest five that match, skipping one that would cover a nearer one, so two pins on one spot never show together.
- **Applying a filter:** one ripple from you. Pins that don't match sink and fade (160ms, down 6pt); matches rise back in. Rows fade out (160ms), then fold away. The count follows ("None yet" at zero), and a tick.
- **Your own one with no match:** "Nothing for karaoke nearby yet. Be the first?" (14, ink 2) and a quiet "Start a karaoke Pool". That opens the existing start screen with "Karaoke" filled in, and the generic "Start an open Pool" steps aside.
- **Your own ones are kept** on your list and in For you (sessionStorage, example).
1. **Interest row** (Google Maps' category row, Airbnb's filter row):
   - Under the subtitle: For you, then your own ones, then Sports, Food, Music, Outdoors, Games, Study, and "+ Add your own" last.
   - Pills are 36 inside 44 targets, 14 body-strong: white with the hairline shadow, ink when chosen. They are radios (arrow keys move the choice).
   - The row scrolls sideways at the 20pt inset, with a 40pt fade at the right edge until the end.
   - "+ Add your own" opens a small sheet: "What are you into?", three ideas (pickleball, run club, karaoke) and Done. Done adds the pill right after For you, chosen.
2. **One search** (Apple Maps' search, Airbnb's "Where?"):
   - A 48 field under the subtitle: radius full, white, the hairline shadow, the magnifier, "Find a plan: pickup, karaoke, study…".
   - Tap it: the title folds away so the field moves up, Cancel appears, the tab bar steps aside for the keyboard, and a panel shows What you're into, Popular near you (three) and Recent.
   - Typing narrows the radar and the list live. The matching words are bold in the titles, and it ripples only when the set changes.
   - "Save “…” to what you're into" is the last row when what you typed isn't one of yours yet.
   - The panel and the list keep clear of the keyboard (`visualViewport` → `--r17-kb`). Esc or Cancel leaves the search.
3. **Set it on you** (Pinterest's and Zalando's tile pickers; FILTER.md names Cash App and Spotify, but on Mobbin I found this pattern in Pinterest and Zalando):
   - No control row. Under the radar there is one line, "For you · Sports, Food, Music" (14, ink 2), with Edit (14 body-strong) at its right.
   - "For you" is a quiet switch to "Everything" (all ten listed).
   - Edit, or your face in the radar's centre, opens "What are you into?": two columns of photo tiles, the name under each, a check badge when on. "+ Add your own" is last; it becomes a text field and adds a plain-colour tile.
   - Done closes the sheet; the radar ripples to the new set.

**Calls I made:**
- Pool's banned words include "interest" (Pool is interest-free), so the screens say "What you're into" where FILTER.md wrote "Your interests" and "Save as an interest". The word is also out of r17.js.
- Option 3's Done is off when nothing is chosen.
- Tap a "What you're into" row in option 2 and it searches by that interest, not by its letters.

**Fixed on the way:**
- No tick while a text field has focus. The haptic switch took the focus, and on iOS it would take the keyboard; one keystroke was lost each time.
- The new search panel first used the class `.r17-sg`, which is the money sign's. It is now `.r17-sp`.
- The tile helper `tileHTML` clashed with the friend grid's; it is now `itTileHTML`.
- The new `itile` action replaces a clashing `tile` action.

**The panel** (`?v=17e`, ratings under `r17e-ratings`) opens on **The filter**:
- The three options as phone previews.
- A clip of each: a filter, then karaoke (nothing yet), then pickleball (a match).
- 17d | the open option, with markers.
- Then come the lock's 17c | 17d changes, the friend's action (already rated in the lock, so shown with his ratings and no rating rows), Play it (f-pick, f-karaoke, f-pickle), Rate (FLT-1..3 only) and Keep or cut.

New generic switcher hooks: `OPTS2`/`LINK2`/`CUR2` (a second options group), `TOP` (changes right after the first options), and `clipsOnly`/`caps`.

**The harness** (`tools/judge.py`, Before = `/r17d/`) re-ran:
- Stills for each option: closed, filtering, its custom sheet, the karaoke empty state and the pickleball match. Also 390×664 for options 1 and 3, and option 2 with the keyboard up (a 390×330 view).
- Clips `k-flt1..3`, plus every earlier still and clip.
- Checks: 370 of 370 pass.

**Doubts:**
- The keyboard is emulated by a shorter view.
- Not checked on a real iPhone.
- DESIGN.md is unchanged: the chosen filter's parts (pill row, search field or tile sheet) go through the gate once he picks one.

## Lock (17d, `LOCK.md`, after his ratings in `RATINGS.md`: MOM yes 8 · FRIEND yes 8 · DX yes 8 · JOIN yes 7; everything kept except the vibe filter; this section wins over everything below)
The Before is 17c, pinned as it was at 5d0d07a in `/r17c/` (its own panel hidden). `r17/?lock=0` (any other params kept) opens it.

1. **Moments, simpler.**
   - Every moment, photo or money row, has one quiet sticker button (the Pool page's sticker icon, 44 to touch, ink 3). On a photo it sits at the right of the caption line; on a money row, at the far right of the second line. It is the only way in.
   - It opens a small popover, iOS's context-menu look: a white pill with the float shadow, your recent four, then "+". The rest dims (white 60%), the moment stays sharp on a white plate, nothing moves and the feed can't scroll. A tap anywhere closes it, and so does Esc.
   - Where it sits: on a photo, above the button, over the photo. On a money row, above the row, as Instagram DM's reaction pill (`REFS.md`), so the held row stays readable; under it only when there is no room above.
   - Pick one and it slaps on: onto a free spot of the photo that covers no face, or onto the row's avatar as a 28 die-cut. Drag and flick start from the popover (R13's own code: the popover keeps R13's `#btray` ids, and R13 fills it through a new `fill` hook).
   - Long-press (450ms, a tick), right-click, the ContextMenu key and Shift+F10 open the same popover. Only the click made by lifting the finger that held it open is eaten. Double-tap still slaps your most recent sticker.
   - The inline tray is gone from Moments, and so are the "Tess stuck one on" lines. At most two stuck stickers on any photo; none on two of the four photos.
2. **A friend's page: three main actions to try** (`&act=1|2|3`, default 1; panel options 1, 2, 3).
   - Option 1, "Make a plan with Nia": a sheet "Plan with Nia in…" (R15's sheet; the page steps back) lists the Pools you share (the 44 × 28 card and the name), then "A new Pool with Nia". Picking a Pool closes it with the toast "Example · plans open in that Pool’s chat"; the last row says starting a Pool comes in the next round.
   - Option 2, "Message Nia": a Pool page shell, "You and Nia" ("A Pool of two · Example"), pushed. It has the two faces, "Say hi, share a moment or plan something. Money is optional here.", and the composer with +, the field, Drippy's button and send. No new parts; + and Drippy answer with example toasts.
   - Option 3, "Start a Pool with Nia": as rated.
   - The rule: with no shared Pool the action is always "Start a Pool with [name]". Imani shows it (`s=friend&who=imani`, reachable from the faces row, last, no ring). Her page has no "In N Pools", no "Pools you share" and no grid: just "No Pools together yet" (14, ink 2), the Example caption and the sun.
3. **Discover without the vibe menu.** The menu, the filtering and their code are gone. The radar shows the nearest five, the list all six. Ripples: three on arrival, one on pull to refresh. The panel's vibes Keep/Cut row and its clip are gone.
4. **Open Pools repeat or happen once.**
   - The data: Pickup basketball and Morning trail loop weekly, Hot pot night monthly (the 2nd Wednesday), the open mic, card games and study once.
   - List rows: "Every Sat · 10 am · Tower Grove · 1.5 mi" with the iOS repeat glyph (14, ink 3). The monthly row reads "Monthly · 7 pm · South Grand · 1.6 mi", because "Monthly · Wed · …" was cut off at 390. A repeating Pool counts "regulars"; one-time rows are unchanged ("going").
   - The page: the meta line adds "Weekly", "Monthly" or "One time". The When row reads "Every Saturday · 10 am" / "Next: Sat, Dec 19 · about 2 hours". The friend line reads "Owen, your friend, is a regular".
   - Joining a repeating Pool: "7 regulars · 3 spots left", then "8 regulars · 2 spots left", the toast "Dani let you in · see you every Saturday", and the calendar toast "Added every Saturday to your calendar". One-time copy is unchanged.
5. **DESIGN.md through the gate** (lint 0 errors, 0 warnings):
   - New tokens and parts: `rounded.xs` 4; `tab-bar-label` (frost 88%, ink 3 labels); `fill-card-mini`; `radar` and `radar-pin` as a new part; `photo-tile`; `sticker-popover` as a variant of `sticker` (the Pool page keeps its tray until R21).
   - Prose for the Moments tab, the friend's page (existing parts plus `photo-tile`), the radar and open Pools.
   - The Colors note: ink 3 is 4.45:1 on sky 2, so use ink 2 there.
   - Open questions: the tints (only sky and red as whole pages for now) and the friend's main action.
6. **The panel** (`?v=17d`) opens on "What changed in the lock", 17c | 17d for five states: the photo moment, the popover vs the old tray, Discover's top, a weekly open Pool, and the list. The markers were measured on the 17d stills. Then come the three actions as phone previews plus Imani's page, Yes/No, 1–10 and a note for each, and one sun button: Copy my ratings.
7. **Example data changed for the rule (r17.js only):** Imani is out of Spring trip, so her moment there is now Kayla's (m6) and so are her chat lines.
8. **Fixed on the way:**
   - The haptic switch's own click no longer counts as a tap outside, which had closed the popover under the finger.
   - The open sticker button no longer shrinks, so it stays 44.
   - After the plan sheet closes, Moments stays hidden until the page has scaled back.

Patches: `r13c.js` `finish()` calls `SCOPE.fill(row, id)` when a scope gives one. `switcher.js` gains two generic hooks: `ROUND.optsAfter` (options after the changes) and `ROUND.changesTitle`.

Harness: `tools/judge.py` (Before = `/r17c/`) re-run: stills, clips, strips, the 390×664 view and checks: 253 of 253 pass.

Doubts:
- Imani sits in the faces row with no ring, so she is reachable, although she has no moment in your Pools now.
- Imani's page keeps the one "Example" caption that every page has.
- Not checked on a real iPhone this time.

## Fix pass 2, the last loop (17c, `FIXES-2.md`, after the pass 2 judges and a real iPhone 15 Safari check: MOM 7 / 6.5 / 7.5 · FRIEND 7.5 / 7 / 7 · DX 6.5 / 6.5 / 6.5 · JOIN 7 / 7 / 7; this section wins over everything below)
1. **The radar's pins.** The layout is solved again by a search (`RAD`, now at 1 mi = 84pt):
   - Nothing sits between 5 and 7 o'clock. Finals study session is in the top quarter (1 o'clock), Open mic night at 11, Hot pot night at 9, Pickup basketball at about 8, Card game night at 4.
   - Every name is inside the page padding (20pt from the screen edge), 8pt off both rings and clear of the filter and the field's 40pt bottom blend.
   - "0.5 mi" and "1 mi" stand alone under their rings, 24pt clear of every pin.
   - Every pin is within the ripples' reach. Morning trail loop is the farthest (1.9 mi) and shows only under Outdoors.
2. **The field's edge.**
   - Each ripple now grows only to 6pt inside the shorter side, fading to 0 as it gets there, so no arc ends in a straight cut.
   - The field and the ripple canvas blend into the page over 40pt at the bottom (32 at the top).
3. **The filter.** A hairline shows only between two rows that both show, so no stray line is left under "This week near you".
4. **The live drop.**
   - It is 12pt. It forms on the avatar's right rim, just under the middle, and lets go within 150ms, so it never rests there.
   - It falls on gravity (rising about 3pt first) into the middle of the mini card's surface, under the name, crossing no word, and crowns.
   - The card's water rises 0.80 → 0.95 with a lighter surface line (the Pool's colour at 45% over white, 1.5pt) for 600ms.
5. **The tapback is iOS's context-menu focus (Messages): nothing moves.**
   - No slot opens and the feed can't scroll while it's open.
   - The rest of the feed dims under a white 60% layer.
   - The pressed row stays sharp on a white rounded plate.
   - The sticker pill floats at the row's right on top of the feed with the full float shadow: above the row, or under it when words sit above.
   - A tap anywhere closes it.
6. **The friend's grid** shows only moments from the Pools you share. The open-Pool photos from Discover are gone.
   - The repo has three such photos for Nia, plus a closer one from the Spring trip afternoon. That one is an example, cut from the sample photo of the same scene: `r17/img/st-close.webp`.
   - So the grid is four, in a 2 × 2 (same 4pt gaps, radius 12). One tile carries a small stuck sticker.
   - Tess shares three photos, so her grid shows three.
7. **Joining on Safari's view** (about 390 × 664 with the toolbar):
   - The photo is 240 when the viewport is under 700 tall.
   - On tap, the going row first scrolls into view above the button (240ms), then your face lifts from the **button's centre**.
   - The faces after your friend move one place. The fifth slides on under the count (it fades as it goes), and the count waits at "+2" and ticks to "+3" (a scale pulse) on the thump.
   - The page is padded by the dock's height plus 16. "Requested" has no line under it, so "Dani approves everyone who joins" is said once (in the host row) and the dock never covers the host row.
8. **Tints.** The example open Pools are sky or red only: Pickup basketball and Finals study session are sky; Open mic night, Card game night and Hot pot night are red.
   - The ink tint (reads grey) and the sun tint (reads cream) as full pages go to the gate, below.
9. **The minus.** Titan One has U+2212 (fontTools: the glyph `minus`, the same 493 × 177 bar as its hyphen, centred on its plus's middle, 278 of 1000 units, the digits' middle).
   - Moments' amounts now use the font's own sign in Titan One (`.r17-sg`), for minus and plus alike. The Figtree sign and R15's drawn bar are no longer used on these screens.
10. **Records.**
    - Version 17c in `index.html` and in the panel's `V` and links.
    - The panel's markers and notes are re-measured, and stills, strips and review assets are re-rendered.
    - **Checks: 198 of 198.** New checks cover:
      - the radar layout (5–7 o'clock, the top quarter, 8 o'clock, the 24pt label clearance, the 20pt padding), the ripple's reach and the 40pt blends;
      - no stray hairline after a filter;
      - the drop: 12pt, lets go by 150ms; the 0.95 rise; the lighter line on, then off after 600ms;
      - Titan One's U+2212;
      - the tapback: nothing moves (every feed item's top and the scroll position equal before and after), the dim, the row and the pill above it, the float shadow, no scrolling;
      - the friend's grid: shared Pools only, 2 × 2, exactly one sticker;
      - joining: the lift from the centre, "+2" while flying with the fifth under it, "said once", the sky or red tints;
      - at 390 × 664: the 240 photo, the scroll-first step, the dock clear of the host row.
    - Not committed: `r17/.final`, which marks the round final for the board. It is listed in `.git/info/exclude`.

**For the gate** (with the four parts listed below): the open-Pool tints for ink and sun. As full pages, ink tint reads grey and sun tint reads cream (DESIGN.md: never cream). Options:
- keep open Pools to sky and red; or
- give ink and sun Pools a stronger tint step for full pages; or
- show any Pool's tint only as its header band.

## Fix pass 1 (17b, `FIXES-1.md`, after three blind judges: MOM 6.5 / 6 / 7 · FRIEND 7 / 6.5 / 6.5 · DX 6 / 5.5 / 6 · JOIN 6 / 6 / 6; this section wins over everything below)
1. **Joining: your face shows the whole way.** It is a 28 face inside the open Pool's layer (`.r17-joinf`, above the dock), with no bead.
   - It lifts from the button: 1.1, the float shadow, a tick.
   - It goes left along the button, up the left gutter (left of every icon's words), then across at the going row's height into the gap that opens after your friend. It crosses no word.
   - It lands with a small crown in the Pool's deep colour, with a thump.
2. **The open Pool page.**
   - Real faces in the going row, at 28: your friends, you once you've asked, then the others. At most five, then "+2" / "+3" in 13 ink 2.
   - The faces of people you haven't met are example crops from the example open-Pool photos: `r17/img/go-*.webp`.
   - On the tint, "Requested" is a white quiet button with the hairline-soft shadow. The map crop has the hairline-soft shadow.
   - **Pickup basketball is sky this round** (`pool-sky-tint`); no open Pool uses sun, and the sun tint goes to the gate.
   - The lock line is "Plans only. Money stays in private Pools." (one line). The start screen says the same.
3. **The live add.**
   - The slot at the top of the feed opens from 0 to the row's height as the row fades in (`.r17-slot`, overflow hidden), so nothing draws over the row under it.
   - In the faces row, the faces ahead of Kayla spring aside first, then her face comes in at the front (no overlap, checked frame by frame).
   - The drop (the Pool page's, 11pt) swells on the **new row's own avatar**, on its right rim under the name's baseline. It lets go on a short arc into the row's mini card, crossing no word: a tiny crown and a white ripple.
   - The card's water rises 0.80 → 0.92.
4. **The tapback** sits at the pressed row's right. It floats above the row when nothing written is there; otherwise it opens under the row in a slot that pushes the rows down (`.r17-tbslot`). It never covers text (checked against every text box).
5. **The sealed moment** has the receipt-row header:
   - the Pool's own photo as its avatar, "**Friday dinners** unlocked a new look", and the mini card with "Anyone in it can open it" (13 ink 3);
   - the duplicate lines under the card are gone;
   - the cover rests with its corner up 15% of its width (R16's `restCovers`, run once the card has a size).
6. **The radar, calmer.**
   - 1 mi is 100pt. At most five pins show at All vibes, the nearest. Morning trail loop (1.9 mi) shows when you pick Outdoors.
   - Laid out by a search so that no name sits on or within 8pt of a ring line, and the ring labels ("0.5 mi", "1 mi") sit at 6 o'clock under each ring, clear of every pin.
   - **Pickup soccer is gone** from the examples, so "6 open Pools".
   - The subtitle is "Plans near you. Money stays in private Pools."
7. **No idle loop.** On arrival the drop falls onto your face and three ripples leave it (at 0, 0.8 and 1.6s). After that the radar is still.
   - A filter change sends one ripple, and so does a pull to refresh. Discover now has the iOS pull to refresh too.
   - Each ripple is a 2pt sky ring at 70%, fading as it grows. Pins bob only then.
   - The radar pauses while a page is pushed over it.
   - Tilt drift stays: it answers the phone, so it isn't idle.
8. **The ranks screen** is rebuilt as one aligned list after the rank row.
   - Each row: the rank (16 bold, a 24pt column), the Pool's covered card 44 × 28, the name and who's in it, "7 plans" at the right.
   - A hairline sits between each row.
   - No segment, no "Ranked by", no info button, no icon tiles.
   - "Example" is plain 13 ink 3 text, here and on Start.
9. **The friend's page.**
   - The streak mark reads the drop, the number in Titan One 13, one space, "weeks" in 13 ink 3.
   - The 44 × 28 cards are the card face (`.r17-cf`: the water's deepening and a 1px white 16% top edge).
   - The grid shows six tiles in two rows. The older example moments (`OLDER`) come from the shared Pools and use the example open-Pool photos.
   - One footnote: "Only moments from Pools you're both in · Example".
10. **Contrast at the top of the sky.** The 44pt skip in the checks is gone.
    - A new sweep scrolls Moments and Discover 12pt at a time and reads every word in the top 60pt.
    - Ink 3 fails there by a hair (4.40–4.47:1 on sky 2). The Moments feed's 13pt lines (the mini card's line and "… stuck one on") are now **ink 2**. Discover passes as it is.
    - At 390 × 664 the sun buttons, the radar's filter and Post stay fully visible.

- **Version** 17b: `index.html`, the panel's `V` and its links.
- **The panel:** the seven before | afters and their markers are re-measured, and the notes say the above.
- **Checks: 186 of 186.** New ones:
  - the sweep at the top of the sky;
  - the slot and the faces never overlapping, frame by frame;
  - the drop from the row's own avatar, and the 0.92 rise;
  - the tapback covering no text;
  - the sealed header;
  - three ripples then none for 6s, one per filter change and per refresh, the ripple's 2pt / 70%;
  - five pins, names clear of the rings, the labels at 6 o'clock;
  - the face on top all the way and still a face;
  - five real faces with "+3", Requested white, the sky tint;
  - ranks aligned, with hairlines, no tiles, Example as text;
  - the friend's mark, card faces, six tiles and one footnote;
  - Titan One 13 is allowed (DESIGN.md's streak mark on a meta line).
  - A word counts as shown only if its middle, top and bottom all hit it. A word half under the action bar's fade is scrolling away and is not read; the start screen's "Tomorrow" chip sits there at rest.
- **Doubts:**
  - The stranger faces are crops from the example photos (candid, a little soft at 28 @3x).
  - The sun tint question is open for the gate.


`r17/` is a copy of `r16/` with the R16 lock pinned (`r16.js` OPT 4, `app.js` OPT 1). Everything new lives in `r17.js` and `r17.css`, loaded last (before `switcher.js`); `index.html` versions every file `?v=17a`. `r16/` is untouched. Brief: `BRIEF.md`. References: `REFS.md`. Names, photos, places, plans and amounts are examples, labelled once per screen.

This is one version each, not three options: the Moments tab with a friend's page, and Discover with an open Pool and joining it, rebuilt on DESIGN.md with the locked physics folded in. The review panel shows Before (the R16 lock) | After of the same states.

## How it hooks in
- The app still renders its screens. `r17.js` replaces the Moments tab's content as it appears (a MutationObserver, before paint), as R16 did for You.
- Discover: `R8Discover.mount` is wrapped at load, before the app boots. Its root keeps R8's click handler, so the quiet "Start an open Pool" (`data-dx-start`) and the rank row (`data-dx-seeall`) still open R8's start and ranks screens.
- A friend's page (`#s-friend`) and an open Pool (`.dx-layer.r17-op`) are R17's own pushed layers. Opening a Pool from either: its back comes home to Moments (`S.poolFrom = 'moments'`).
- The Moments tab borrows the Pool page's sticker code through a scope (`R13B.scope`, see Patches): the set, the tray, grab, lift, slap, flick, spring-back, make one.

## Eye path and the one action per screen
**1 · Moments** (`?s=moments`). It has Home's sky and Home's header behaviour: the title scrolls with the page.
- The page: "Moments" (34) and "Only friends. Only Pools you're in." (14 ink 2).
- Eye path: who has something new (the faces), what just happened (the newest moment: who, what, which Pool, how much, the photo), what I can do (stick one on).
- The one action is the sticker button on each photo moment, in the caption row. There is no sun button on a feed.
- **Faces row** (Instagram stories): 64 circles, names 13 ink 2.
  - A 2.5pt sky ring while new; none once seen.
  - Newest first, so a friend who just added comes to the front.
  - A tap opens their page.
- **Photo moment.** First the receipt-row header (56):
  - avatar 40, "**Nia** spent on hot pot" (16);
  - the mini Pool card, then "Friday dinners · 12 min" (13 ink 3);
  - "−$86" at the right (Titan One 20, ink, true minus).

  Then the photo: 296 tall, the Pool page's photo moment, page-padded, radius 24. It carries its stuck stickers (`PLACED`, 56, tilted). Under it is the Pool page's caption row: the caption (16), "Tess stuck one on" (13 ink 3), and the sticker button at the right.
- **Stickers are the reactions** (the Pool page's code and set, as they are):
  - The sticker button opens the tray in the caption's place: "+" first, then the set.
  - Drag: it lifts to 1.15 with a growing shadow and slaps on. A tick on the lift, a thump on the slap.
  - A flick throws it in an arc onto a spot that covers no face. New spots for the two photos the Pool page doesn't carry: `SPOTS17`.
  - Let go outside the photo and it springs back.
  - **Double-tap the photo** (Instagram's, as a Pool sticker): your most recent sticker slaps where you tapped. That is Drippy, or your own once you've made one. It goes 1.25 → 1 on a spring (ζ 0.5) with its tilt, and a thump.
  - **Tilt:** a vinyl sheen slides across each stuck sticker. It is a soft diagonal white band, 0 → 18% → 0, about 30% of the sticker wide, cut to the sticker's own shape by a mask. The sticker's shadow shifts up to 1.5pt. Nothing else moves with tilt.
- **Money rows**: plain receipt rows (56), hairlines between, no box.
  - Each row: avatar 40, "**Jules** added" (16), the mini Pool card + "Nia's birthday · 1 d" (13 ink 3), "+$25" (Titan One 20, ink).
  - **Long-press** (450ms, a tick; Messages tapback) floats the sticker set above the row in a white pill (float shadow, radius full).
  - Pick one: it flies to the avatar's bottom-right and slaps on as a 28 die-cut, thump. A tap outside closes the pill.
  - Keyboard: ContextMenu or Shift+F10 opens it, Esc closes it.
  - A tap on a row (or a header) opens that friend's page.
- **A friend's add arrives** (`&r17=live`, or pull to refresh with the iOS spinner):
  - A new row slides in at the top (240ms), and the rows under it move down on a spring.
  - Kayla's face comes to the front of the faces row with its ring.
  - **The locked drop** (the Pool page's bead-neck-teardrop, at this scale) falls from her face's lower rim, clear of her name, into the row's mini card.
  - At the card's surface: a tiny crown and a white ripple, and the card's water rises a hair (0.80 → 0.86).
  - A tick as it lets go, a soft thump as it lands.
- **One group moment from R16**: "Friday dinners unlocked a new look", the sealed look moment.
  - It sits between the second and third photo moments: the Pool's covered card under the white peel cover, 240 wide, its corner turned up.
  - "Anyone in Friday dinners can open it" (13 ink 3).
  - A tap opens the Pool page at it (`R16.pushSealed` if the chat doesn't have it yet).
- Newest first, one continuous feed, no section headers. "Names, photos and amounts are examples." once, at the end.

**The mini Pool card** (new part)
- 24 × 15, radius 4, the Pool's water with the card face's deepening (`POOLC` top → deep).
- A 1px white 16% top edge, no text.
- Its water stands at 80% under a lighter glass of the same colour (34% over white), so a drop can raise it.

**2 · A friend's page** (`?s=friend&who=nia`, new).
- Pushed from Moments: "‹ Moments" (16 bold) top-left, swipe-back from the left 20pt, the tab bar hidden. Esc also goes back.
- Eye path: who (face 88, "Nia" in 26, "In 2 Pools with you" 14 ink 2), then what you share, then what you did together.
- **Pools you share**: rows (64).
  - Each row: the covered card 44 × 28 (radius 6, `R16._mini`), the name (16 bold), the streak mark from R16 ("7 weeks", the drop in the Pool's colour, 13), a chevron.
  - A tap opens that Pool.
- **Moments together**: the Instagram profile grid.
  - 3 columns, 4pt gaps, square crops, radius 12. The stuck stickers show small (24), mapped from the feed's 350 × 296 frame to the square crop.
  - A tap opens that Pool at the moment. "Only moments from Pools you're both in." (13 ink 3).
- **The one action**: sun, low in the thumb zone, "Start a Pool with Nia". It sits above the home indicator, with an 8pt fade above it. It shows the toast "Example · starting a Pool comes in the next round".
- No money totals, no counts of what she added, no rings.
- The header takes the page's colour blurred (82%) with a hairline and the 8pt fade once scrolled.
- **Data, not the brief's number:** Nia is in 2 of your Pools (Friday dinners and Spring trip). Nia's birthday is a surprise Pool without her, so her page says "In 2 Pools with you". Tess's and Kayla's say 3.

**3 · Discover** (`?s=discover`).
- The page: "Discover" (34) and "Open Pools near you. Plans only, money stays in private Pools." (14 ink 2).
- Eye path: you in the middle, the plans around you, the list of this week, one rank.
- The one action is a quiet button ("Start an open Pool"). There is no sun on the root.
- **The light radar** (the hero; the lab's radar redone).
  - The field: about 340 tall, full bleed, white at the centre to sky 3 at the edges, feathered 32pt into the page top and bottom (no box).
  - Two rings (line-tint, 1pt) labelled "0.5 mi" and "1 mi" (13 ink 3) on their right.
  - **You**: your face 56, a 3pt white ring, the float shadow.
  - **It is water.** On mount the locked teardrop (sky) falls onto your face with a small crown, and the first ripple leaves. Then a ripple every 3.2s: a 1.5pt sky ring at 45% → 0 as it grows to the field's corners, 2.4s, ease-out (canvas).
  - **Pins**: a 44 photo circle with a 2pt white ring and the hairline-soft shadow; the name under it (13, 600, ink, one line, ellipsis). Pickup soccer has no photo, so it shows the R8 map art, cropped.
  - Pins sit at their bearing and distance: example offsets in `RAD`, with 1 mi = 120pt. The list reads its distances from the same numbers. Laid out so no pin or name overlaps another, your face, the ring labels or the filter (checked by a script).
  - When a ripple passes a pin, it **bobs like a buoy**: an impulse on a spring (k 190, ζ 0.5), down about 3pt and back. A tick, at most one per 400ms.
  - **Tilt**: pins drift up to 6pt toward the low side, each with its own weight (0.62–1) and lag. You stay put.
  - Reduced motion: no drop, no ripples, no drift.
- **One filter**, top right over the radar: an iOS pull-down menu button, "All vibes ⌄" (14 bold on a white pill 36 tall, the hairline-soft shadow; 44 to touch).
  - The menu (Expedia 761e1d1c): a `popover`, white, radius 12, the float shadow, rows 44 with hairlines, a check on the chosen one.
  - Choices: All vibes, Food, Music, Sports, Outdoors, Games, Study. `menuitemradio`; arrows, Home and End; Esc and an outside tap close it.
  - Choosing fades the other pins and rows out (160ms), with a tick. The count follows ("2 open Pools").
  - A tap on a pin opens its open Pool.
- **"This week near you"** (16 bold) with "7 open Pools" (13 ink 3) at the right.
  - Rows (72): photo 56 (radius 12); title (16 bold) with "7 going" (14 ink 2) at the right of the same line, so the place line never truncates; then "Sat 10 am · Tower Grove · 1.2 mi" (14 ink 2). Hairlines, no box.
  - Then a quiet button (44, soft, full width): "Start an open Pool". It opens R8's start screen, conformed.
- **One rank row**: "Friends' Pools this month" (16 bold), "Friday dinners is #3 by plans done" (14 ink 2), a chevron. It opens the ranks screen, conformed (below). Never money.

**The start and ranks screens** (existing, conformed)
- Sizes are 16 / 14 / 13, 34, the back button 16 bold, "Example" 13.
- Every control's hit area is 44, through a transparent border; the look is unchanged.
- The duplicate example line is hidden, so "Example" is said once.
- On ranks, the boxed #3 card and its progress bar are replaced by the rank row. The leaderboard is flat rows (no box, no highlighted tile).
- The Drip metric is now named Droplets.

**4 · An open Pool** (`?s=dx-open`, or `?s=open&id=court`; Partiful and Luma).
- Pushed. The photo is full bleed at the top (300), with the 44 round white back button (`.b-circ`) and "Example" as today.
- Below it, the page is **the open Pool's own light tint**. Each open Pool has one of the four Pool colours; Pickup basketball is sun, so `pool-sun-tint`.
- The title in 26, "Sports · 18+" (13 ink 3, no chips), the lock line (14 ink 2), the description (16).
- Rows on `line-tint` hairlines (≥ 56), each with a plain 22 line icon (no tile):
  - **When**: "Saturday, Dec 5 · 10 am" / "About 2 hours".
  - **Where**: "Courts at Tower Grove Park" / "Exact spot once you're in", with a 64 × 48 map crop (radius 12) from R8's map art at the right.
  - **Going**: "7 going · 3 spots left" / "Owen, your friend, is going", with the faces overlapping (28) on the line under. People you haven't met show as initials.
  - **Host**: "Hosted by Dani" / "Dani approves everyone who joins".
- One sun button, low: **Ask to join**.
- **Joining**, a tap:
  - The page scrolls the going faces into view.
  - Your face (28) lifts from the button along an arc, the faces after your friend open a 22pt gap on a spring, and your face gathers into a bead of the open Pool's colour.
  - It falls as the locked teardrop (a tick) into the gap and lands with a small crown (a thump). Your face pops in on a spring.
  - The text reads "8 going · 2 spots left". The button turns quiet: "Requested", with "Dani approves everyone who joins" (13 ink 3) under it.
  - About 1.6s later (example), the toast "Dani let you in" and the sun "Add to calendar". It shows the toast "Added to your calendar".
  - `&r17=join` plays it.

## What was removed
- **Moments:** the R8 sizes (13.5, 14.5); the Pool pills; the word stickers on photos; the emoji reaction pills and their "+".
- **Discover root:** the #3 card and its progress bar; the Friends / Near you segment; the "Ranked by" sort and the info button; the boxed lists; the mini map card and the full-screen map; the ink "Start an open pool" button.
- **The open Pool page:** the chips (vibe, 18+); the boxed icon tiles; the rounded sheet over the cover; the "Request sent" card; Report and Block (still in R8's own page for now); the second examples line.
- **Ranks:** the boxed card, the progress bar, the boxed list, the highlighted row.

## Familiar patterns and their sources (Mobbin ids in `REFS.md`)
- Instagram stories row and post (f8fa1b7f, feeb443c).
- Instagram profile grid (effb2924).
- Messages-style tapback (Messenger d5f6630c, Instagram d0d7bc4b).
- Locket feed and grid (ec943fef).
- Luma and Partiful event page and join (fc225571, f67fc557, f5ba6d0e).
- Instagram's map, Snap Map and Rodeo pins (567fef6d, fcf39c09, 990a7f50).
- Expedia's native pull-down menu (761e1d1c).
- iOS pull to refresh, swipe-back and "‹ Moments" (system).
- Modern Web Guidance (menu, context menu, pull-to-reveal, toast, motion, natural interactions, form factor) shaped:
  - the popover menu (menuitemradio, arrow keys, focus restore, opacity and scale under 150ms only with no-preference);
  - the long-press menu's keyboard path;
  - the horizontal faces scroller (native overflow, buttons as items);
  - reduced motion handled case by case.

## Motion, haptics and reduced motion
- Interface transitions are 140–240ms on `cubic-bezier(.2,.9,.25,1)`: the push of a friend's page, the open Pool layer, the menu, the pin and row fades (160ms), the row slide-in (240ms).
- Physics runs on R12's frame loop and springs:
  - the drop (gravity 1900pt/s²) and the lift → slap → spring;
  - double-tap (1.25 → 1, ζ 0.5) and the buoys (k 190, ζ 0.5);
  - the faces' gap (ζ 0.62) and the rows moving down (ζ 0.78).
- Haptics (`R12.kit.tick` and `thump`):
  - ticks: the long-press, the menu, a vibe chosen, the pull armed, a drop letting go, a buoy (≤ 1 per 400ms), Ask to join;
  - thumps: every slap, a drop landing.
- The gyroscope (`R12.kit.T`) drives the sticker sheen and the pins' drift only.
- Reduced motion: 200ms crossfades for the pushes and the live row; no drop, ripples or drift; joining completes with no drop; the sticker slap at half length (R13's own).
- `&still=1` shows every screen settled.

## Deep links
- **Moments:** `?s=moments`, with `&r17=live`, `&r17=pull`, `&r17=dbl`, `&r17=tapback`, `&r17=stickers`, `&r17=sealed`.
- **A friend's page:** `?s=friend&who=nia` (also `tess`, `kayla`, `jules`, `owen`, `imani`).
- **Discover:** `?s=discover`, with `&r17=ripple`, `&r17=drift`, `&r17=vibes`, `&r17=rank`.
- **An open Pool:** `?s=dx-open` (Pickup basketball) or `?s=open&id=court|mic|games|trail|study|soccer|food`, with `&r17=join`.
- **The existing screens:** `?s=dx-ranks`, `?s=dx-start`.
- **Every link:** `&still=1` (settled), `&review=1` (opens the panel).

## The review panel (`switcher.js`, config only)
- The body gained only two generic config hooks: `ROUND.optsTitle` and `ROUND.optsSub` (the section's heading and line).
- `V = '?v=17a'`, `KEY = 'r17-ratings'`. There is no options picker. Four screens are phone previews that open them: 1 Moments, 2 A friend's page, 3 Discover, 4 An open Pool. Each is rated MOM, FRIEND, DX or JOIN: Yes/No, 1–10 and a note.
- **What changed**: seven drag-to-compare Before (`/r16/?opt=4`) | After (`/r17/`) pairs of the same state and viewport, with numbered sun markers and a numbered list:
  1. Moments top
  2. the money rows
  3. the friend's page (Before: a face tap only scrolled the feed)
  4. Discover top
  5. the list and the rank row
  6. the open Pool
  7. joining, after the tap
- Clips sit side by side where a Before exists (the live add, the friend tap, joining). There are single clips for the tapback, the radar and the drift, the filter and the open page.
- **Play it** has 12 rows. **Keep or cut** has 16 rows, each with its own clip or still: `faces`, `mini`, `stickers`, `dbl`, `tapback`, `live`, `sealed`, `friend`, `grid`, `radar`, `bob`, `drift`, `vibes`, `tint`, `joindrop`, `rankrow`.
- **Feel it**: the ticks, the real switch, and the iOS 26.5 note.
- Assets: `r17/review/` (42 webp, loaded only when the panel opens).
- The Before taps run with R16's `data-r16` lifted for the tap only (see Patches), so they show what R16 meant to do.

## Patches to older files (all in `r17/`; `r16/` is untouched)
- **`r16.js`, a bug fix.** `<html>` carries `data-r16="4"`, so the click handler's `closest('[data-r16]')` matched `<html>` and swallowed **every tap in the app**: R16's tab bar, Home's cards and Discover's buttons did nothing. It now reads `closest('[data-r16]:not(html)')`. `r16/` still has the bug.
- **`r16.js`, exports.** `sealedCard`, `restCovers`, `mark` and `POOLC` are added to `window.R16` (the sealed look moment, its resting curl, the streak mark, the Pool colours).
- **`r13c.js`, a scope.** `SCOPE` and `streamEl()` replace the hard-coded `#cstream` / `#bscroll` / `#bhead` / `#bfile` / `sec()` in `photoOf`, `tray`, `photoAt`, `slapAt`'s stuck line, `make` and `pick`. With no scope, or the Moments tab hidden, everything is the Pool page's as before.
- **`r13c.js`, exports.** `STK`, `TILT`, `PLACED`, `SPOTS`, `MINE`, `placed`, `stuckLine`, `slotHTML`, `trayFor`, `grabbable`, `makeFile`, `pick`, `ic` and `scope` are added to `window.R13B`.
- **`discover.js`, copy.** Every user-facing "pool" is now "Pool" (a hard rule), and the reward metric is "Droplets" (the R16 lock).
- **`discover.js`, exports.** `window.R8Discover` exports `svg` (the map art), `push`, `pop` and `state`.
- **`r17.css`: the tab bar** (all screens of this round).
  - Its inactive labels use ink 3 (`#56627A`, DESIGN.md's lightest text); they were `#6B7686`.
  - Its frost is white 88% (was 72%), so the labels keep 4.5:1 over the feed's photos. Same look.
- **`index.html`**: loads `r17.css` and `r17.js`, and the comment lists the deep links.

## Gate questions for DESIGN.md (not edited; lint 0 / 0)
New parts this round would add, if he keeps them:
1. **The mini Pool card** (24 × 15, radius 4, the Pool's water at 80% with the deepening, a 1px white 16% top edge).
   - Can a part do it as is? The card face (`fill-card`) can't: it carries words.
   - Can one stretch? Yes: a size variant of the covered card with no words and a visible level (`fill-card-mini`), plus a radius 4 token.
2. **The light radar** (the field, two rings, you, pins, ripples, buoys, drift). This is new, and Pool's own: the water as a place.
   - It needs its own spec: field 340, rings line-tint 1pt at 0.5 / 1 mi, pin 44 + 2pt ring, ripple 1.5pt sky 45% → 0 over 2.4s every 3.2s, bob k 190 ζ 0.5 ≤ 1 tick / 400ms, drift ≤ 6pt.
3. **A friend's page.** A screen from existing parts (receipt-row-like rows, the covered card at 44 × 28, the streak mark, the photo grid, the sun button), so it needs no new part.
   - Could the grid stretch `photo-moment`? Yes: a tile variant, square, radius 12 (`rounded.sm`).
4. **The tapback tray.** A variant of the sticker tray: floating above a row, no "+", picks stick as a 28 die-cut on the avatar.
   - This stretches `sticker`: add a 28 size, "on a row".
5. Not a part: ink 3 is 4.45:1 on sky 2, the top of the page sky. DESIGN.md says ink 3 passes "on white and on sky 3". On Moments and Discover a caption can scroll through the top 40pt.
   - That band sits under the status bar on an iPhone, so the checks skip the top 44pt.
   - Say so in the Colors section, or move the sky's first stop.

## Checked (Playwright, Chromium, paused clock, routes, no server): 171 of 171 before fix pass 1 (186 of 186 after it, see the top)
`r17/tools/judge.py checks` writes `/home/claude/judge/r17/checks.json`.
- **17 screen states, each read as rendered:** Moments top, feed, rows, end, tray and tapback; the friend's page and the page scrolled; Discover top, list and menu; the open Pool, scrolled, requested and let in; ranks; start. For each:
  - text sizes only Figtree 13 / 14 / 16, Fraunces 26 / 34, Titan One 20 / 34 (the money sign's Figtree inside a money figure counts as money);
  - nothing under 13;
  - touch targets ≥ 44;
  - every word ≥ 4.5:1. A word is measured against the pixels under its own glyph box with the words hidden. Words under a pushed page, a sheet, the tapback or the tab bar are skipped (hit-tested), and so is the top 44pt (under the status bar on an iPhone);
  - banned words, emoji, and Pool with a capital P;
  - no console errors and no sideways overflow;
  - at most one sun button;
  - "Example" said once.
- **The gestures, by Playwright pointer events:**
  - Double-tap: the right sticker, where you tapped, at 1.2x on the first frame, and the caption line.
  - The tray: "+" first, then the set.
  - Drag: lift ≥ 0.9, then the slap. Flick: lands on a face-free spot. Spring-back.
  - Tilt: the sheen and the shadow.
  - Long-press: the pill sits above the row. Picking: the 28 die-cut at the avatar's bottom-right, and the pill closes. A tap outside closes it.
  - Pull to refresh: the spinner, then the live row. The drop's order: row, fall, land. The water rises. Kayla goes to the front with her ring.
  - The friend's page: from a face and from a row; swipe-back; "‹ Moments"; its parts; no money; the toast; a tile opens the Pool, and back lands on Moments.
  - The radar: the drop and the first ripple, the buoys, the tick rate, the bob amplitude (1.5–4.5pt, no big rebound), the tilt drift (2–6pt, each different, you still).
  - The menu: its items and the check. Choosing Sports fades the others (0.16s) and the count follows.
  - A pin opens the tinted page. The rank row opens ranks with no box or bar and no money. The root's removed parts are gone. "Plans only" is said once.
  - The open page's parts. Join: tick, fall, land, "8 going · 2 spots left", Requested, your face after your friend, the toast, Add to calendar, then its toast.
- **The rest:**
  - 390 × 664: the friend's sun, the open Pool's sun, the radar's filter and the start screen's Post are fully visible.
  - Reduced motion: the live add, the radar and joining.
  - 15 deep links, `&still=1` included, load with no errors.
  - r17.js's strings have no banned words and no emoji.
  - `npx -y @google/design.md lint DESIGN.md`: 0 errors, 0 warnings.

## Judges' files (`/home/claude/judge/r17/`)
- **Stills** (390 × 844 @2x):
  - Moments: `after-mom`, `-feed`, `-rows`, `-tray`, `-drag`, `-dbl`, `-tapback`, `-tapped`, `-pull`, `-live-1..3`, `-sealed`.
  - The friend's page: `after-friend`, `-grid`, `-tess`.
  - Discover: `after-dx`, `-list`, `-menu`, `-sports`.
  - The existing screens: `after-ranks`, `after-start`.
  - The open Pool: `after-open`, `after-join-1..3`, `after-open-mic`.
  - Before: `before-mom`, `-mom-rows`, `-friend`, `-dx`, `-dx-list`, `-open`, `-join`, `-ranks`.
  - 390 × 664: `s664-friend`, `-open`, `-dx`, `-mom`.
- **Clips** `ex-*.webp` and six-frame strips `ex-*-strip.png`: `dbl`, `drag`, `tapback`, `live` (+ `live-before`), `pull`, `radar`, `drift`, `vibes`, `join` (+ `join-before`), `friend` (+ `friend-before`), `open`, `rank`.

## Not checked, or doubtful
- **Not on a real iPhone** (no device here; not pushed, as asked). In a Safari tab, iOS's own edge-swipe (history back) may take the swipe-back before the page sees it; the "‹ Moments" button always works. Long-press on iOS relies on `-webkit-touch-callout: none` and `user-select: none` on the rows (set). The pull to refresh uses touch events with `preventDefault` at the top only.
- **The drop in the live add is small** at the mini card's scale (a 4pt bead). It reads on a 2x still, but judge it on a phone.
- **Pickup soccer has no photo**, so its pin and row show a crop of R8's map art (mostly park green). A real cover photo would read better.
- **The radar's example layout** was solved for 390 wide. On a 430-wide phone the pins keep their offsets from the centre, so the field gets a little more air.
- **The tab bar** contrast fix changes all screens of this round: frost 88% and ink-3 labels. Say if that should go to the gate.
