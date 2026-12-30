# Round 20d · Never empty, opening Pool, the notification in Pool's colour

Written 30 Dec 2026 from his R20c ratings (`r20c/RATINGS.md`). Load the pool-taste skill. Read `DESIGN.md`, `DESIGN-PLAN.md` (the R20 rows), `BUILD-NOTES.md` (From R20c), `r20c/STRUCTURE.md`. Copy `r20c/` to `r20d/` (keep this file; delete the copied `RATINGS.md` and `JUDGE.md`). Version `?v=20d`. Point `rate/current.json` at `r20d`, drop `"rated": true` from its `rate.json`.

**Lessons so far:** show less by default (R20a). Words people know (R20b). A page someone opens to do a job never suggests a different one (R20c). **A calm empty screen is still an empty screen** (R20c, and 19m's "bland and boring"). He must know what moment he's looking at: show a state inside its story, never as a loop on its own.

## 1 · `START` (pick, 2 options): a new person's app is never empty
His words: "Have something already there so it's not empty. Based off their answers at the beginning ... have some pools for that and images related to that of people doing these activities. Maybe we ask for them to post their favorite images with their friends to start creating moments."

The answers already exist: R19's "What do you share money for?" (trips, home, nights, clubs, family, other; `R19.share`). Home's empty state already shows example Pools from them (19m, locked). Moments, Messages and Discover should feel like the same app on the same day.

**Moments is the pick:**
- **Option 1 · Your photos start it.** "Which nights do you want to keep?" The iPhone photo picker (several at once, no permission needed). Each photo he picks lands on the page as a print with the invite's physics (locked: drift, toss, wave); tap one: who's in it, which Pool. With no Pool yet, the photo becomes the cover of New Pool. Around it, before he picks, two or three photos of people doing what he said he shares money for.
- **Option 2 · The feed is already there.** Moments in their real layout, matched to his answers (a dinner, a trip, a court), each plainly marked **Example**, with "Start one like this". The first real moment pushes the examples away for good.

**The same for both, one design each:**
- **Messages:** people first. "Who do you already share money with?" opens the iPhone contact picker (no permission); each pick becomes a ready message with an invite. The Pool team thread stays pinned.
- **Discover:** when nothing is nearby, three hangouts to start, matched to his answers, with photos. A tap fills in Start a hangout.

**Honesty (never break):** examples say Example, never use a friend's name as if they joined, never count in a badge, a streak, Droplets or a total, and never arrive as a notification.

**Photos:** in the repo there are nights (hotpot, flash), trips (trail, laugh), clubs (court, pickleball, study, games, openmic, jam), home (peace). **Missing: family, roommates, a good trip one.** Try the Unsplash connector first (it failed on 30 Dec). If it's still down, ask him for four candid photos, or leave those answers on the nearest one we have.

## 2 · `OPENING`: what you see in the second before your Pools load
He couldn't tell what LOADING was. My proposal: **no grey shapes at all.** Pool opens on the last thing you saw, from the phone, with the water resting (he kept that). When the fresh numbers arrive the water wakes and anything new drops in. The first time ever, with nothing saved: the sky, still water and "Getting your Pools".
- Show it as the real moment: a phone's Home Screen, he taps the Pool icon, Pool opens. A switch for slow internet. Before: a spinner on a blank screen.
- Slow (over 3 seconds): "Slow connection. Still loading." in the hint's place.

## 3 · `LIQUID`: the notification in the Pool's colour
He asked for "a whole color or make it liquid ... If not, this is fine". What iOS allows (Apple's docs, checked 30 Dec):
- **The small card on the Lock Screen: no.** iOS draws it. An app only gives it words, its icon and one picture.
- **Press and hold: yes, all of it.** The opened card is the app's own screen (a notification content extension). So: Nia's $86 in Friday dinners opens on glossy red water with her photo, the level drops as the money leaves, and two buttons: Send a sticker, Open. Test that motion runs smoothly there on a real phone in the build.
- **A Live Activity: a whole colour, yes**, for something with a start and an end on the same day (at most 8 hours of updates, 12 on the Lock Screen). Good for a plan tonight; not for a deposit that takes 5 business days. Show one: Friday dinners, 8 pm, who's here.
- The one picture on the small card can carry the Pool's colour: her photo with the Pool's water along its bottom edge.
Words on colour keep 4.5:1. ALERTS itself is locked; only this is rated.

## Limits
3 things and at most 2 keep-or-cuts, 5 minutes. New ids only (`LOCKED.json` holds BLANK, LOADING, ALERTS).

## Checks
Targeted while building, the full suite once at the end (`r20c/tools/judge.py` copied; about 10 minutes, run it in the background). Three blind judges once, on the new screens. BrowserStack's time was still used up on 30 Dec: try once. The tilt works on his phone (he confirmed it).

## After this
R21, the whole-app pass.
