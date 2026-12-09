# Round 13c · after the system: what changed and why

The same R13c Pool page (`r13c/` is the before), rebuilt to follow `DESIGN.md`. No new design ideas: every line below is a rule applied.
Tokens live once in `tokens.css` (colours, spacing and radii exactly as `npx @google/design.md export --format css-vars DESIGN.md` names them; type as `--format css-tailwind` names them).

## Counts, before → after
Measured from computed styles on the rendered page (390x844), over the three backgrounds, Drippy's popover, the approval, the sticker tray and making a sticker (`tools/audit.py r13c` vs `tools/audit.py r13c2`).

| | before | after |
|---|---|---|
| Distinct text sizes | 12 (12, 12.5, 13, 13.33, 13.5, 14.5, 15, 16, 19, 19.32, 21, 30) | 6 (13, 14, 16 · money 20, 34 · Pool title 26) |
| Distinct colours (resolved, alpha included) | 31 | 15 |
| Distinct radii | 9 (6, 12, 14, 18, 19, 20, 22, 24, full) | 4 (12, 20, 24, full) |
| Transition durations | 5 (200, 250, 300, 350, 450ms) | 3 (140, 200, 240ms) |
| Text under 13px | 10 elements | 0 |
| Literal values in `r13c.css` (colours / font sizes / durations) | 34 / 10 / 5 | 0 / 0 / 0 |
| `legacy-scan r13c2` findings | 3 | 0 |

