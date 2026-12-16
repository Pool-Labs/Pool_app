# Round 18 · references (Mobbin, iOS, 16 Dec 2026)

Familiar patterns come from these shipped screens (Mobbin, iOS). Name each where it is used in `r18.js` / `r18.css` comments. Take the structure and the behaviour, never the look: no emoji, no dark screens, no app colours.

## Where messages live (the three options)
- **Instagram's inbox today**: the inbox is a tab in the middle of its tab bar (paper plane), with a search field, a notes row and the list: [fba1f228](https://mobbin.com/screens/fba1f228-8fa3-4f60-841f-edfa1bc721ef), [fa4f02d4](https://mobbin.com/screens/fa4f02d4-4b05-4946-b2f7-e97917272634). This is the evidence behind the recommendation: Instagram left the top-right inbox behind.
- **Instagram's message requests**: people you don't follow land in Requests, their own list: [d477bd3c](https://mobbin.com/screens/d477bd3c-2dc5-44f2-8191-3e0a1379886b). Take: the Requests row, Accept or Delete inside the thread.
- **WhatsApp Chats**: one list of people and groups, newest first, the time at the right, an unread mark under it, the compose button at the top: [fd4810a9](https://mobbin.com/screens/fd4810a9-992e-4c66-8882-62dc5bd0471a), [c0ce8cdc](https://mobbin.com/screens/c0ce8cdc-8226-4668-a9b6-9df4c9de9629). Take: one list for Pools and people (options 2 and 3). Leave: filter chips, the green, the camera button.
- Option 1 maps the classic Instagram home feed (inbox at the feed's top right) onto Moments, Pool's feed.

## Starting a DM and a new chat
- **Instagram's new message**: "To:" with the person, the empty thread, "Say hi with a sticker!" over four stickers: [f82185a1](https://mobbin.com/screens/f82185a1-c708-446b-a085-01288e806fb3). Take: the To field, the empty state's sticker hello (Pool's sticker pill), the composer.
- **Instagram's new group chat** flow: an optional name, search, "Create group with a link · Anyone with the link can join", suggested people with round checks, the chosen faces at the top, then the chat with "Invite link · Add people": [flow bd63ad6a](https://mobbin.com/flows/bd63ad6a-83fc-4ccc-af4b-64ae630ea3ab). Take: the link row first, round checks at the right, the invite row in the new chat.
- **XChat's new chat**: a sheet with search, then the empty thread: [flow 3c481bf6](https://mobbin.com/flows/3c481bf6-0865-47a9-9cc9-c5bf6025bfe4). Take: New message as a sheet.
- iMessage's + drawer (system, not on Mobbin) holds Apple Cash: the money path of a conversation lives behind its +. Take: the DM's + with "Start a Pool with Nia".

## Making a Pool (name, photo, colour, goal)
- **Monzo's Create Pot**: the image on top, then Name and Goal as rows; the image picker as a choice between Camera Roll and Monzo's gallery: [flow ba5aef17](https://mobbin.com/flows/ba5aef17-851c-4d20-ad21-681387521e81). Take: the cover as the hero, rows for Cover photo and Goal, "Your photos" or examples. Leave: round-ups, locking, the boxed form.
- **N26 Spaces (group expenses)**: what it's for, contacts, then the space: [flow 10f0ca34](https://mobbin.com/flows/10f0ca34-e2c6-4a2d-9eb8-e0073c324a28). Leave: the card-style option tiles.
- **Base's group chat**: people first, then name and image, then the empty chat with "Let's get this group situated!": [flow 050b0cea](https://mobbin.com/flows/050b0cea-9a45-4475-bfca-dccad4a62643). Take: the short empty-state welcome. Leave: people before the name (Pool names first, so the card exists from the first screen).
- Cash App's amount entry (the locked R9 Amount screen) for the goal keypad.
- Apple Wallet adding a card: the new card drops into the stack (system). Take: the card gliding into the front slot.

## Accepting an invite
- **Luma**: the invitation as a sheet over the event, the host's face, "X invited you", Accept and Decline: [9d434fbd](https://mobbin.com/screens/9d434fbd-38f6-4f9c-ac2c-09cb0d4e3b25). Take: a sheet, the inviter's face first, one main action and a quiet second.
- **Discord**: "You've been invited to join" with the server, members, Accept Invite and No Thanks: [55a39393](https://mobbin.com/screens/55a39393-73bf-42be-ac47-46bd3b5a0a29). Leave: the dark card, the counts.
- **GroupMe's Join group**: the cover, the name, members and place, one Join button: [3009b756](https://mobbin.com/screens/3009b756-017f-46ce-8c53-98691f239ef7). Leave: the dark screen, the icon tiles.
- **ChatGPT's group invite** ("Join group chat · Ignore"), then the chat with "Sam joined the group chat.": [flow 1a28bfb0](https://mobbin.com/flows/1a28bfb0-325a-4370-a74c-b4612a07c57b). Take: the centred system line when someone joins.
- iMessage rich links (system): an Open Graph image with the title and domain under it. Take: the link bubble and the real OG tags on `/r18/j/`.
