# Pool_app

Marketing-site prototypes for Pool, a pre-launch Gen Z "social spending" app: friends pool money first and spend together from one virtual card. Its positioning is "the social layer of money".

**Start here:** read `HANDOFF.md`, which has the current state, links, how to build, test and publish, and the open decisions. Then read `prototypes/v12/FEEDBACK.md`, the founder's likes and dislikes. The live prototypes are `prototypes/v12/` (the founder's line), `prototypes/v13/` (the redesign from the outside review) and `prototypes/v14/` (the bigger ideas: pool-fills hero, colourways). Older versions stay untouched.

**Claude Design:** the founder's full brief and kickoff prompt for Claude Design are in `design-brief/`. The PDF is the file he sends, and the Markdown is its text. If he brings a Claude Design handoff bundle, build it into v12 (or a new version for a big change) and keep the older versions.

## Always

- **Secrets:** never print, log or commit the Unsplash keys (env `UNSPLASH_ACCESS_KEY`, `UNSPLASH_SECRET_KEY`). Scan for them before committing. Never commit anything under `.scratch/`.
- **Pull requests:** no PR unless the founder asks.
- **Model ids:** never in commits, artifacts or code.
- **Copy:**
  - Never the word "crew". Pool always has a capital P.
  - It must never read as bill splitting, and Pool is never compared with bill-splitting apps.
  - No interest, lending or chance mechanics, and droplets have no cash value.
  - Cited figures only, worded exactly as in HANDOFF.md. Examples are labelled.
  - The card is virtual, with no bank named and no FDIC claim. Never "instant".
- **Photos:** college-aged, candid (not stock) and diverse. No drinks, logos or revealing outfits.
- **Before saying a change is done:**
  - rebuild with `python3 prototypes/v12/build.py`;
  - check it at desktop and phone;
  - run `tools/site-qa/` (see its README).
- **The founder dictates by voice.** Read past mis-transcriptions ("pill" means bill, "Trippy" means Drippy, "Titan 1" means Titan One), and say which reading you took.
