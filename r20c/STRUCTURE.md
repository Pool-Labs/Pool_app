# Round 20c · what was built (30 Dec)

R20b's prototype with his picks pinned. New: `r20c.js`, `r20c.css`. Small hooks: `r16.js` (You's head), `r18.js` (`R18.page`), `r20.js` (`R20.kit`), `r12.js` and `r14.js` (`kit.water`, the water that rests). Names, places, banks, dates and amounts are examples.

**One idea under the states:** the water says how things are. It moves when Pool is live and rests when Pool is waiting (loading, offline).

## Deep links (`/r20c/?…`)
| | Link |
|---|---|
| YOU | `s=you&you=1` (a gear on You) · `s=you&you=2` (You is the list) |
| SETTINGS | `s=you&c=settings` · `money` · `cards` · `details` · `privacy` |
| DELETE | `s=you&c=delete` (`&have=clearing` or `none`) · `c=gone` |
| ALERTS | `s=home&c=lock` · `s=you&c=notif` |
| BLANK | `s=moments&c=nomoments` · `s=moments&c=noinbox` · `s=discover&c=nodiscover` |
| LOADING | `s=home&c=load` · `s=moments&c=load&on=moments` · `s=pool&p=fd&c=load&on=pool` (`&hold=1` stays, `&loop=1` repeats, `&slow=1`) |
| TROUBLE | `s=home&c=offline` · `s=you&c=bank` · `s=pool&p=cabin&c=pending` |
| Keep or cut | `s=pool&p=fd&c=still` · `s=moments&c=caught` |

## What each notification says and opens
Threaded by Pool (iOS thread id = the Pool). The title is the Pool or the person; the body is who did what. A tap opens the exact place, never Home.

| Title | Body | Opens | Setting |
|---|---|---|---|
| Friday dinners | Nia spent $86 on hot pot (with her photo) | that moment in the Pool | Pool: Everything, Just money |
| Friday dinners | Jules deposited $40 | that row in the Pool | Pool: Everything, Just money |
| Friday dinners | Drippy found 3 spots for Friday. Pick one. | the vote | Pool: Everything |
| Friday dinners | Tess: but somewhere new friday pls | that message | Pool: Everything |
| Friday dinners | A new look is ready. Anyone can open it. | the sealed look in the chat | New droplets |
| Nia | start a Pool for it? | the DM | Messages |
| Pickup basketball | Saturday at 10 am, Tower Grove. 7 going. | the hangout | Plans and reminders |
| Cabin weekend ended | Your $85 is in your Pool account. | Banks and Pool account | Always on |
| Declined at Trader Joe's · $64 | why, and who can fix it (R20a) | the card | Always on |
| Your $50 deposit came back | R20a's words | the card | Always on |
| Example Bank needs you to sign in | Deposits wait until you do. | the bank sheet | Always on |
| New sign-in to Pool | iPhone near St. Louis. Not you? | Privacy and security | Always on |

Never sent: anything asking someone to deposit or spend; a streak ending (that stays one quiet line in the Pool, R16); a friend's declined card.

## Deleting: the edges
- A deposit still clearing goes to the person's bank when it clears; they don't wait for it.
- A Pool they organize goes to another member, picked for them and changeable in place.
- Shares under the $3.00 fee stay with the Pool, said on the screen (not drawn).
- 30 days to come back by signing in. The withdrawal isn't reversed.

## Judges (one blind pass, three judges, before the fixes)
| | A | B | C |
|---|---|---|---|
| YOU | picks 1, 7.5 Yes (2: 6 No) | picks 1, 7.5 Yes (2: 6 No) | picks 1, 7.5 Yes (2: 6 No) |
| SETTINGS | 7.5 Yes | 7 Yes | 7.5 Yes |
| DELETE | 7 Yes | 6.5 Yes | 7 Yes |
| ALERTS | 7.5 Yes | 7 Yes | 7 Yes |
| BLANK | 7 Yes | 6.5 Yes | 6.5 Yes |
| LOADING | 6.5 Yes | 7 Yes | 6 No until fixed |
| TROUBLE | 7.5 Yes | 7 Yes | 7 Yes |
| stillwater | Keep, 6.5 | Cut, 5 | Cut, 5.5 |
| feedend | Keep, no drop | Keep, no drop | Keep, no drop |
| Mac page | 7.5 Yes | 7 Yes | 7 Yes |

**Fixed after:** the gear sits on You's title line and scrolls away with it; the withdrawal and leaving sheets lost a builder's note; the delete button no longer shows a second total ($370 against $367), its arrival date shows before the confirm, "Another $20" for a deposit still clearing, and "Your account is closed"; "Cabin weekend ended" instead of "use it or withdraw it"; Off says card and bank alerts still come; an empty inbox says "Message a friend" with one button; an empty radar has no mile labels; the loading line is centred and the skeleton's water is a pale curve; the bank's red line, a dimmed Withdraw and a toast at the top; "$75 is on hold at Shell" and "$34 came back"; offline says "Updated 2 min ago"; the page behind a sheet dims on every pushed page; the falling drop at the end of Moments is gone; resting water keeps a gentle curve instead of a flat slab; the Mac and phone hints match the screen that's showing.

**Not changed:** the Droplets page's two lines and "New droplet" (R16, locked); the $3.00 confirm's rows (R20b, locked); choosing who organizes next stays one tap away.
