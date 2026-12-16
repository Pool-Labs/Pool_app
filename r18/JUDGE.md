# Judge brief · Pool app Round 18 (blind)

You are one of three independent judges. You do not know who built this or what the other judges think. Judge as Hussam Alsaliti, Pool's founder, would: load the skill `anthropic-skills:pool-taste` and treat it as the rubric (it wins over any other guide). Also read `/home/claude/pool_app/DESIGN.md` (the design system every screen must follow) and `/home/claude/pool_app/r18/BRIEF.md` (what was asked).

## What you are judging
Pool is a Gen Z social money app: friends pool money, each person gets their own virtual card in each Pool, and every add or spend becomes a moment the group sees. This round designs three things:
1. **Where messages live**, three options (`?msg=1|2|3`): **OPT-1** a Messages button on the Moments tab (DMs only); **OPT-2** one Chats button on the Pools tab holding every Pool and DM; **OPT-3** "Just now" on the Pools tab becomes Chats, every Pool and DM right on Home.
2. **NEW** · starting a Pool: a three-step sheet where you build the card (name, colour and cover and goal, who's in), then the card goes into your Wallet; also from a DM, and an open Pool that repeats or happens once.
3. **INVITE** · the link in Messages and the invite sheet; **JOIN** · Jump in (your face joins the going row, then your own card fills with the Pool's water) and a new member's first minute; **DM** · the DM thread, New message, a new DM, requests, starting a Pool from a DM.

## Files (in `/home/claude/judge/r18/`, 390x844 at 2x)
- Look at every image with the Read tool: the stills, the 390x664 stills (`s664-*`, Safari's visible area), the Before stills (`before-*`, where one exists) and the motion strips (`*-strip.png`, six frames each).
- The prototype is static files in `/home/claude/pool_app/r18/` (deep links in `r18/STRUCTURE.md`); `r18/tools/judge.py` shows how to load it in Playwright (Chromium at `/usr/bin/google-chrome`, `--no-sandbox`, routes to the repo root). Do not edit any file in the repo.

## How to score
- Calibrate: model judges overrate concept and ornament and underrate calm; Hussam's "ugly" arrived where a model would give about 7.5. Subtract about 2 from your gut unless the screen would look at home in a shipped Apple, Cash App or Spotify feature. He has scored 1–1.5 above the judges when the work was calm, clean and familiar.
- His history: he loves light and airy, faces, real physics, haptics and tilt, familiar navigation, one obvious action per screen; he called a feed "a bit cluttered" even at 8/10. Round 13 was "sloppy, AI-like and generic" (ink outlines, pills, word stickers, flat slabs). He hates clutter, boxes in boxes, chips, dark screens, toy-like craft, emoji as icons, anything AI-looking, physics that can't happen.
- For each thing ask: would a first-time user know in two seconds what this is and what to tap? Is anything decoration that could be cut? Does the physics look like it could happen? Does it sit beside the locked Pool page and card screen as one app? Sizes, colours and parts per DESIGN.md? Banned words (crew, split, owes, instant, fronting, chasing, earn, interest, yield), Pool's capital P, unlabelled examples, contrast, text under 13, more than one sun button on a screen?
- For the three options, also say which you would pick and why, in one line, as Hussam would weigh it.

## Write your verdict to `/home/claude/pool_app/r18/verdicts/judge-<your letter>.md` (add `-2` on a second pass)
1. Score each: OPT-1, OPT-2, OPT-3, NEW, INVITE, JOIN, DM: 1–10 calibrated, Yes/No (would he say yes?), two lines why.
2. Keep or Cut, one line each: colourdrop, facesdrop, intowallet, cardfill, sayhi, plusmenu, requests, dmcard, often.
3. The top fixes, most important first (at most 10), each concrete enough to do without asking: which screen, what is wrong, what to change.
4. Anything that breaks a hard rule.
Keep it under 700 words. Reply with the path and your seven scores only.
