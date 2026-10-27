# Pool v8: variations from the founder's Mobbin collection

Built from the "Pool website inspo" Mobbin collection and the founder's notes on each save. Each variation copies the motion of its reference, using the screen recordings from the collection's public page (the MCP previews were caught mid-load). The base is neutral so layouts and motion can be compared before colour is chosen: white, condensed Archivo in black, and Pool turquoise as the one accent. Grail, Squarespace and Atlas are dark in their references, so those carry a Light/Dark switch. Grail also has a serif option.

| Variation | Reference | What it does |
|---|---|---|
| H4 Grail swarm | Grail "Reclaim your life" | A full-width headline over a 3D swarm of hangout photos, plan cards (rent, trips, birthdays) and Pool pattern cards. The swarm turns with the mouse and moves closer on scroll. |
| H5 Card carousel | ramp.design hero | A turntable of Pool cards. Each card's art is a crew's photo, mixed with plain Pool cards. Scrolling spins it faster. |
| H1 Card cloud | ramp.design "Beyond the work" | Hangout photos float around the headline at different depths. On scroll the cloud blurs and four hangouts come forward, each with a caption saying how its pool paid. |
| H3 Portal | Atlas Card | Each scroll step opens a card-shaped window onto a new hangout, which grows to full screen with a caption and a place tag. |
| H2 Tunnel | Squarespace "Made with" | Rows of hangout tiles wrap around the viewer and turn as you scroll. Hovering a tile shows whose pool it is. |
| S1 Chapters | Grail features, with the founder's copy | Six chapters, from "the friend who never pays back" to "made for life together". A big two-line title wraps around a cut-out crew. On phones the title sits above the heads, so no face is covered. Tabs, arrows and swipe jump between chapters. |
| F1 Features | Klarna "Your everyday money app" | A feature list where the active line turns black. Each new photo slides up over the last, with Pool's choices floating on it. |
| R1 Rails | Klarna "Use Klarna at brands you love" | Two rows of crew cards drifting in opposite directions. |
| T1 Reel | TinyWins | A giant POOL wordmark with a fan of hangout photos that gather into a reel as you scroll. |

**Photos.** All photos come from Unsplash through its API. `assets/unsplash/credits.json` holds the photographer, profile link and photo link for each one, and the page footer credits them. Each download was reported to Unsplash's download endpoint, as its guidelines ask. The demo key is limited to 50 requests an hour. Before launch, apply for production access and serve photos from Unsplash's CDN (hotlinking is part of the API terms). `assets/cut/` holds people cut-outs of some of those photos, made with `rembg` (isnet-general-use). `assets/faces/` holds the avatar crops used in the card stacks.

**Still to come.** The 3D Pool logo with falling coins (Hungry Tiger) needs the logo file. Slush and Büro are saved without notes, so they aren't built yet.

`index.html` is the artifact source. `standalone.html` is the same page wrapped as a full document, for local testing.
