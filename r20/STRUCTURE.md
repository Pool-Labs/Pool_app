# Round 20a · what was built (29 Dec)

Built on the R19 final: everything under `r20/` is R19's prototype as it is, with R19's switches pinned to his picks (OB 3, art pool, inv 2, empty Home 1). `r20.js` and `r20.css` sit on top of it. Every name, photo, place, bank and amount is an example, and the screens say so.

## The example
Cabin weekend, organised by Kayla, 6 of you (Kayla, Jordan who is "you", Owen, Tess, Jules, Nia). $480 was deposited and $140 spent, so $340 is left. The deposits were Kayla $120, you $120 ($70, then $50 yesterday), Owen $100, Tess $60, Jules $40 and Nia $40. The spends were Shell $52 (Kayla), Costco $70 (Tess) and Blue Bottle $18 (you). You deposited 25%, so your share is $85. Each card can spend $50 a week, and you've spent $18 of it this week, so $32 is left. Your bank is Example Bank •• 4321 (R19's linked bank). A withdrawal costs $3.00.

`&as=kayla` shows the same Pool on Kayla's phone, the organiser's screens. The prototype's viewer is always "you", so on her phone the two people swap. Both deposited $120, so every number stays the same.

## Deep links (all on `/r20/?s=pool&p=cabin&…`)
| | Link | What it shows |
|---|---|---|
| Pool settings | `r20=settings` (`&as=kayla` for the organiser) | It also opens from a tap on the Pool's name in the header (the name has a small chevron) |
| 1 · LIMITS | `as=kayla&r20=spending&lim=1` / `&lim=2` | Spending: one rule (option 1) or each person's card (option 2) |
| | `as=kayla&r20=spendkeys` · `as=kayla&r20=spendcard&lim=2` | The keypad with A week or Each purchase · Tess's card |
| | `r20=spendset` · `r20=card` | Jordan's side: the chat line "Kayla set cards to $50 a week" · the read-only line on the card |
| | `/r20/?s=new&step=4` | New Pool's How money works, with the new optional "Spending limit" row |
| 2 · DECLINE | `r20=decline&why=limit\|funds\|place\|frozen\|pending` (`&open=1` skips the Lock Screen) | The private notification, then the card screen with one row and one action |
| | `r20=ask` · `as=kayla&r20=approve` | The ask written into the chat · Kayla's hold-to-raise glass |
| 3 · SHARE | `r20=share` · `r20=shareinfo` · `r20=withdraw&amt=60` · `r20=wconfirm` | Your share and Withdraw (keypad, confirm, Face ID, done, the total and water drop) |
| 4 · LEAVE | `r20=leave` · `as=kayla&r20=leave` | Leave Cabin weekend? · the organiser hands it on first |
| 5 · ENDING | `as=kayla&r20=end` · `r20=ending&end=1\|2\|3` · `r20=recap&end=…` · `r20=nextplan` | Kayla ends it · the notification and the recap (1 drains, 2 story pages, 3 a pile) · Next plan on Home |
| 6 · RETURNED | `r20=returned` (`&open=1`) · `as=kayla&r20=retgroup` | The private notification and the paused card · the group's total correcting itself |
| 7 · CARD | `r20=card&lock=freeze\|lock` · `/r20/?new=1&path=invited&s=pool&p=cabin&first=1&trust=check` | The card screen (Freeze or Lock) · "Your card is ready" with one job |
| Keep or cut | `loop=totaldrop` · `loop=askwritten` · `loop=limitline` · `/r20/?s=home&loop=nextplan` | Each piece plays by itself, over and over |

## The rating link
`/rate/` is the Home Screen web app "Pool test". It has a manifest, `apple-mobile-web-app-capable`, the website's app icon as it is, and the sky status bar. It reads `rate/current.json`, which points to `r20/rate.json`, so the same link always opens the latest round. `vercel.json` sends no-cache for `/rate/*` and every `rate.json`.
- The start screen shows the round, "7 things, then 4 quick keep-or-cuts · about 12 minutes", the list and one sun. Safari shows a one-time line about Add to Home Screen. When he comes back, the sun reads Continue.
- **Each item runs inside the real prototype page** (`rate/live.js`, active only with `?rate=<n>`), at full size and live. A frosted pill at the bottom opens the rate sheet over the screen. The page is the prototype itself and not a frame around it, so the motion permission, the tilt and the haptic switch behave exactly as on its own link. While rating, `html.pr-live` raises the prototype's bottom safe area by 44pt, so the pill has its own strip and never covers a sun.
- A pick's 1 · 2 control swaps the live screen in place through `window.ROUND_RATE.swap`. A state control loads that state with the sheet open. "Show what changed" appears only on the states that change something he already rated (New Pool's step, the card screen, "Your card is ready"), and it shows R19's screen while held.
- Keep or cut has two big buttons, and a tap saves and moves on. The end screen lists his answers (tap one to change it), then "Copy my ratings" in his format (`LIMITS 2 yes 8 "note"`, `KEEPCUT totaldrop=keep`) and "Paste it in our chat".
- `LOCKED.json` (made by `r20/tools/locked.py`) lists every RATE and KEEPS id from the r11 to r19 switchers, with his answers where they're recorded. `r20/tools/judge.py checks` fails the round if `rate.json` asks a locked id or a locked piece again.

## Files
`r20/r20.js`, `r20/r20.css`, `r20/rate.json`, `r20/rate/before-*.webp` (R19's screens for "Show what changed"), `r20/img/pool-icon-180.png` (the website's icon, for the notifications). Small edits: `r20/r18.js` (the Spending limit row in How money works), `r20/r19.js` (pinned switches, the URL keep-list, and "Your card is ready" without Show card details). `rate/` and `vercel.json` sit at the repo root. `r20/tools/judge.py` holds the stills, clips, checks and the rating link's test.
