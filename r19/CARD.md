# R19 · 19g: Pool draws its own card, the card partner fills in only the digits (22 Dec)

He asked whether Pool can draw its own card and use only the partner's card data. The partner's docs (docs.fluz.app, read 22 Dec) say yes, with one line we don't cross:

- **The server-side reveal** returns the number, CVV and expiry to Pool's server, and needs PCI DSS certification. We don't use it.
- **Secure Elements Card Reveal** is the partner's JS SDK.
  - Each field (number, expiry, CVV) is its own small sandboxed frame, mounted inline anywhere in our own layout.
  - Each frame can be styled: font (from an allowlist of system and Google fonts), size, weight, colour, alignment, letter and word spacing, width, height, border and background colour.
  - It needs no PCI compliance, because the digits never reach Pool's page or servers.
  - A transparent background isn't documented, so each frame sits on a flat colour.
- **Card art.** The partner's custom card art (bank and network approval, 6–8 weeks) is what shows on the issued card and in Apple Wallet. Whether Pool may draw its own card face inside its app isn't covered, so that's a question for the partner. We design as if yes, and label it.

So: **Pool draws the whole card (the Pool's photo, its water, the peel), and only the digits are the partner's frames, placed on Pool's card in Pool's font.** This brings option 3's reveal back.

## Changes (keep all three options, every lock, and everything from 19f not named here)

1. **The card face in the app is Pool's own, everywhere.**
   - It's the locked R15 look: the Pool's photo above, the Pool's water below, the holder's name and "•• 4417".
   - It replaces the dark "partner's standard design" card and the white partner frame around cards.
   - Keep "Example".
   - Remove the "Card partner" wordmark from the card face.
2. **Show card details, on Pool's card.**
   - A quiet "Show card details" control under the card. Tapping it fills three fields in place on Pool's card face: the number in 4 groups, the expiry and the CVV.
   - Each field sits in a flat band of the card's water colour (solid, since the partner's fields have no transparent background), in Figtree, in Pool's ink or white.
   - In the prototype, draw each field as its own small box, so it's visible where the partner's frames go. Label them for the board: "These three fields are the card partner's secure frames".
   - "Hide details" re-masks. Details auto-hide after 60s.
   - One line under the card while shown: "Secured by our card partner".
   - No copy button (copy isn't documented; it's a question for the partner).
3. **Option 3, the reveal worth peeling.**
   - The locked R16 white cover peels away to show Pool's own card for this Pool (Cabin weekend's photo and water, your name), with no partner frame.
   - "Getting your card" until the cover is off, then "Your card is ready".
   - Later steps keep the 56pt row, now in Pool's card style: a tiny card thumbnail, "Your card •• 4417".
   - The bank's drop falls into the card's water as the lighter on-its-way band, the same band as the Pool page, and the card row says "works <date>".
4. **Add to Apple Wallet** is Apple's standard black button under the card, not inside any partner frame. One line under it: "In Wallet, your card shows our card partner's design for now." (Wallet art is the partner's approved art; Pool's own Wallet art is a later step.)
5. **Options 1 and 2:**
   - Home's "Your card" strip shows a tiny Pool card thumbnail.
   - Tapping it opens the card sheet: Pool's card face, Show card details, Add to Apple Wallet.
   - The Pool page's card button opens the same sheet.
6. **The check's fallback widget** (`&idv=widget`) keeps its partner frame: that's the partner's own check, not the card.
7. **Copy and checks.**
   - No card number is ever drawn by Pool outside the three marked field boxes.
   - Contrast passes on the field bands.
   - One sun per screen.
   - The R18 regression passes.
   - Re-shoot everything that changed at 844 and 664.

Version `?v=19g`. Update STRUCTURE.md and the panel steps. Don't commit; report briefly with the key stills.
