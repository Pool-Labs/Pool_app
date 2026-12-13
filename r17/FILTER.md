# Round 17 · addendum 17e · a better filter for Discover (13 Dec, his note)

His note (16:20): "for the filter cut, we would want to have one, just not in that way, or like a better way. And then we need something a bit custom as well, because sometimes there's other options."

So: the "All vibes" pull-down stays cut, but Discover gets a filter again. Build **three options** in `r17/` as **17e**, switchable in the review panel (`&flt=1|2|3`, default 1). Each one is a different idea, not a reskin, and **each includes a custom choice**: the person types their own interest ("pickleball", "karaoke", "run club"), and it becomes a real filter they can keep. Change only Discover. Everything in LOCK.md still holds. Use existing parts and DESIGN.md tokens. Name the shipped app each one borrows from (Mobbin) in REFS.md.

## Shared for all three
- **For you** is the default: plans matched to what you're into (example interests: Sports, Food, Music). Interests are the person's own; onboarding (R19) will set them first.
- **More example open Pools**, so filters have something to show: 9–10 in all, reusing the photos you have (court, trail, openmic, games, study, hotpot, and crops of the moments photos where they fit), each with one or two interests. Keep "repeat or once" on each.
- **Applying a filter**: the radar answers with one ripple from you (the locked ripple); pins that don't match sink and fade (160ms, down 6pt, like going under water), and matching ones rise in. The list follows, and the count in "This week near you" updates. Tick on change.
- **Custom with no match yet**: never a dead end, and never a hard no. "Nothing for karaoke nearby yet. Be the first?" (14 ink 2), with a quiet "Start a karaoke Pool" that opens the existing start screen with the name filled in. A custom interest is kept on the person's list (example).
- Sizes, colours and controls from DESIGN.md. Controls may look like pills (they are controls), but no decorative chips. Nothing under 13, targets ≥ 44, one sun button at most (none needed here).

## Option 1 · Interest row (Google Maps / Airbnb categories)
- One row under the subtitle, above the radar: **For you** (selected by default), then Sports, Food, Music, Outdoors, Games, Study, and last **"+ Add your own"**. Pills are 36 tall, 14 body-strong, white with the hairline-soft shadow, and ink fill with white text when selected. One selection at a time.
- The row scrolls sideways (the familiar Google Maps row) with the page's 20pt inset and an edge fade on the right, so it's obvious there's more.
- "+ Add your own" opens a small sheet with a text field ("What are you into?") and three suggestions under it (pickleball, run club, karaoke). Done adds it as a pill right after For you, selected.

## Option 2 · One search that understands anything (Airbnb "Where to?" / Apple Maps search)
- A search field at the top of Discover (48 tall, radius full, white, hairline-soft shadow, magnifier glyph): placeholder "Find a plan: pickup, karaoke, study…". Under it the radar shows For you until you search.
- Tapping it opens the familiar search state (the field moves up, the keyboard comes in): **Your interests** as a short list of rows (one tap each), **Popular near you** (three rows), and recent searches. Typing filters live: the radar and the list narrow as you type, and words that match are bold in the list.
- Custom is native: anything typed is a search. "Save as an interest" appears as the last row when what you typed isn't one of your interests yet.

## Option 3 · Set it on you (Cash App personalisation, Spotify's pick-your-artists)
- No control row. Under the radar, one quiet line: **"For you · Sports, Food, Music"** (14 ink 2) with **"Edit"** (14 body-strong ink) at its right. Tapping your face in the radar centre does the same.
- Edit opens a sheet "What are you into?": the interests as a grid of large tappable tiles (2 columns, a photo or icon-free colour tile each, a check when on), then **"+ Add your own"** as the last tile (a text field). Done closes it, and the radar ripples to the new set.
- To look beyond your interests, the line's "For you" toggles to **"Everything"** (tap the words; a quiet switch).

## Review panel and checks
- `V = '?v=17e'`. The panel opens on **The filter**: the three options as phone previews (Yes/No, 1–10, note each), plus a clip of each one choosing a filter and adding a custom one (karaoke, which shows the empty state; pickleball, which has a match). Then Before (17d, no filter) | After for whichever option is open. Keep the lock's earlier sections below it.
- `tools/judge.py`: stills for each option (closed, filtering, custom sheet, custom empty state), clips, checks (sizes, contrast, targets, banned words, no emoji, the 390×664 view with the keyboard state for option 2), all passing. STRUCTURE.md gets a **17e · the filter** section at the top. Commit (don't push). Reply under 150 words.
