# Round 17 · the final lock (17h) · builder brief (16 Dec)

His last ratings are at the end of `RATINGS.md`. They change four things. Nothing else changes. Build **17h** in `r17/` (pin 17g in `/r17g/` for the Before), then commit (don't push).

1. **A friend's page: the sun is "Message Nia"** (it opens "You and Nia", the Pool of two, money optional, as now). Remove "Make a plan" and its sheet. With only one action now, the dock holds just the sun. Imani gets "Message Imani". Plans and money can start inside that chat; that is R18's job.
2. **Discover's filter is option 2, one search, locked.** Remove options 1 and 3 and `&flt=` (keep the code only if it costs nothing). 17g's fixes stay.
3. **Cut the rank row** ("Friends' Pools this month") from Discover. Leave the ranks screen in the code, unreachable. Note in STRUCTURE.md that leaderboards need a new home (You, R20).
4. **Joined hangouts live in the app and on the phone's calendar, with reminders.**
   - **"Your plans"**: once you're in, the plan shows at the top of Discover as one row above the search ("Your plans", body-strong 16; under it "Pickup basketball · Sat 10 am", 14 ink 2; chevron). The row only appears when you have at least one plan. Tap → a pushed list of upcoming plans in date order, each a 72 row like Discover's (photo, title, "Every Sat · 10 am" or the date, place), with "Past" collapsed at the end. Tap a plan → its open Pool page.
   - On the open Pool page once you're in, the sun is **"Add to calendar"** (the phone's calendar, as now). Below it, quiet: a **Reminders** row (`list-row`, the bell glyph): "Day before · 2 hours before". Tap → an iOS-style options sheet (familiar: Calendar's Alert picker): At the start, 1 hour before, 2 hours before, Day before (checks; several allowed), and "Every week" for repeating ones (on by default: remind for each Saturday).
   - **Notifications**, shown as iOS banners (the familiar system banner: app icon 20, "Pool", title, body, "now"):
     - On approval: "You're in · Pickup basketball", "Dani let you in. Saturday 10 am at Tower Grove."
     - Day before: "Tomorrow · Pickup basketball", "10 am at the Tower Grove courts. 7 regulars going."
     - Two hours before: "In 2 hours · Pickup basketball", "Leave around 9:35 to make it."
     - If the host changes the time or place: "Time changed · Pickup basketball", "Now 11 am."
     `&r17=notify` plays them in order on the joined page (with a quiet 13 ink 3 caption "Example · how reminders arrive"), each with a tick.
   - The default mix is **on approval + day before + 2 hours before**; 1 hour and at-the-start can be switched on. Comment in code: three reminders in one day (24/2/1) is the spam line, and the 2-hour one carries the leave-by time, so it covers what the 1-hour one would.
5. **DESIGN.md through the gate, then lint 0/0.**
   - `search-field` as a new part: 48, radius full, white with the hairline-soft shadow; focused it gets the float shadow and no outline; the placeholder is 16 ink 3.
   - The notification banner as a familiar pattern (system, not a part).
   - "Your plans" and the reminders row reuse `list-row`, so no new parts.
   - Remove the rank row from Discover's listed contents.
6. **Review panel**: he asked that **everything he's shown be new and relevant**. The panel for 17h shows **only these four changes**, each as 17g | 17h of the same state (the friend's dock; Discover's top with search and no rank row; the joined page with Reminders; Your plans), plus the notifications clip. No rating rows for anything he has already rated, and no Keep/Cut. One "Copy my ratings" with just: FRIEND-MSG, SEARCH, PLANS, REMINDERS (Yes/No, 1–10, note).
7. Re-run the harness (the new states, and the 390×664 view of the joined page and Your plans), add a short "17h · final" section at the top of STRUCTURE.md, commit, and reply under 120 words.
