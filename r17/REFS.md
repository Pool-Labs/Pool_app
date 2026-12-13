# Round 17 · references (Mobbin, iOS, 12 Dec 2026)

Familiar patterns come from these shipped screens (Mobbin `search_screens`, iOS, limit 4, standard mode). Each is named in `r17.js` / `r17.css` comments where it is used. Take the structure and the behaviour, never the look: no emoji (reactions are Pool's stickers), no dark screens, no app colours.

## Messages-style tapback (long-press a money row)
- Instagram DM: a long-press lifts the message, the reaction row floats above it in a white pill, the action menu below: [d0d7bc4b](https://mobbin.com/screens/d0d7bc4b-4d39-426d-b517-6db337dce599)
- WhatsApp: the same row of reactions above the bubble, a "+" at its end: [4ec6e62a](https://mobbin.com/screens/4ec6e62a-70da-4ba8-9105-3e9101684697)
- Messenger: the reaction pill above the bubble, the menu under it: [d5f6630c](https://mobbin.com/screens/d5f6630c-68d3-4b83-8cc5-9697cee7210b)
- Take: a white pill (float shadow, radius full) right above the held row, one tap picks; a tap outside closes. Leave: the action menu under it (nothing to do with a money moment but react), the emoji (Pool's sticker set instead; no "make" in the pill, as Messages' six tapbacks have none).

## Instagram profile grid (a friend's page, Moments together)
- A profile's posts as a 3-column grid, thin gaps, square crops: [effb2924](https://mobbin.com/screens/effb2924-aca3-47bd-992e-87233f99bc10), [e576fee0](https://mobbin.com/screens/e576fee0-de2b-4c4e-bf23-c4ddccf5ed95)
- A place's grid under its header: [fec8e98f](https://mobbin.com/screens/fec8e98f-fc54-4957-952e-eb6746023972)
- Take: 3 columns, 4pt gaps, square crops (radius 12 is ours, from DESIGN.md). Leave: counts (posts, followers), the tab strip, highlights.

## Instagram home feed with the stories row (the faces row, double-tap)
- The stories row above the feed, rings on unseen ones: [f8fa1b7f](https://mobbin.com/screens/f8fa1b7f-ff05-44e7-9377-221f011514c3), [f86e6a88](https://mobbin.com/screens/f86e6a88-f412-4715-941d-c59eee5ffcdf)
- A post: the header row (avatar, name, place), the photo, the caption under it: [feeb443c](https://mobbin.com/screens/feeb443c-7840-4025-81a7-848fa0b828a2), [f64b5021](https://mobbin.com/screens/f64b5021-945a-4700-b715-df2e60ed0789)
- Take: faces newest first with a ring while new (2.5pt sky, ours), none once seen; the caption under the photo; double-tap the photo to react (done as a Pool sticker). Leave: the gradient ring, counts, the like/comment/share row.

## BeReal or Locket feed (friends only, photo-first)
- Locket's weekly highlights as a square grid, and a photo with a caption field under it: [ec943fef](https://mobbin.com/screens/ec943fef-db58-443c-9af0-09dd77d0b47c), [e5fd8fb0](https://mobbin.com/screens/e5fd8fb0-de86-4d06-b087-8a91dee20742), [cfede557](https://mobbin.com/screens/cfede557-6ade-4aa1-9053-cf2417e64121)
- Take: only friends, photos as the big objects, one continuous feed. Leave: the dark screens.

## Partiful or Luma event page with Join (an open Pool)
- Luma event: the cover, title, date and place, spots left, one Register button: [fc225571](https://mobbin.com/screens/fc225571-3761-4e53-96d8-ae3ad2d5ecd0); waitlist form ending in one button: [fbac8eac](https://mobbin.com/screens/fbac8eac-b349-45f8-bac4-18fb28ee7df6)
- Partiful: host row, place, "5/5 spots left", guest approval: [f67fc557](https://mobbin.com/screens/f67fc557-6c59-4816-8e64-0c6ad11342c7); Add to calendar after you're in: [f5ba6d0e](https://mobbin.com/screens/f5ba6d0e-eb17-49ae-8063-66a725ced089)
- Take: the order (photo, title, when, where, who's going, host, one action low), "spots left", host approval said up front, Add to calendar once you're in. Leave: chips, the boxed icon tiles, ticketing, the RSVP emoji.

## Find My or Snap Map nearby (the light radar)
- Instagram's map: you as a face with a white ring at the centre: [567fef6d](https://mobbin.com/screens/567fef6d-91be-45d4-9551-7608580b91c3)
- Snap Map: friends and places as round pins with names: [fcf39c09](https://mobbin.com/screens/fcf39c09-41bc-4a0d-9630-44bcb448a0b4); Rodeo: places as round pins with labels, a filter row: [990a7f50](https://mobbin.com/screens/990a7f50-f867-498b-bd84-9557125ec1e9)
- Take: you in the middle as your face, places as round photo pins with one-line names. Leave: the street map itself (the radar is Pool's water, not a map), dark map styles, chips.

## The pull-down menu (one filter)
- Expedia: an iOS-native pull-down from a button, white, rows with hairlines, a check on the chosen one: [761e1d1c](https://mobbin.com/screens/761e1d1c-5269-4268-8a4b-b208b8f4c40b)
- Take: the native menu anchored to its button, radius 12, the float shadow, rows 44, one check. Leave: sort sheets (IKEA e43fd66b, Insight Timer a3b84833) for a filter this small.

## Also familiar, no screen needed
- Pull to refresh with the iOS spinner (eight spokes), swipe-back from the left edge, "‹ Moments" back text: iOS system behaviour.
