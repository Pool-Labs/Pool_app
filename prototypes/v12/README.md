# Pool v12: the researched version

v12 sits beside v11. It keeps everything the founder approved in v11 and rebuilds the rest around research: the psychology of money between friends, where fintech and social apps are heading, and how an AI agent like Drippy earns trust and money.

`INSIGHTS.md` summarises the research and maps each insight to what changed on the page. The full research page is `insights/index.html` (build it with `python3 prototypes/v12/insights/fill.py`), and the three briefs behind it are in `insights/research/`. `FEEDBACK.md` is the founder's running list of likes and dislikes. `DESIGN.md` holds the colour, type and layout decisions.

```bash
python3 prototypes/v12/build.py
```

Published, private to the owner until shared:
- Homepage v12: https://claude.ai/artifact/GFqLeZYVMrpJ9VRxcZo8ra
- The Pool Playbook, the research page: https://claude.ai/artifact/2r7K83UQWmAioVhJhB9GxR
- v11, unchanged: https://claude.ai/artifact/PidqZb19M26atpU1UVKCXp

## The page, top to bottom

1. **Hero:** the tunnel of hangouts from v11. Under the headline, a "Friday dinners" chip fills from 3 of 6 in to 6 of 6, then reads "Booked". That's Pool's map in the first three seconds. On phones the tunnel fills the top of the screen like a tunnel you look into.
2. **Money is social now:** the whirlpool of friends' plans flowing into the pool.
3. **Always know who's in:** the same Tahoe plan, two ways. "The usual way" plays a group chat where Maya fronts $960 and is still chasing $320 weeks later. "With Pool" shows the pool filling as each friend chips in, with a line saying what happens next ("One more and Drippy books it"), then "Booked". This is Pool's version of Uber's map: you always know who's in. Opens with a cited figure: 76% of Gen Z who fronted money for a group expense weren't fully repaid (Zelle, 2026).
4. **How a pool works:** three steps, each in its own soft-cornered bubble with a numbered badge (the middle one tinted), with app slices. "Money in means you're in" and "The money's already in" come from the psychology research.
5. **Your group's money app:** the Klarna-style feature list.
6. **Meet Drippy:** one chat window. Small idea bubbles under the conversation, and a box you can type in. Drippy shows its work, offers options as small cards, asks for the group's yes, books and posts a receipt. It also answers money questions ("What did we spend on food?" returns Apt 4B's year by category) and sends nudges you pick the tone of (chill, hype, spicy), privately.
7. **A pool for every group you're in:** long-term groups with real-sized amounts, opening with a cited figure: it takes more than 200 hours together before you can call someone a close friend (Hall, 2018). The rails keep moving and stop while the pointer or a finger is on them.
8. **Get your own custom Pool card:** Cash App's card rack.
9. **Your year, pooled:** a tap-through story recap of a group's year, in the logo's loud colours. Example numbers. Proposed feature, not yet confirmed.
10. **Built for friends, not debt:** the trust list, including "No one person holds the money". Pool doesn't compare itself with bill-splitting apps anywhere on the page: it's positioned as the social layer of money.
11. **Build your pool:**
    - Pick what the pool is for, how many of you, how often and how much, plus a card look.
    - See the group's year together, and what one person would otherwise front.
    - Saving fills the waitlist's group name.
12. **Get your group in first:**
    - The waitlist, with a line under each optional field saying why it's asked.
    - After you join, a card shows your group's spot on the list, with a seat for each friend you planned for.
13. **Questions, answered:** opens with "What is Pool?" (the social layer of money), then who controls the money, whether Drippy can spend without asking, where the money will be kept, what if a plan costs more than you can spend, and what happens if someone leaves. It claims no bank or insurance before a partner is signed.

## Grounds

Every section is a shade of pastel pink, never white. The section above pours into the next one as liquid: an inline SVG edge per seam, made by `drips.py` at build time. Its drips ooze out and pull back, its edge swells, and drops gather at the long tips, break off and fall. A goo filter melts the pieces into one liquid. It's SVG and CSS only, so it needs no script. The pool-light layer was removed at the founder's request.

## Prototype options

The three dots in the nav (inside the menu on phones) open:
- **Colour:** seven palettes. Pink (default), Navy (the two colours swapped: a navy page with pastel pink type) and Blocks (pink and navy sections take turns), plus four with more energy from the logo's own colours: Hot pink, Hot blocks (hot pink and navy), Pink pop (pink and sunny yellow) and Pool party (sections cycle through pink, yellow, aqua and lime). In the turn-taking palettes every section drips into the next.
- **Headline:** eight lines, set in Fraunces: "Spend it together", "The social layer of money", "Your life is social. Now your money is too.", "Money, made social", "Social spending for everyone", "Do life together. Money included.", "Experience money together" and "Nobody fronts. Nobody chases."
- **Background:** Drips (the default liquid edge), Waves (the seams flow), Ripples (rings spread like drops landing in water) and Plain. Each runs only while on screen and stops with reduced motion.
- **Font:** decided. Titan One everywhere, with the hero headline alone in Fraunces.
- **Drippy:** the eight characters from the character board. Every Drippy on the page redraws.

Choices are remembered in the browser.

## Honesty rules this version keeps

- **Figures:** the only figures that aren't labelled as examples come from cited surveys (Zelle 2026, Ally 2025), with links.
- **Banking:** no bank, issuer or insurance is named or implied. The FAQ says a partner bank will be named before anyone puts money in.
- **Examples:** Drippy is labelled as a preview, and every recap, pool and amount is labelled as an example.
