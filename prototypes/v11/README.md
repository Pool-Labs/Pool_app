# Pool v11: one homepage

This round collapses the earlier versions into one page. The founder's direction:
- the 70s font only
- C's tunnel hero, with the hangout cards that come forward
- the "Money is social now" layout used through "How a pool works"
- the Klarna and Cash App feel, coherent across the whole page
- new college-aged photos
- Drippy as one interactive section
- droplets as a compact card deck
- no 3D remodel of the logo, no topiary or clouds, and no giant footer wordmark

`DESIGN.md` holds the colour, type and layout decisions. `index.html` is the artifact page. `standalone.html` is the same page wrapped as a full document, for local testing.

```bash
python3 prototypes/v11/build.py
```

## What's on the page

1. **Hero:** a tunnel of 24 hangout photos turns as you scroll. "Spend it together" and the waitlist field sit in the calm centre. Further down, the tunnel blurs and four hangouts come forward with captions: Apt 4B groceries, Tahoe, Nia's 21st and Sunday pickleball.
2. **Money is social now:** text beside a big photo.
3. **How a pool works:** the same layout three times, with the photo switching sides. Each photo carries a small slice of the app: the crew's name, chip-ins, the card and a spend.
4. **Your crew's money app:** Klarna's feature list. The photo slides up as each feature turns on.
5. **Meet Drippy:** one full-width interactive panel.
   - Pick an ask: ski cabin, Friday dinner, Sunday court, or rent.
   - Drippy answers with options that fit the pool. Pick one, and a booking receipt appears, showing who has chipped in or who was reminded.
   - Every number adds up against the pool's balance.
6. **Pool with every crew you're in:** two drifting rails of crew cards.
7. **Collect droplets:** one Pool card. Tap, swipe, use the arrow keys or the buttons to see the other card styles and what each costs in droplets.
8. **Built for crews, not debt**, then the **FAQ** and the **waitlist**: name, email, optional school and crew, a handle with a platform picker, and a crew link.
9. **Footer:** the logo, links, the fine print and the photo credits.

## Colour options (review bar)

The pink accent is the default. The bar at the top switches to **Lime**, or to **Soft rainbow**, which gives each coloured field its own light hue. Every option keeps the same ink and buttons, and the choice is remembered in the browser.

## Photos

All photos are from Unsplash. `assets/photos/credits.json` records the photographer and link for each, and the footer credits every photographer whose photo the page uses (`src/used-photos.json`). This round added 23 new college-aged photos: campus, dorm, studying, pickup basketball, intramural soccer, hiking, pizza and tacos. Photos with drinks or revealing outfits were left out. The four hangout cards the founder picked keep their photos.
