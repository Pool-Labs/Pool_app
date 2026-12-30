# Round 20d · what was built (30 Dec)

R20c's prototype with his picks pinned. New: `r20d.js`, `r20d.css`. Small hooks in `r20c.js` (`C20.note`, `C20.lockGo`, one more example notification: Spring trip). `rate/live.js` got one button: play it again (`"replay": true` on an item). Names, contacts, photos, places and amounts are examples.

**One idea under START:** the answers to "What do you share money for?" (`R19.U.share`) fill every tab, so a new person's app is one app on the same day. One answer, one row in `ANS` (`r20d.js`): the question, two photos, one example moment, one message, one hangout.

## Deep links (`/r20d/?…`; a new person is `new=1&s=home&picks=trips,nights`)
| | Link |
|---|---|
| START 1 | `…&d=moments&start=1` · after picking: `&on=next` |
| START 2 | `…&d=moments&start=2` · the first real moment: `&on=next` |
| Messages | `…&d=inbox` (`&on=next`: one sent, one ready) |
| Discover | `…&d=discover` |
| OPENING | `s=home&d=open` · `&net=slow` · `&net=first` · `&net=before` |
| LIQUID | `s=home&c=lock` (press and hold Friday dinners or Spring trip; `&hold=spend` or `add` opens it) · `&live=1` |

## START
- **1 · Your photos start it.** Home's empty page again: sky, water at 65%, the sun in the same place. Three prints from their own answers, marked "Example photos". Choose photos is a real file input, so an iPhone opens its own picker (several at once, no permission). Up to six. They drop in with a splash; tap one, say who's in it (the iPhone's contact picker), and New Pool opens with the photo as its cover. The photos never leave the phone in the prototype.
- **2 · The feed is already there.** Two or three moments in the real layout. "Example" sits where the amount goes, so it never reads as money. The first real moment opens a slot at the top and pushes them down and out, for good.
- **Whichever he picks**, once a Pool exists Moments shows the first real moment and the examples never come back.
- **Messages:** the Pool team stays pinned. A ready message for each answer; pick who (contact picker) and it's a row with Send. Send opens the iPhone's message sheet, filled in. Nothing sends by itself.
- **Discover:** nobody nearby yet, so three hangouts to start. A tap fills in the form (plan, vibe, place, every Saturday, the time).
- **Honesty:** an example says Example, never names a friend, never counts in a badge, a streak, Droplets or a total. Contacts show initials, never a face that looks like a member.

## OPENING
The last thing you saw comes from the phone, with its age in the hint's place ("Updated 10 min ago") and its water resting. New numbers: the water wakes, Jules's $40 falls from his face into Friday dinners ($200 to $240), and his row slides into Just now. Over 3 seconds: "Slow connection. Still loading." First time on a phone: the sky, still water, "Getting your Pools", then the Pools rise out of the water. `&net=before` is the spinner we avoid.

## LIQUID: what iOS allows
| | Who draws it | Ours |
|---|---|---|
| The small card | iOS | Words, the icon, one picture: the photo with the Pool's water along its bottom edge |
| Press and hold | The app (a notification content extension) | The Pool's water over the photo. A spend: the water drops and uncovers the photo. A deposit: a drop falls from the friend's face and the water rises. Send a sticker, Open |
| A Live Activity | The app, but it only moves on an update (2 seconds at most) | Friday dinners tonight: a whole red card, the water steps up as people arrive, one button: I'm here |

## Photos still missing
Family, roommates and a real trip. Unsplash's connector was down again on 30 Dec, so those answers use the nearest we have (two friends in a park, two friends on a couch, a trail).