## Tokens and colour
- One `tokens.css`, loaded first; `r13c.css` holds no literal colour, text size or duration → DESIGN.md front matter; brief "define them once".
- The kit's `--k-*` names now point at the tokens → DESIGN.md · The gate (one source).
- Muted text: kit ink 3 #6B7686 → #56627A, header line #4A5769 → ink 3, radio ring #6F7B8E → ink 3 → DESIGN.md · Colors ("nothing lighter carries words").
- 13px text is ink 3 and 14px text is ink 2 → DESIGN.md components `text-caption`, `text-secondary`.
- Pool colour page: computed #FDF4F5 → the Pool's own tint (pool-red-tint #FCE7E9, from `--t-pool-tint`) → DESIGN.md · Colors (Pool colours, each with a light tint).
- Header: page colour at 84% → translucent white (bg at 84%) with blur; hairline only once the chat is scrolled → DESIGN.md · Elevation & Depth.
- Every hairline (header, receipt rows, popover rows, approval) → line #E9ECF0 → DESIGN.md · Colors ("Line is every hairline").
- Grey fills (#EFF1F4 on "+" and Drippy's open button, rgba press states) → soft #F4F6F8 → DESIGN.md · Colors ("the only grey surface").
- Hold glass: clear #F3F9FC → the Pool's tint #FCE7E9; rim stays 24% ink → DESIGN.md `hold-glass`, Shapes.
- The vote winner's check and the text caret: Pool red → ink → DESIGN.md · Colors (Pool colours only as its water, hold glass, tint).
- Focus ring: sky #86CBEB (1.6:1 on sky 3) → 2px ink, keyboard only → Modern Web Guidance `natural-interactions`, `accessibility`.

## Type
- Pool name: Fraunces 19 → 26 → DESIGN.md `display-pool`.
- Balance: Titan One 30 → 34 → `money-hero`. Receipt amounts 21 → 20 → `money-row`; the sign drawn in Figtree at the same size (was .92em) → money sizes only.
- "$60 deposit": Titan One 16 inline → Figtree 700 14, tabular → three body sizes plus money 34/20 only.
- Header line, day lines, names, sub-lines, vote details, approval status, cover caption: 12, 12.5, 13.5 → 13 caption → DESIGN.md · Typography.
- Receipt line 14.5 → 14 secondary; photo caption 15 → 16 body; vote options 15/600 → 16/700 body-strong; popover rows 15 → 16 body; "Cutting you out…" 15 → 16 → `receipt-row`, `drippy-popover`, Typography.
- Line heights from the scale (1.35 / 1.3 / 1.25); Titan One tracking .005em → 0 → Typography tokens.
- Hidden file input inherits Figtree (it measured 13.33px Arial) → Typography (three families only).

## Shapes, spacing, elevation
- Radii: bubbles 19 → 20; run corners 6 → 12; photos and cover 22 → 24; popover 18 → 12; tray 18 → full; "+" tile 14 → full; make photo 20 → 24 → DESIGN.md · Shapes.
- Bubble padding 8/13/9 → 8/12 → `bubble` (padding 12).
- Every margin, padding and gap onto the 4px steps (3 → 4, 5 → 4, 6 → 8, 10 → 12, 13 → 12, 14 → 16, 18 → 16, 22 → 24, 2 → 4) → DESIGN.md · Layout.
- Receipt rows: 56 tall with hairlines at their top and bottom → `receipt-row`.
- The bar rests 32 above the bottom (was 30) → 4px grid.
- Shadows: composer's red-brown shadow, tray, popover, make photo and pill → the float shadow; bubbles and round buttons → the hairline shadow → Elevation & Depth.
- Round buttons: white with a 0.5px ink ring → white, the hairline shadow, no ring → `icon-button`; Shapes ("no ink outlines on UI chrome").
- Popover: 1px outline and the pointer tail removed → `drippy-popover`, Shapes.
- Stickers: 52–56 on photos and 76 for made ones → 56 → `sticker`. Tray previews 46 → 44.
- Avatars in the vote 18 → 20, in the approval 22 → 24 → 4px grid.

## Anti-slop
- Drippy's popover lost its heading ("Ask Drippy · everyone sees the answer"): now three plain rows → `drippy-popover`; Gemini (no eyebrow labels).
- Checked and kept: no chips, badges, stat strips, live dots, nested boxes, glows, gradient text or em-dashes; one action per section; amounts ink, tabular, true minus; "Example" labels.
- Visible copy elsewhere in the build: "pool" → "Pool" (13 strings in `data.js`, one in `r12.js`) → DESIGN.md word rules.

## Motion
- Interface transitions now 140, 200 or 240ms, ease-out `--ease`, explicit properties; the spring curve and the 250–450ms ones are gone → DESIGN.md · Do's and Don'ts; Gemini.
- Drippy's popover opens with a 140ms fade, 4px rise and .97 scale from its button (was a JS spring from .4) → Modern Web Guidance `menu`, `animate-to-from-top-layer`.
- Reduced motion, rule by rule: the water stays still; the drop skips the bead and falls in about 0.2s; the slap is 80ms with no overshoot; a flick's arc is 0.22s with no spin; typing dots stay still; the spinner slows to 6s → brief; Modern Web Guidance `motion`, `spinner`.
- The kit's global `0.01ms` rule no longer reaches the Pool page → Modern Web Guidance `motion` ("never globally").
- Physics unchanged: water, drop, drag spring, slap, flick.

## Modern web
- Drippy's popover: a native `popover="auto"` right after its button, the button its command invoker (`commandfor`/`command="toggle-popover"`, `popovertarget` where invokers are missing), CSS anchor positioning with a flip, rows in a `focusgroup` menu (arrow keys and roles installed where focusgroup is missing), keyboard open enters the menu, Esc and light dismiss from the browser. Script placement and a hidden-div fallback cover older browsers → `menu`, `viewport-aware-dropdowns`, `natural-interactions`.
- Header hairline: a scroll-driven animation (`scroll-timeline` on the chat, `timeline-scope` on the page) with a scroll-listener fallback → `shrinking-header-on-scroll`, `state-aware-sticky-headers`.
- Stickers: tap or Enter/Space sticks one onto the photo, as well as dragging → `drag` (a single-pointer and keyboard alternative). `touch-action: none`, pointer capture and `lostpointercapture` were already in place.
- "Cutting you out…" uses a native indeterminate `<progress>` labelled by its words → `spinner`.
- `scroll-padding` keeps focus clear of the header and the bar → `form-factor-adaptation`. `100dvh` and the safe areas were already in place.
- legacy-scan: the face stagger uses `sibling-index()` with the `:nth-child` list kept for older browsers (`r9.css`); `replaceChildren()` (`discover.js`); `URLSearchParams` (`kit.js`) → `dynamic-sibling-animations`, `js`.

## What the system costs here (for the gate)
- Line #E9ECF0 nearly vanishes on sky 3 and on the Pool tint. The receipt rows' hairlines are hard to see on Sky and Pool colour.
- The white frosted header reads as a white band over the Sky page. On Pool colour and Photo it reads as part of the page.
- The 26 name and 34 balance make the header about 8pt taller.
- Made stickers are smaller (56, was 76).

## Not changed
- Home, Fill the card, Discover and You (Round 12 A) keep their own sizes and radii. Only the shared tokens (including ink 3) and the three legacy-scan fixes reach them.
- The message field shows the caret but no focus ring: an ink ring on the composer would break "no ink outlines on UI chrome".
- DESIGN.md is unchanged: no rule needed a new token. `npx -y @google/design.md lint DESIGN.md` is clean.
