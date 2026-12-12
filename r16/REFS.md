# Round 16 · references (Mobbin, 12 Dec 2026)

Familiar patterns come from these shipped screens. Name the source in code comments and STRUCTURE.md. Take the structure and the behaviour, never the look (no flames, no 3D buttons, no dark awards, no emoji).

## Duolingo: the streak
- Streak screen, calendar with practised days as a band, "Freezes used" count, next milestone, streak goal bar: [801382ea](https://mobbin.com/screens/801382ea-9bcc-4fd6-b461-a14b36161486), [736a41b0](https://mobbin.com/screens/736a41b0-0984-4010-b7da-33a2c922d0b9), milestone tooltip [b7578a37](https://mobbin.com/screens/b7578a37-b5f0-4921-a9c2-3b42bad94eb9)
- Streak extended, the week as seven circles with today's check landing: [84ec5a7b](https://mobbin.com/screens/84ec5a7b-37ce-4c38-808d-7c3c91c3c0aa)
- At risk: "Less than 3 hours to extend your 5 day streak", one action "Extend streak": [1755644a](https://mobbin.com/screens/1755644a-3b98-4a8e-906f-0ef606e166eb)
- **Streak freeze**: the frozen day shows as ice on the calendar and the whole streak screen turns ice blue: [1755644a](https://mobbin.com/screens/1755644a-3b98-4a8e-906f-0ef606e166eb). The sheet after a miss: "You protected your 5 day streak with a Streak Freeze", the used freeze beside an empty slot: [3b18d128](https://mobbin.com/screens/3b18d128-382c-4604-9f98-214c7d239779). Pool never sells a freeze (Duolingo's Refill / Shop [102ada31](https://mobbin.com/screens/102ada31-f18d-4fc0-a66c-73f41d7c3993) is the gem-bought version: not ours).
- Streak rewards as plain rows (new app icon, milestone chest, locked): [64e6436a](https://mobbin.com/screens/64e6436a-7982-437f-862b-62748636aa0e)

## Duolingo: the path
- A single winding path of round nodes, the current one ringed with a progress arc, the next ones grey, a chest node for a reward, the unit header pinned: [a13f2a69](https://mobbin.com/screens/a13f2a69-17ab-48d1-b6bd-9b64b5cd426e), [2656db04](https://mobbin.com/screens/2656db04-1eb5-4568-9e7d-132256423855), [6d3327c2](https://mobbin.com/screens/6d3327c2-0111-405c-a5db-9ff4f163f077), [56f6a8cb](https://mobbin.com/screens/56f6a8cb-cd70-4bec-aab7-96ccbd976fdc)
- Take: one path, you are here, the next reward visible a few steps ahead. Leave: 3D toy buttons, characters on the path (toy-like: he cut Game world and Toybox).

## Apple Fitness: awards
- Awards page, sections, "Go For It" (awards you're close to, each with a thin progress bar and "0 of 100"): [dbab3f9b](https://mobbin.com/screens/dbab3f9b-f1c4-4cf7-9bf2-94a8b411e86a), [385c1711](https://mobbin.com/screens/385c1711-6119-4b91-8ec2-50851648825a)
- Unearned awards as outlines with "how to earn" under them, "New categories of awards will appear here when they're available to you": [eb8d00f1](https://mobbin.com/screens/eb8d00f1-bbea-4139-bece-dfbb6a275581)
- One award, big, with what you did and "Your current streak is 1 week": [ef801eab](https://mobbin.com/screens/ef801eab-0b55-4042-8763-0f980714b094); awards row with "Current streak · 1 week": [fcd6e073](https://mobbin.com/screens/fcd6e073-c5ca-45cc-8675-76df62ea711e)
- Take: a visible set where the ones you don't have yet are quiet outlines; a weekly streak; "close to earning". Leave: the dark screens and metal medals.

## Snapchat: streaks
- Mobbin has no screen of Snapchat's streak (searched three ways, 12 Dec); the pattern is public and well known: a count with a mark beside a friend's name in the chat list, grows once both of you snap every day, an hourglass when it's about to end, and "Restore" after it breaks.
- Take: the streak lives beside the name, in the list you already look at; a quiet warning before it ends. Leave: the emoji.

## Haptics on iPhone Safari (the iOS 18 switch trick)
- Safari 18 added haptic feedback for `<input type=checkbox switch>` on iOS ([Safari 18 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-18-release-notes), Forms). Clicking a hidden `<label>` around that switch from script makes the tick (the `ios-haptics` / WebHaptics trick). `R12.kit.tick()` already does this, with `navigator.vibrate` on Android.
- **Limit:** the `ios-haptics` README and the iOS Haptics Tester say programmatic haptics work on iOS 17.4 to 26.4 and Apple closed them in iOS 26.5 (May 2026). A real tap on a real switch still ticks. One system tick, no intensity control: the build-up is made of spacing (faster ticks) and doubles, not strength.
- WebKit bug 285120 asks that the haptic require user activation: fire ticks from inside the drag's pointer handlers where possible, not from timers.
