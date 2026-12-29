# Round 20a · what was built (29 Dec)

Built on the R19 final: everything under `r20/` is R19's prototype as it is, with R19's switches pinned to his picks (OB 3, art pool, inv 2, empty Home 1). `r20.js` and `r20.css` sit on top of it. Every name, photo, place, bank and amount is an example, and the screens say so.

## The example
Cabin weekend, organized by Kayla, 6 of you (Kayla, Jordan who is "you", Owen, Tess, Jules, Nia). $480 was deposited and $140 spent, so $340 is left. The deposits were Kayla $120, you $120 ($70, then $50 yesterday), Owen $96, Tess $72, Jules $48 and Nia $24: each a multiple of $24, so every share of the $340 is whole dollars ($85, $85, $68, $51, $34, $17). The spends were Shell $52 (Kayla), Costco $70 (Tess) and Blue Bottle $18 (you). You deposited 25%, so your share is $85. Each card can spend $50 a week, and you've spent $18 of it this week, so $32 is left. Your bank is Example Bank •• 4321 (R19's linked bank). A withdrawal costs $3.00.

`&as=kayla` shows the same Pool on Kayla's phone, the organizer's screens. The prototype's viewer is always "you", so on her phone the two people swap. Both deposited $120, so every number stays the same.

## Deep links (all on `/r20/?s=pool&p=cabin&…`)
| | Link | What it shows |
|---|---|---|
| Pool settings | `r20=settings` (`&as=kayla` for the organizer) | It also opens from a tap on the Pool's name in the header (the name has a small chevron) |
| 1 · LIMITS | `as=kayla&r20=spending&lim=1` / `&lim=2` | Spending: one rule (option 1) or each person's card (option 2) |
| | `as=kayla&r20=spendkeys` · `as=kayla&r20=spendcard&lim=2` | The keypad with A week or Each purchase · Tess's card |
| | `r20=spendset` · `r20=card` | Jordan's side: the chat line "Kayla set cards to $50 a week" · the read-only line on the card |
| | `/r20/?s=new&step=4` | New Pool's How money works, with the new optional "Spending limit" row |
| 2 · DECLINE | `r20=decline&why=limit\|funds\|place\|frozen\|pending` (`&open=1` skips the Lock Screen) | The private notification, then the card screen with one row and one action |
| | `r20=ask` · `as=kayla&r20=approve` | The ask written into the chat · Kayla's hold-to-raise glass |
| 3 · SHARE | `r20=share` · `r20=shareinfo` · `r20=withdraw&amt=60` · `r20=wconfirm` | Your share and Withdraw (keypad, confirm, Face ID, done, the total and water drop) |
| 4 · LEAVE | `r20=leave` · `as=kayla&r20=leave` | Leave Cabin weekend? · the organizer hands it on first |
| 5 · ENDING | `as=kayla&r20=end` · `r20=ending&end=1\|2\|3` · `r20=recap&end=…` · `r20=nextplan` | Kayla ends it · the notification and the recap (1 drains, 2 story pages, 3 a pile) · Next plan on Home |
| 6 · RETURNED | `r20=returned` (`&open=1`) · `as=kayla&r20=retgroup` | The private notification and the paused card · the group's total correcting itself |
| 7 · CARD | `r20=card&lock=freeze\|lock` · `/r20/?new=1&path=invited&s=pool&p=cabin&first=1&trust=check` | The card screen (Freeze or Lock) · "Your card is ready" with one job |
| Keep or cut | `loop=totaldrop` · `loop=askwritten` · `loop=limitline` · `/r20/?s=home&loop=nextplan` | Each piece plays by itself, over and over |

## The rating link
`/rate/` is the Home Screen web app "Pool test". It has a manifest, `apple-mobile-web-app-capable`, the website's app icon as it is, and the sky status bar. It reads `rate/current.json`, which points to `r20/rate.json`, so the same link always opens the latest round. `vercel.json` sends no-cache for `/rate/*` and every `rate.json`.
- The start screen shows the round, "7 things, then 4 quick keep-or-cuts · about 12 minutes", the list and one sun. Safari shows a one-time line about Add to Home Screen. When he comes back, the sun reads Continue.
- **Each item runs inside the real prototype page** (`rate/live.js`, active only with `?rate=<n>`), at full size and live. The page is the prototype itself and not a frame around it, so the motion permission, the tilt and the haptic switch behave exactly as on its own link.
- **The rating's controls are one row at the top** (his device check, then judge pass 1). While rating, the prototype's top inset (`--k-safe-t`) grows by 48pt, so nothing of it ever sits under them. The row holds: the i (opens the sheet), the pill ("3 of 7 · Rate", or "Quick 2 of 4 · Keep or cut"), a pick's options as numbered dots (tap one and the live screen swaps in place), the screens (a two-segment control, or a "Screen ▾" menu when there are more than two or they don't fit), "Before" (held) where something he rated changed, and "Turn on tilt" (a white chip) until the phone allows motion.
- **The motion permission** is asked synchronously in the Start tap, the first thing it does, on the top-level page. The page leaves only once he has answered. If the phone didn't count that tap, the first tap on the live screen asks again, and "Turn on tilt" asks directly. Once it's granted, the page feeds R12's tilt itself. `?diag=1` shows a readout of the permission, the motion events, the tilt in the prototype and the haptic switch's toggles.
- **The sheet:** the count, the item's name, what to try (one line), Which one? (picks, preset to the option on screen), Ship it? Yes / No, How good, 1 to 10 (two rows of five, every button 44pt or more), a note that grows, and Back and Next. It fits one screen with the live screen above it.
- **A keep-or-cut** docks as a short bar with its name, Keep and Cut. The prototype's bottom inset grows by the bar's height, so the piece stays in view.
- Keep or cut has two big buttons, and a tap saves and moves on. The end screen lists his answers (tap one to change it, and the list scrolls clear of the dock), then "Copy my ratings" in his format (`LIMITS 2 yes 8 "note"`, `KEEPCUT totaldrop=keep`) and "Paste it in our chat".
- `LOCKED.json` (made by `r20/tools/locked.py`) lists every RATE and KEEPS id from the r11 to r19 switchers, with his answers where they're recorded. `r20/tools/judge.py checks` fails the round if `rate.json` asks a locked id or a locked piece again.

## Files
`r20/r20.js`, `r20/r20.css`, `r20/rate.json`, `r20/rate/before-*.webp` (R19's screens for "Show what changed"), `r20/img/pool-icon-180.png` (the website's icon, for the notifications). Small edits: `r20/r18.js` (the Spending limit row in How money works), `r20/r19.js` (pinned switches, the URL keep-list, and "Your card is ready" without Show card details). `rate/` and `vercel.json` sit at the repo root. `r20/tools/judge.py` holds the stills, clips, checks and the rating link's test. The rating test also loads every item and state at 844 and 664, checks the strip's buttons against every visible button of the prototype, and checks that every sheet fits.
