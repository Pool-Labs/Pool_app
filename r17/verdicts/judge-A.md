# Round 17 · judge A

## 1 · Screens
- **MOM: 6.5 · Yes.** Calm and feed-like: the header row, the mini card and the caption under the photo. Emoji pills and word stickers are gone. The live drop is an 8pt bead that crosses "Kayla added", and the tapback tray covers the caption above. **Beats Before: clearly.**
- **FRIEND: 7 · Yes.** The cleanest screen, and it looks like Apple's own. Three tiles leave a blank lower third, two footnotes are stacked, and "7  weeks" has a double gap. **Beats Before: yes.**
- **DX: 6 · Yes.** Light, and the water radar is the right hero, but it's busy. Seven named pins, rings through "Card game night" and "Finals study session", crowded "0.5 mi / 1 mi", and a map tile as Pickup soccer's photo. **Beats Before: clearly.**
- **JOIN: 6 · Yes.** A clean Partiful-style page with one sun button. The join drop is broken: your face never shows. Only a sun bead on the sun tint, crossing "7 going". The going row is mostly letters, not faces. **Beats Before: yes, statically.**

## 2 · Keep or cut
faces Keep · mini Keep · stickers Keep · dbl Keep · tapback Keep (move it) · live Keep (rebuild) · sealed Keep · friend Keep · grid Keep · radar Keep (thin it) · bob Keep · drift Keep · vibes Keep · tint Keep (check sun on a phone) · joindrop Keep (fix) · rankrow Keep

## 3 · Top fixes
1. **JOIN.** In `r17.js` (around line 801), `.r17-fly` sits on `#app` at z-index 40, under `.dx-layer.r17-op` at 50, so the lift plays behind the page. Append it inside the layer, or give it z-index 51 or more. Give the bead a 1px deep-sun rim, and start its fall below "Owen, your friend, is going".
2. **MOM live.** Drop from the new row's own avatar into the mini card beside it, not from the faces row about 150pt up. Use the Pool page's size (R about 7, not 4.2), fall straight down, and never cross the name.
3. **DX.** Give Pickup soccer a real photo; its pin and row show map art.
4. **DX radar.** Move pins so no name sits on a ring line. Put the ring labels at each ring's lower right, clear of the pins. Stop "Pools." wrapping alone.
5. **Ranks.** Rows with photos shift about 12pt off the other rows; align them. Restore the missing hairlines (3–4, 6–7, 7–8), cut the info button, and use sentence case ("Ranked by plans done").
6. **JOIN row.** Use real 28 faces, not letter discs. Inset the map crop 20pt (it's clipped at the right). Use a white "Requested" pill, not beige.
7. **MOM tapback.** Anchor the tray over the pressed row's right half, not over the previous caption.
8. **FRIEND.** Merge the two footnotes into one line, show at least 6 tiles, and fix "7  weeks".

## 4 · Hard rules
No breaks: no banned words, no emoji, no money on ranks or in open Pools, amounts are ink with a true −, examples are labelled, nothing is under 13. Near misses:
- Drops and ring lines cross text.
- The radar ripples and bobs every 3.2s forever, and DESIGN.md allows idle motion only as the water's swell. Stop after three ripples.
- A full `pool-sun-tint` page reads cream ("never beige or cream"). Confirm it on an iPhone.
