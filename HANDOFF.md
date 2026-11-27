# Pool website: handoff for the next thread

Last updated 1 November 2026, after round 3. This is everything a new session needs to pick up the work. Read it fully, then `prototypes/v12/FEEDBACK.md`, the founder's running list of likes and dislikes.

## Shipped: the real website (20 November 2026)

The sections below this one describe the v12 prototype era. The real site superseded it.

- **The real site** is `site/` on branch `claude/site-real` (build: `python3 site/build.py` → `site/dist/`). It is published by copying `site/dist/index.html`, `robots.txt`, `sitemap.xml` and `assets/*` into the repo `pool-labs/pool-website` (branch `main`), then a Vercel production deployment (team `team_8BjCRXzFPVHoyZcFN9E2TDBM`, project `prj_th64FTIt7DuA1lDj2TdWY3I8OzIf`). Live at https://poolapp.co (and https://pool-website-lovat.vercel.app). **Shipped to production on 22 Nov** from branch `round9-copy` (pool-website `main` fast-forwarded to 22ea844): copy pass, contact page, droplets v2, stories row, title-case headings. Preview work happens on `round9-copy` in both repos; production only after the founder says "ship it". Commit messages carry only the Claude-Session line (no model names). **Emails (26 Nov):** Vercel Production env has LOOPS_CONTACT_ID (Loops transactional "Contact form": name, email, topic, message, replyTo), LOOPS_WAITLIST_ID ("Waitlist" welcome from Hussam: firstName, inviteLink, sent once to new sign-ups by api/join.js) and CONTACT_TO=alsalitih@poolapp.co. Sending domain mail.poolapp.co (Loops/SES); DNS records in Namecheap.
- **Every section is locked and live:** hero, Money is social now, How a pool works, Money that moves like your group, Meet Drippy, Groups (G0, two photo rails), the waitlist, the FAQ and the footer. Change a locked section only when the founder asks.
- **FAQ (locked 20 Nov):** laptops show F17, the frosted list of all seven questions beside a card stack (calm white cards behind, the answer card in its colour, Drippy peeking over and changing his face per question). Phones show the Wallet stack: white question cards that open in place and turn their colour, with Drippy peeking over the open card. No auto-scrolling. The other layouts tried (F0 to F18, the sheet, the 3D props) are in branch `round8-faq` history; the Blender script for the props is `site/tools/drippy3d/faq_props.py`.
- **Smoothness (20 Nov):** the page-tall pour canvas in `lfx.js` clears and draws only the box around the stream and skips drawing off screen; the pool skips drawing off screen; `perf.js` pauses CSS animations in any part of the page that is off screen. Nothing looks different on screen.
- **Share preview:** `site/assets/og.jpg` (1200×630), referenced by absolute URL on the vercel.app domain. `og:image` and `twitter:image` point at `https://poolapp.co/assets/og.jpg` (poolapp.co and www verified in Vercel on 21 Nov).
- **Messaging (21 Nov, founder's direction, on branch `round9-copy` until he approves):** lead with social spending, not chipping in or the maths ("How social spending works"; hero subline "Your life is social. Now your money is too." under the headline "The social layer of money"; never "for every group you’re in" as the hero line, the founder says it reads like bill splitting). Cards: "Each person gets their own virtual card in each pool they’re in" (never "one card per pool"). Control: "The pool creator decides if everyone can spend or only the people they pick." Money: "With a partner bank, never in one person’s account. Pool is a fintech, not a bank." (no promise to introduce the bank). Droplets are the rewards for spending together and scale up: discounts, waived fees, exclusive merch, members-only events, Drippy access, a custom physical Pool card and a say in what Pool builds next (including requesting features); always "Droplets have no cash value." Drippy: "Included free for a limited time" (status line in the Drippy section and the FAQ); droplets list "Drippy access"; never mention a subscription on the site for now. Groups heading: "A pool for everyone you do life with". Hero: headline and subline only, no launch status line. No "Example groups and amounts" labels under Money that moves or Groups; the footer legal line covers examples. Logo: the flat outlined pool from the founder's pitch deck (`site/assets/pool-logo.webp`, icons and og.jpg made from it); the 3D render is retired. Launch: one action label everywhere, "Get early access"; status "Launching very soon"; the list is still called the waitlist in sentences ("Join the waitlist for early access"). The hero wall is now an endless leftward ring per row (`@keyframes ring` in `site.css`), one loop every 64s on laptops and 38s on phones (halved on 21 Nov at the founder's request).
- **Droplets, invites and privacy (21 Nov, branch `round9-copy`):**
  - **Droplets section** (`#droplets`, `site/src/rewards.css` + `rewards.js`, picked 21 Nov): five rewards (Perks, Drops, Access, Make it yours, A say in Pool) joined by one full red line, no states, no progress bars. Laptops: a row of photo cards with the line through red dots above them. Phones: a compact vertical list with the line down the left. The line draws in once on first view. Heading is two lines on phones. All earlier variations and the preview switcher were removed. Top bar: How it works, Droplets, FAQ, Contact (mailto:hello@poolapp.co).
  - **Early access page** (`/early-access`, built by `site/build.py` from `site/src/early-body.html`, `early.css` and `early.js`, with the site's own head, top bar, footer, fonts and `site.css`/`site-extra.css`/`faq.css`): every "Get early access" button opens it; the home page email field hands its address over. Laptop: two columns, intro (heading, a red early-access pass that shows the name as it's typed, three steps) beside the form card with Drippy peeking. Phone: one column, steps hidden. Name and email required; optional age range, school, how often they spend with friends, about how much each month, how many groups, and "What would make Pool the best for you?". Sent to `/api/join`, which stores firstName/lastName and the custom properties ageRange, school, spendFrequency, monthlySpend, groupCount, wishlist (created on first use). The invite link and Share appear there after joining. (21 Nov: rebuilt as a full site page; the old 'what interests you' question was removed.)
  - **Droplet reward photos** (21 Nov): `assets/rw-perks|drops|access|say.webp` (credits in `site/PHOTO-CREDITS.md`); Make it yours is a CSS fan of three custom cards.
  - **Contact page** (`/contact`, from `site/src/contact-body.html`, `contact.css`, `contact.js`; 22 Nov): every Contact link goes there. Team addresses with Copy buttons (mailto links do nothing on computers without an email app). The message form shows only when `GET /api/contact` returns `ready: true`, i.e. Vercel has `LOOPS_CONTACT_ID` (a published Loops transactional email with data variables name, email, topic, message) and Loops has a verified sending domain; until then an "Email us" card shows. Messages go to `CONTACT_TO` (default hello@poolapp.co) and never join the list.
  - **Droplet rewards v2** (22 Nov): `assets/rw2-*.webp`: fair ride (perks), Pool-logo hoodie (drops, logo printed onto a blank stock hoodie), confetti-pit event (access), three real hero cards (make it yours, square version on phones), friends at a phone (a say in Pool). FAQ laptop stack shows each card's colour again; How social spending works heading mask covers descenders.
  - **Money is social now, stories row** (22 Nov, picked by the founder): the old face bubbles are replaced by six photo circles like an Instagram stories row (`site/src/social.css` + `social.js`, assets `soc-*-sq.webp`). Each circle has a thin see-through gap and Instagram's unwatched-story ring (yellow, orange, pink, purple). Names in small type underneath. Laptops: one centred row. Phones: the row starts at the left edge and swipes sideways, about four showing. Circles pop in once on first view. Groups: Dorm 3C, Hotpot club, Concert night, Game night, Apt 4B, Hallway hangs (credits in `site/PHOTO-CREDITS.md`). The A/B/C options and the preview switcher were removed.
  - **Invite tracking:** `site/api/join.js` is a Vercel function (`POST /api/join`), copied to `dist/api/` by the build and published with the site. With `LOOPS_API_KEY` set in Vercel it gives everyone an 8-character invite code (Loops `userId` and `referralCode`), records `referredBy`, and adds 1 to the inviter's `invites` (custom properties are created on first use). After joining, the form turns into the person's invite link with Copy and Share. `?ref=<code>` is kept in localStorage until they join. Without the key it posts to the old Loops form, so sign-ups still save (no links). The site falls back to the form if the function is missing. Order the early access list by `invites`, then sign-up date. Optional `LOOPS_LIST_ID` adds new contacts to a Loops mailing list.
  - **Privacy policy:** `site/src/privacy.html` → `/privacy`, linked from the footer and under the sign-up form. Contact address `privacy@poolapp.co` must exist before launch. Not reviewed by a lawyer.
- **DNS (21 Nov):** cleaned at Namecheap; only five records remain: A @ 216.198.79.1, CNAME www → cname.vercel-dns.com, TXT _dmarc, and the two current _vercel TXTs. Old AWS, SES, Resend, old-Vercel and Google verification records were deleted (the founder lost access to those accounts). Email goes through Loops; add its sending-domain records when set up. To do: Google Search Console under the founder's own account (reminder set for 22 Nov), and email forwards for hello@ and privacy@.
- **QA rule (21 Nov):** after any edit to `page.html`, check that every tag closes (a stray `</div>` once pushed the FAQ and footer on top of the hero) and that the sections stay in order at 1208x600 as well as the usual sizes.
- **Before launch (open):** verify `poolapp.co` in Vercel (two TXT records at Namecheap, host `_vercel`: `vc-domain-verify=poolapp.co,0b5ee6cc634bdde95655` and `vc-domain-verify=www.poolapp.co,b4ade0797dfff2a9bd79`; the A and CNAME records already point at Vercel); a privacy policy page linked from the waitlist and footer; the Loops sending domain; delete the test contact `waitlist-test@poolapp.co` in Loops; consider removing the old prototype pages `/m2` and `/before` from `pool-website`.

## Where things stand

- **The founder prefers v12** (round 8). Build on v12 unless he asks otherwise. v13 and v14 are kept for their ideas: the outside review, the pool-fills hero and the colourways.
- **Live drips in v12:** each section edge is a canvas drawn every frame (`site.js`, "live drips"). Drips gather, stretch, let go and drop down the screen. Drops over the text column fade out before the words, and drops in the side margins keep falling. The SVG edge (`drips.py`) stays for no-script and reduced motion.
- **Two live prototypes.**
  - `prototypes/v12/` is the founder's line through round 6.
  - `prototypes/v13/` is the redesign from the outside review (November 2026); see its README.md for what changed and why.
  - `prototypes/v14/` is the "bigger ideas" build on v13. It has the pool-fills hero that floods into the next chapter, one pinned pool in How a pool works, a flat logo, one photo grade, and eleven three-colour colourways. See its README.md.
  - The founder compares them on his phone. v11 and older versions stay untouched.
- **Phone links:** `bash tools/site-qa/deploy-phone.sh v12` or `bash tools/site-qa/deploy-phone.sh v13`. v13 has its own tests: `node tools/site-qa/v13test.js` and `VER=v13 node tools/site-qa/drip-check.js`.
- **Drippy brief:** a designer brief for the AI companion is at https://claude.ai/artifact/9dDeoj7ZrA5RAv9qvkmpyf. It is private to the founder.
- **All requested work is done and pushed.** The founder has asked for nothing that is still unfinished.
- **What the founder does next:** test round 3 on his iPhone, then pick a headline, colour and background from the page's three-dot menu. The font is decided.
- **Claude Design (11 November):** the founder is taking the taste work to Claude Design, one section at a time, with ratings.
  - The one file he sends is `design-brief/Pool-Claude-Design-Brief.pdf`. It holds every note he has given (up to round 11, plus v13 and v14), the moodboard, the rules, the rating process and the kickoff prompt, with pictures.
  - `Pool-Claude-Design-Brief.md` beside it is the same text.
  - If he comes back with a Claude Design handoff bundle, build it into v12 (or a new version for a big change) and keep the older versions.
- **The v12 artifact shows round 9.** Rounds 10 and 11 are in the code and haven't been published to it yet.
- **Branch:** all work so far is on `claude/pensive-turing-172k6n`. Don't open a pull request unless asked.

| What | Link |
|---|---|
| Homepage v12 (claude.ai artifact, private to the founder) | https://claude.ai/artifact/GFqLeZYVMrpJ9VRxcZo8ra · slug `7b8b4851-885c-41e5-acde-97152b3e3d07` · live version `1794272029-aa58` |
| The Pool Playbook (research page) | https://claude.ai/artifact/2r7K83UQWmAioVhJhB9GxR · slug `0ef4793b-c64a-4f26-bc03-f1eb855148ca` · live version `1793470705-ee26` |
| v11, unchanged | https://claude.ai/artifact/PidqZb19M26atpU1UVKCXp |
| Boards: liquid backgrounds, Drippy characters, round-1 backgrounds | https://claude.ai/artifact/DssRsS64M44FAN37tAfdE6 · https://claude.ai/artifact/T1ARqA32MB4wyyqmtYXrvK · https://claude.ai/artifact/QzQwJaupmFcRKs629TJGix |
| Phone test link (temporary Vercel preview, expired 17:29 UTC on 1 Nov) | Make a new one with `bash tools/site-qa/deploy-phone.sh` |
| Claude Design brief (the one file to send) | `design-brief/Pool-Claude-Design-Brief.pdf`. To rebuild it with fresh pictures, run `node tools/design-brief/shots.js` (server up), then `python3 tools/design-brief/make_pdf.py` |

**Notes on these links:**
- A live version id goes stale as soon as anyone publishes. If a publish is refused as a conflict, re-read the artifact for its current version.
- **The Playbook is one round behind.** It doesn't yet mention:
  - Titan One;
  - the energetic palettes;
  - the How bubbles;
  - the new Build your pool;
  - round 3 (the liquid drips, Titan One with a Fraunces hero headline, the new headlines and copy).

## The product and the founder

- **The company:** Pool is a pre-launch Gen Z "social spending" app for US college students. A friend group pools money first, then spends together from one shared virtual card.
- **Drippy** is Pool's AI agent. It finds options, books on the group's yes and pays from the pool.
- **Droplets** are non-cash rewards that unlock card looks.
- **Positioning:** the founder's words are "the social layer of money". Nobody fronts, and friends share and spend together. Never read as bill splitting, and never compare Pool with bill-splitting apps.
- **Audience:** college students first. That means roommates, teams, chapters, weekly dinners and long-term pools with real-sized amounts. Product context is in `PRODUCT.md`, which predates the "no crew" rule and still uses that word; the website must not.
- **The founder:** Hussam, the cofounder. He dictates by voice, so expect mis-transcriptions:

  | He typed | He meant |
  |---|---|
  | "pill splitting" | bill splitting |
  | "Trippy" | Drippy |
  | "Francis" | Fraunces |
  | "Titan 1" or "the Italian one" | Titan One |
  | "stuck images" | stock images |
  | "ping" | pink |

  When a reading is ambiguous and a wrong guess is costly, ask. Otherwise take the likely reading and say which one you took. "The Italian one" was misread as Shrikhand once, and he corrected it to Titan One.
- **How he works:** he likes to compare options in place on the page, through the three-dot menu, rather than in separate files. He reviews on his iPhone and his Mac.

## Hard rules

- **Secrets:**
  - Unsplash keys are in the env vars `UNSPLASH_ACCESS_KEY` and `UNSPLASH_SECRET_KEY`. Never print, log or commit them; read them at run time.
  - Before every commit, scan the repo for their values.
  - The anonymous Vercel deploy token lives in `.scratch/vercel-v12/.vercel/`. Never commit it.
- **Git:**
  - Use clear commit messages, with the attribution lines the session's system reminder gives.
  - Never put model ids in commits, artifacts or code comments.
- **Content:**
  - No interest, lending, gambling or chance mechanics. Droplets have no cash value.
  - No invented stats, testimonials, partners or user counts. Cited figures only, worded exactly as their sources:
    - **Zelle 2026:** "76% of Gen Z who fronted money for a group expense say they weren't fully repaid".
    - **Ally 2025:** "On average, Gen Z and millennials spend $250 a month on activities with friends, and only 18% budget for them".
    - **Hall 2018:** "It takes more than 200 hours together before you can call someone a close friend". This is the only figure still on the page (Groups). Since round 6 its source chip is hidden at the founder's request; the source is https://news.ku.edu/2018/03/06/study-reveals-number-hours-it-takes-make-friend
  - Label examples as examples.
  - The card is virtual. Name no issuer or bank, and never imply FDIC insurance.
  - No mention of Muslim or halal.
  - Never say "instant", and make no speed claims ("the second it happens" was removed).
  - Never call anyone out for not paying. Nudges are private, and status words are "in", "not in yet" and "Booked", never "owes".
- **Photos:**
  - College-aged and candid. No drinks or bar shelves, no revealing outfits, no brand logos, nobody older-looking. Keep the mix of people diverse.
  - Unsplash is the source; Pinterest and social-media photos belong to the people in them.
  - For each photo you use, call its API `download_location` once. The demo key is limited to 50 requests an hour.
  - Credits go in `prototypes/v12/assets/photos/credits.json`, in the same format as the existing entries.
- **Publishing:**
  - Artifacts start private. The founder is shown a permission prompt for each publish. If he declines, don't retry the same call: tell him, and ask once later.

## How to work on the site

```bash
python3 prototypes/v12/build.py                                    # src/ -> index.html and standalone.html (the same full document)
(cd prototypes && python3 -m http.server 8765 >/dev/null 2>&1 &)   # http://localhost:8765/v12/index.html
node tools/site-qa/v12test.js                                      # interaction tests, desktop and phone; ends with errors []
node tools/site-qa/drip-check.js                                   # headings clear of the drips in every palette
```

More checks, publishing and the phone link are in `tools/site-qa/README.md`:
- the taste lint;
- the inspector, which has 7 known warnings: card-rows, size-count, no-footage, empty-middle (groups), pinned-over-picture (hero), hairline (.tc at 390px), name-only-title;
- impeccable detect, with a baseline of 25 known findings;
- the artifact file list;
- the Vercel phone link and its QR code.

**Before writing any page, use the guidance:**
- read the artifacts server's `guide` topic `pages`;
- load the design-taste-frontend skill;
- if the session lacks the Artifact tool, publish with `mcp__claude-artifacts__publish_files`, using the slug, `base_version` and the files from `publish-list.py`.

### Files

| File | Role |
|---|---|
| `prototypes/v12/drips.py` | Writes the liquid edge between sections: an inline SVG per seam (seeded), plus the `#goo` filter. `build.py` puts one in every section and the footer. |
| `prototypes/v12/build.py` | Assembles the page. It fills placeholders such as `{{SPIN}}`, `{{RACK}}`, `{{FACES:a,b}}`, `{{CARD:…}}`, `{{DRIP0}}`, `{{CREDITS}}` and `{{FEAT_LIST}}`. `grounds()` tags each section with `data-g` (ground role 1, 2 or 3), `data-p` (the role above, which draws the drips), `data-alt` on every other section, and `data-c` (an index cycling 0 to 3). Each `.sec` gets an `<i class="fx">` layer. Photo credits are built from the photos actually used. |
| `prototypes/v12/src/page.html` | All markup, including the nav's prototype options popover `#rbar`. |
| `prototypes/v12/src/site.css` | Main styles. Later blocks override earlier ones, and the file is commented by feature. |
| `prototypes/v12/src/hero.css` | Hero rules. It loads after `site.css`, so it wins: hero phone sizing lives here. |
| `prototypes/v12/src/site.js` | Every behaviour, one commented block per feature. |
| `prototypes/v12/src/drippy.js` | The eight Drippy character SVGs, exposed as `window.DRIPPY`. |
| `prototypes/v12/src/content.json` | The feature list, the whirlpool's moments and the group rails. |
| `prototypes/v12/assets/` | `photos/` (webp at 1400px, plus credits.json), `cards/`, `faces/`, `logo/`, and `fx/` (`wave.svg` 480x60). |
| `prototypes/v12/README.md`, `DESIGN.md`, `INSIGHTS.md`, `FEEDBACK.md` | What's on the page, the design system, the research summary, the founder's likes and dislikes. |
| `prototypes/v12/insights/` | The Playbook. `fill.py` fills `body.html` into `shell.html` to make `index.html`. The three research briefs are in `research/`. |

### How the page works

- **Colours are tokens.**

  | Token | Use |
  |---|---|
  | `--g1`, `--g2`, `--g3` | Grounds |
  | `--ink` | Text |
  | `--on-ink` | Text on ink-filled buttons |
  | `--surface` | Panels |
  | `--veil` | See-through chips |
  | `--field`, `--soft`, `--tint`, `--strong` | Accents |
  | `--mute`, `--dim` | Secondary text |
  | `--arrow`, `--plus` | Themed SVG icons |
  | `--ripc` | Ripple colour |
  | `--foot` | Footer |

  Only the story slides, the card art and the footer use fixed colours.
- **Palettes.** `html[data-pal]` is set by script and stored in localStorage.
  - The values are `pink` (default, no attribute), `navy`, `blocks`, `mint`, `sky`, `lilac`, `sand`, `butter`, `midnight` and `ocean`. Each sets the grounds, ink and accents, plus `--c3` and `--c4` for the new background designs. The hot pink palettes (`hot`, `hotblocks`, `party`) and `pop` were removed in round 4.
  - The turn-taking palettes also set `data-every`, which makes every section drip.
  - `blocks` also sets `data-navyalt`, which turns `data-alt` sections navy with pink type.
  - `party` colours sections by `data-c`.
- **Backgrounds.** `html[data-bg]` is unset for the default Drips, or `waves`, `ripples` or `plain`.
  - Drips are the `.dedge` SVGs: the band's edge swells, the drips stretch and pull back, and drops break off the long tips and fall, all melted together by the `#goo` filter. They're filled with `--prev` and paused off screen (`.dedge.run`).
  - The pool light (caustics) was removed at the founder's request. Don't bring it back.
  - Ripples (`.wrip`) are made by script, only in sections on screen.
  - Waves hide the liquid edge and draw a `wave.svg` mask instead.
  - All of it stops with reduced motion.
  - Sections that drip start their content below the edge's height (`--dh`), so the drips and drops stay clear of headings.
- **Prototype options popover** (`#rbar`), with its rows and localStorage keys:

  | Row | localStorage key |
  |---|---|
  | Colour | `pool-v12-pal` |
  | Headline (`#hero-h`; long options step down a size) | `pool-v12-head` |
  | Background | `pool-v12-bg` |
  | Drippy character | `pool-v12-drippy` |

  On phones the popover sits inside the menu.
- **Hero photos.** The tunnel photos are the `ph` array in `site.js`, and the four big focus photos are `FOC`. Between the headline and the first focus photo, `upd()` crossfades with the scroll (`A0` to `A1` of the hero's progress): the headline lifts and fades, the tunnel blurs back, then Apt 4B fades up. Each tunnel photo carries its own `perspective()` in its transform (no shared `preserve-3d`), because iPhone Safari flattened the shared 3D space and drew the tunnel flat.
- **Drippy chat.**
  - The `S` array in the Drippy block of `site.js` holds the conversations: ski cabin, food spend, Friday dinner, nudge Kai, rent, weekend.
  - Each conversation runs: work steps, intro, options (`opts`), then `pick()` returns the ask, the yes button, the work steps, the receipt (`rc`) and the after-message.
  - Only the chat box scrolls, never the page, and the box also accepts typed questions.
- **Section order:** hero, what (Money is social now), how (bubbles with loose chips, not app screens), features, drippy, card (the rack), groups, join (the waitlist), faq, then the footer. Round 4 removed Your year pooled, Built for friends not debt, and Build your pool; their code is in git history (commit 6186478). Round 5 removed Always know who's in ("The usual way / With Pool"), and with it the Zelle figure.

## Open decisions for the founder

1. **Font:** decided. Titan One everywhere, and Fraunces for the hero headline only (`#hero-h` sets its own `--fd`).
2. **Colour:** one of the ten palettes (Pink, Navy, Blocks, Mint, Sky, Lilac, Sand, Butter, Midnight, Ocean).
3. **Background:** Drips (default), Waves, Ripples, Plain, Aurora, Fade, Dots, Grid or Shapes.
4. **Headline:** eight options in the menu, built around his lines, including "Spending with others, reimagined". Recommended: "Your life is social. Now your money is too." or "Spending with others, reimagined". "Spend it together" is close to Splitcard's line.
5. **Drippy character:** one of the eight.
6. **The Playbook's "Your calls":**
   - who can say yes for the group (recommended: approvers the host picks, with two yeses above an amount the host sets);
   - confirm the promises now on the page: private nudges, nobody can move pool money to themselves, sit a round out privately, a leaver gets their share of what's left, "booked" only with a confirmation number, the year recap;
   - chip in from a link with no app (recommended: build it);
   - no paid placement for Drippy (recommended: commit to it);
   - choose the bank partly on revenue: exempt banks earn about 2.5 times the card fees;
   - launch campus by campus, with real counts only and no invite gates;
   - droplet rules, including the perks now on the page: discounts, waived fees, a custom Pool card and Pool drip. Waived fees, discounts and exclusive merch were approved by him on 17 Nov.

## Known caveats

- **Photos to watch:**
  - `burger-night` (the Burger night tile and the rails) has blurred bar shelves at its right edge.
  - `groceries` looks studio-shot (hero tunnel, Apt 4B).
  - The "Birthday fund" rail card uses a party-hat photo, which the founder has called stock-looking.
  - `four-friends`, `campus-jump` and `arches-pose` are a bit posed.
- **The Playbook** needs a refresh for the latest round.
- **The phone link** is temporary. Make a fresh one per test session with `deploy-phone.sh`, or have the founder claim one. A permanent setup would need the founder's own Vercel login or a token (`vercel login` prints a device link he approves).

## Version history in one line each

v1 to v5 were early directions the founder rejected. v6 to v9 were reference-led boards and builds. v10 brought the tunnel and spiral heroes. v11 became the single homepage, with the whirlpool, card rack, glass nav, font slider and Drippy booking. v12 is the researched version: the map motif, research-led copy and the Playbook, then the founder's rounds:
- **Round 1:** palettes, moving backgrounds, the Drippy chat, homey photos, no bill-splitting comparisons, no pause buttons.
- **Round 2:** Titan One, energetic palettes, How bubbles, drip clearance, the Build your pool sentence.
- **Round 3:**
  - liquid SVG drips that move and drop, which fixed the straight seam and the gaps between sections;
  - the pool light removed;
  - Titan One everywhere, with Fraunces for the hero headline only;
  - eight headline options;
  - copy moved toward "the social layer of money" and "your life is social, now your money is too".
- **Round 4:**
  - the phone tunnel fixed (it rendered flat on iPhone);
  - How chips instead of app screens;
  - the card section above Groups;
  - Recap, Why and Build removed;
  - seven palettes away from pink;
  - five continuous background designs.
- **Round 6:**
  - source chips removed from the page;
  - droplets are now described as perks: discounts, waived fees, a custom Pool card and Pool drip;
  - "no cash value" stays only in the FAQ and the footer.
- **Round 5:**
  - the scroll-led fade from the hero headline into the first hangout;
  - a clear glass nav;
  - the usual-way section removed;
  - copy reframed as social spending for any group;
  - the headline option "Spending with others, reimagined" added, and "Nobody fronts. Nobody chases." dropped.
