# Round 18h · Judge A (pass 2)

## 1. Scores
| Item | Score | Yes/No | Why |
|---|---|---|---|
| MSG | 8 | Yes | With the hairline shadow, the + is the one raised sun, and the badge at 13 reads like iOS's. Sunlight's crisper highlight now shows the tilt at arm's length, and Messages grows out of the button cleanly. |
| NAME | 8 | Yes | Unchanged and right: "Hangouts near you", "Start a hangout", and Pool always means money. The start screen is now on the sky like every other sheet. |
| OUTSIDE | 8 | Yes | The water has a real surface line and swell, the button sits level in it, the group is centred, and no page is white. The preview is now one big card that reads at bubble width ($340 at about 27pt). |
| WORDS | 8 | Yes | "Add my $50" opens "Add to Cabin weekend", with the sun "Add $50". It's one verb throughout and no longer reads like a share of a bill. |

**Sun modes:** Sunlight > Sunrise > Afloat. He'd pick Sunlight: it's still at rest, its light answers the tilt, and it opens Messages with iOS's zoom.
- Sunrise is a good event-only extra.
- Afloat is the only idle loop on a non-water object; DESIGN.md had to write an exception for it.

## 2. Keep or cut
- webwater: **Keep.** It now reads as the Pool's own water with the button floating in it.
- ogcard: **Keep.** One card plus Kayla's face is the clearest preview yet.
- zoomopen: **Keep.** iOS-familiar, and the badge fades during it.
- NAME: **Hangouts.**

## 3. Fixes still real
1. **OG image, square crops:** Kayla's face sits at about x 130–275 of 1200, outside the centre square (285–915), so a square crop cuts her off. Move her onto the card's top edge at x ≥ 300 (overlapping the card as now), or shift the card 60px right.
2. **No-cover card outside the app:**
   - The lighter "air" band still reads as a second slab on the web page, the og image and the Messages mock.
   - On sun surfaces the sky card's water passes the contrast line by far, so fill the water to the top edge there. Keep the deepened air only on the sky invite sheet, where it's needed.
3. **Afloat:** if he doesn't pick it, remove the DESIGN.md idle-motion exception with it. Ship Sunlight, optionally with Sunrise's dip on arrival only.

## 4. Hard rules
None broken.
- No banned words on screen; "split" appears only as a JS string method.
- Capital P throughout, and examples are labelled.
- Text never goes under 13 (the badge is now 13).
- The one raised sun is the + (the Messages sun is a flat icon button, his ask).
- 772 of 772 checks pass.
