# R13b brief: the pool page, redone (8 Dec 2026)

Read first: the `anthropic-skills:pool-taste` skill (load it with the Skill tool; it is the rubric and wins over every other guide), `r13/STRUCTURE.md`, and his ratings below. Also use `anthropic-skills:impeccable` and `anthropic-skills:design-taste-frontend` as anti-slop checklists.

## His R13 ratings (8 Dec, verbatim)
- OPT-A no 5 "just leave the liquid and remove the faces and everything else and make the liquid physically more liquid"
- OPT-B no 6 "keep the liquid, the drop from someone that adds funds, the press to approve but remove the add and drippy buttons. Drippy has a button on the bar that pops up when pressed and we dont want to hammer the users with add money add add."
- OPT-C no 5 "might be too much i fell like. Also somewhat ai sloppy"
- Earlier (7 Dec): all three "sloppy, AI-like and generic".
- KEEPCUT floats=cut cannon=cut thumb=cut drop=keep pull=cut dbtn=keep dfloat=cut dpill=cut hold=keep words=cut throw=keep
- His ask: "make the stickers and all other elements match my taste and references and not poorly designed AI slop".

## What the page keeps (nothing else)
1. **The liquid**, the pool's own colour, and **more physically liquid**: inertia when the phone tilts (it lags, overshoots, settles), waves that travel and reflect off the walls, volume that stays constant, a drop that makes a crater, a small rebound jet and a few droplets that fall back and ripple. Flat, two colours only (background + liquid; a thin lighter surface line is allowed). No glow, no gradient wash, no fake 3D.
2. **A friend's add = a drop falls from their face** (their avatar on their moment in the chat) into the liquid; the level rises, the balance counts up. A friend's spend lowers the level quietly.
3. **Drippy = the button in the message bar** (Chat 1). Pressed, its asks pop up above the bar. No floating Drippy, no Drippy pill.
4. **Hold to approve** (Drippy wants to pay a $60 deposit from the pool's card; it needs approvals): press and hold until it fills with the liquid; others approve live; the level drops by $60.
5. **Throw a sticker** onto a photo moment: it flies, bounces off the photo's edges and sticks. **New sticker set**: the word stickers are cut. Make stickers he'd expect from a shipped top app (Apple Messages stickers, Locket, BeReal RealMojis, Partiful): find references on Mobbin (`mcp__Mobbin__search_screens`), pick a direction that fits Pool (its own flat glossy shapes, the website's colours, maybe faces), and label the reference you borrowed from.
6. **Adding money is quiet**: one way in, the composer's +. No big Add button anywhere on the page ("don't hammer users with add money").

Cut: faces floating on the water, rings rows in the header, the cannonball, Add in the water, Drippy floating or as a pill, the pull-down waterline, word stickers, ink outlines on UI chrome, flat red slabs with hard edges, boxed approval cards, chips.

## The one open question → two options
Where the liquid lives. Build both, everything else identical:
- **Option 1 · Water on top**: the header holds the name, plan, balance and the liquid under them.
- **Option 2 · Water at the bottom**: the liquid sits low on the page by the message bar (no Add or Drippy inside it); the drop falls the length of the chat.

## Quality bar
- The chat itself must look finished, premium and calm (it was left stock in R13): bubbles, moments, Drippy's vote, the composer, the asks pop-up, the approval. Study real chats on Mobbin first (Apple Messages, Partiful, Cash App, Telegram, Locket) and label what you borrowed.
- Light only. Website type (Fraunces 900 soft/wonky, Titan One for Pool, money and the card, Figtree for text) and colours (ink #172B47, sky #86CBEB/#A9E4FF/#DDF4FF, sun #FFD83A, glossy red #D93042 → #A3101F). The pool's colour only inside the pool.
- Every hard rule in pool-taste passes (no "split", "owes", "instant(ly)", "crew", "fronting", "chasing"; Pool capital P; no interest; examples labelled).
- Three blind judges will score screenshots and clips against pool-taste with its calibration (subtract about 2 unless it would look shipped by Apple, Cash App or Spotify). Target: every judge at 8.5 or higher after calibration.

## Build
- `r13b/` = copy of `r13/` (keep Home, Fill the card and the landing as they are). `?opt=1|2`. Deep links: `&r13=friend|spend|drippy|approve|stickers`. Keep `R12.kit` for the liquid but improve the engine (in `r13b/` only).
- No local server: render with Playwright routes (see `/home/claude/tools/shot.py`, `frames.py`, `clips.py`). Check at 390x844 and with gestures (drop, hold, throw).
- Commit on branch `app-prototypes`; do not push or deploy.
