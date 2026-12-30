# Round 20b · what was built (30 Dec)

R20a's prototype with his picks pinned and his cuts removed from the code (LIMITS 2, ENDING 2 and 3, Lock, the typed ask, the limit line, Next plan). The example is R20a's: Cabin weekend, $480 deposited, $340 left, your share $85.

## Deep links (`/r20b/?s=pool&p=cabin&…`)
| | Link |
|---|---|
| WATER | `r20=water&water=1` or `2` (`&amt=60`) · `r20=withdraw` comes through Your share · `r20=shareinfo` |
| KEPT | `r20=recap` · `r20=kept` (Pools with the row) · `r20=bring` (New Pool bringing $85) |
| NOLIMIT | `/r20b/?s=new&step=4` · `r20=firstdep` · `as=kayla&r20=settings` · `as=kayla&r20=spending` (`&limits=on`) |
| ASKED | `r20=decline&why=limit&open=1` · `as=kayla&r20=asked` (`approve` skips the Lock Screen) |

## The rating link
- `rate/desk.js`, `desk.css`: the Mac (900 by 560 and larger). The phones are same-origin frames with `&desk=1`; `rate/live.js` in them handles the pointer's tilt, drag to scroll and the keys. An item's own link opens the desk on a Mac.
- `rate/rate-core.js`: answers carry a time; `pack` and `unpack` move them in the hash (`#from=20b.z…`), only this round's ids and allowed values are read, the newer answer wins.
- `&peek=<id>`: a screen from the Screens tab, with only the way back.
- `r20b/tools/judge.py` (stills, checks, rate) · `screens.py` (the Screens tab's pictures) · `shots.py` (quick stills). The rate checks and screens.py need `python3 -m http.server 8765` at the root.
