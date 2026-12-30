# Round 20b · His R20a changes, rating on phone or Mac, then You and the states

Written 30 Dec 2026 from his R20a ratings (`r20/RATINGS.md`). Load the pool-taste skill. Read `DESIGN.md`, `DESIGN-PLAN.md` (the R20 rows), `BUILD-NOTES.md`, `r20/STRUCTURE.md` (deep links) and `r20/RATINGS.md`. Copy `r20/` to `r20b/` (keep this file; delete the copied `verdicts/` and `RATINGS.md`) and pin his R20a picks: `lim=1`, `end=1`, `lock=freeze`. Version `?v=20b`. Point `rate/current.json` at `r20b`.

**The lesson from R20a:** the judges kept all four small helpful extras and he cut three. Show less by default and put detail one tap away.

## Part 1 · Rate from the phone or the Mac (build first)
His words: "I want to be able to look at the features and screens and rate from my phone or mac for the next rounds." Same link, `/rate/`, on both.

**On the phone:** as it is now.

**On a Mac (900px and wider).** Today it works there, but it's a stretched phone page: a narrow list on a big empty sky, then a phone-width column with tiny controls on top and a sheet that covers the screen he's judging. Build a real wide layout:
- **Left:** the real screen, live, at 390×844 in a plain phone outline, scaled to fit the window's height.
- **Right, always visible:** the item's name, what to try, Which one, the screens, Before, Ship it, 1 to 10, the note, Back and Next. No sheet, and nothing over the phone.
- **Far left or top:** the round's list, with what's done ticked, so he can jump around.
- **Mouse and keys:** drag and flick work with a mouse; ← → move between items, 1–9 and 0 (= 10) score, Y / N, K / C. Keys do nothing while he's typing a note.
- **What a Mac can't do:** no haptics or tilt. Moving the pointer over the phone tilts the water instead, and items that are about feel say "Better on your phone".

**Look around, not only rate.** A second tab, "Screens": every screen so far, grouped by flow (first minute, the check, your Pools, starting and inviting, Wallet, money out, You), as pictures. Tapping one opens it live. No rating there, so locked things can be seen without being asked about again.

**Start on one, finish on the other.** Answers are saved per device only, so give the start and end screens "Continue on another device": a QR code and a copyable link that carry his answers in the URL's hash (never sent to a server).

## Part 2 · His R20a changes
Only the changed pieces are rated again, under new ids (`LOCKED.json` holds the old ones).

**1. `NOLIMIT` · No limits is the normal (one design).**
- A new Pool has no limits: everyone's card can spend from the whole Pool, equally. Nothing about limits shows on the Pool page, the card, or New Pool's main money step.
- Limits are a small, quiet row: "More options" in New Pool's money step, and "Spending limits · Off" in Pool settings. It opens the option 1 page he picked, with every place on and no exceptions.
- **Honest line to test:** with no limits, any one person can spend everything. Say it once, plainly, when someone joins or deposits the first time: "Anyone in this Pool can spend from it."

**2. `WATER` · Withdraw with the water (pick, 2 options).** Withdraw stays easy to find but not promoted: it lives behind "Your share" on the card screen and in Pool settings, never on the Pool page or as a sun there. The amount is set by dragging the water, and the number stays: tapping it opens the locked keypad for an exact amount.
- **Option 1, as he said it:** the water is what you take out. Up is more, all the way up is your most ($85), down is less.
- **Option 2, the same drag, truer to the water:** it's the Pool's water. Pull it down to take money out; the lowest it goes is the group's part, so what's left on screen is what stays in the Pool.
- **Why test 2:** filling water upward already means depositing (Fill the card). Using the same move for taking money out could confuse people. He decides by feel.
- **Both:** whole dollars, a tick every $5 and a firm stop with a stronger haptic at the most; tilt moves the surface but never the amount; the $3.00 fee and "You'll receive" update live; under $3.01 the button stays off with the reason; a slider for VoiceOver with the same steps; reduced motion keeps the drag without the slosh.

**3. The three cuts, and what replaces them (mine, for him to overrule):**
- **askwritten cut:** no text types itself. "Ask Kayla to raise it" sends Kayla one private request with one tap (Apple Screen Time's ask), the row says "Asked · Kayla will see it", and she approves with the hold glass he already has. Nothing goes in the chat.
- **limitline cut:** no bar or "$32 of $50 left" on the card. If a limit is on, it's one plain row in Pool settings, and the decline still says why.
- **nextplan cut:** no "Next plan" Pool appears on Home. **This leaves a question to put to him, `KEPT`:** where does money you keep wait? Proposed: it stays as your share in the ended Pool, which moves to a quiet "Ended" row under Home's stack ("Cabin weekend · $85 yours"); starting or joining a Pool offers "Bring your $85", free. Withdraw any time. The choice screen's line becomes "If you don't choose, your $85 stays here. Withdraw it any time." Check with Fluz that a balance can move between Pools with no withdrawal (add it to `FLUZ-SANDBOX.md`).

**4. Kept as they are, not rated again:** DECLINE's design, LEAVE, RETURNED, ENDING option 1 (the water drains), Freeze with the ice, totaldrop. Remove ENDING 2 and 3, LIMITS 2 and Lock from the build.

## Part 3 · You and the states
- **You and settings:** the page he locked (Droplets and the path) plus a familiar iOS settings list: your details, linked banks, cards, notifications, privacy, Message the founder, sign out, and **delete account inside the app** (Apple requires it): what happens to your shares first, then the confirm. No dead ends when money is still in a Pool.
- **Notifications:** what each one says and what it opens, grouped by Pool; the settings (per Pool, and money alerts that can't be turned off). Never a push to spend or deposit to keep a streak.
- **Empty, loading and error:** Moments' "You're all caught up", an empty inbox, an empty Discover, no connection, a bank link that broke, a payment still waiting. Loading keeps the screen's shape and the water still, with no spinners on their own. Every error says what happened, whether the money is safe, and one thing to do.
- Keep options to where structure really differs (at most two picks in this part).

## Limits on the round
At most 8 things to rate and 3 keep-or-cuts, 10 minutes. If Part 3 pushes it past that, ship Parts 1 and 2 as R20b and Part 3 as R20c.

## Checks
- Targeted checks while building, the full suite once at the end. `LOCKED.json` enforced, the sums check, 844 and 664 stills, plus the wide layout at 1440×900 and 1280×720 and Safari's engine (Playwright WebKit).
- Three blind judges, once, on the new screens and the Mac layout.
- **A real iPhone:** BrowserStack answered "Automate testing time expired" on 29 Dec. Try once; if it's still out, use Playwright WebKit and say plainly that no real iPhone saw it. Tilt permission can't be proven there anyway (its taps aren't real taps); on R20a it was never confirmed on his phone, so ask him whether the water tilted.
