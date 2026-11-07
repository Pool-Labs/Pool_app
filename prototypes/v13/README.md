# Pool homepage v13

The second version, built from an outside review of v12 in November 2026. v12 stays as it was, so the founder can compare the two.

The review came from three agents that had no history with the project:
- a senior brand designer;
- a panel of three Gen Z target users;
- a motion and interaction designer.

It also drew on Mobbin references: Klarna, Cash App, Bumble For Friends, Revolut, Wise, WhatsApp, Discord and Town.

## What changed from v12, and why

| Change | Why |
|---|---|
| **Two chapters instead of nine pinks.** Light (one pink) and deep (navy with pink type). Hero and Money is social now are light. Meet Drippy and How a pool works are deep. The card, groups, waitlist and FAQ are light. | Nine seams joined three near-identical pinks, so the drips read as faint stains, and the page had no light-and-dark rhythm. |
| **Drips only where the chapter changes:** Money is social now into Drippy, How into the card, and the FAQ into the footer. They're taller, and their drips lengthen as the seam rises up the screen. | The same edge repeated six to nine times became wallpaper. |
| **Drippy moved up**, right after Money is social now. It opens by itself on "Can you nudge Kai about Tahoe?", the moment the Gen Z panel said they'd screenshot. | It was the most shareable section, and it sat fifth. |
| **Typed questions get a friendly reply** with a way back into the demo. | The old reply read as a dead end. |
| **The hero is shorter:** 230svh on desktop, 290svh on phones, and three hangouts instead of four. Moving between hangouts follows the scroll, not a timer. The tunnel rushes forward and fades, without the 16px blur. | It was slow on phones, and the blur on 65 3D layers was the most expensive effect. |
| **Money that moves like your group is cut.** Its content overlapped How a pool works. | The page was too long. |
| **How a pool works says "do it together", not "settle up".** Three promises sit under the steps: nobody can move pool money to themselves; sit a round out, privately; leave anytime, your share comes back. | The panel looked for trust answers and found them buried in the FAQ. |
| **The FAQ is down to eight questions.** | Twelve was too many. |
| **The waitlist asks for name, email and group up front**, with school and socials folded under "Add school and socials". | Five fields felt like a lot on a phone. |
| **Flagged photos are out of the tunnel, focus photos, whirlpool and rails:** the foreign-plate jeep, the older pickleball group, the party hats, and the posed shots. | They were off-brief. |
| **Livelier physical motion.** Scrolling stirs the whirlpool, the card rack swings on its hooks (up to 7°), the group rails speed up while you scroll, and reveals ease in with a stagger. | The motion review found these too subtle to notice. |
| **The nav switches to the deep chapter's colours** while it's over it. | Navy text on clear glass over navy can't be read. |
| **A Type option** in the three-dot menu: Your pick (a Fraunces hero with Titan One elsewhere), Titan One only, or Fraunces only. | Two reviewers said the two faces clash. The founder's pick stays the default. |
| **Background designs keep the deep chapter as one big rounded panel.** | Cash App and Klarna style. |

Build, test and deploy:

```bash
python3 prototypes/v13/build.py
node tools/site-qa/v13test.js
VER=v13 node tools/site-qa/drip-check.js
bash tools/site-qa/deploy-phone.sh v13
```

localStorage keys are `pool-v13-*`, so v12 and v13 options don't mix.
