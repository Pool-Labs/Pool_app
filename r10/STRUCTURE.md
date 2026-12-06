# Round 10: the stack, the swipe, the pool chat

Built on `r9/` (the Round 8 lock stays: tabs Pools · Moments · + · Discover · You, Sky day with the pool's colour only inside a pool, playful voice, loud "The pool fills", friends' moments drop in, the Pool wordmark only on the virtual card).
Three switches, also on the right-edge handle: `?home=1..4&slide=0..3&chat=1..4` (plus `&s=<screen>&p=<pool>&amt=<n>&still=1`).
Extra deep links: `s=pool-ask` (Drippy's asks open), `s=pool-at` (the @ list open), `s=pool-chat` (chat 3's sheet open), `&tab=moments` (chat 2), `&vote=<n>`.
Names, photos, places and amounts are examples. Files: `app.js` (patched from r9), `r10.css` (p10- classes), `fill.js` (loud polish), `switcher.js`.

## 1 · Home: the stacked cards are back (no add button on Home; the + is the only way to add)
Back cards are solid pool colours; only the front card shows its photo. The order never changes; only the front card does.
- **1 Wallet** (Round 1b): the tops of the other pools (name, balance) show above the front card. Tap one and it glides forward (FLIP, transform only).
- **2 Tucked** (Round 7 Stack): the front card on top, the others tucked under it as one object. Tap one to switch. "1 of 4 · tap a card to switch" until the first switch.
- **3 Deck**: swipe the front card left or right; the next two wait behind it with their names on the peeks; dots under it.
- **4 Live stack** (wildcard): Tucked, and each tucked card shows its latest moment ("Kayla added $40 · 1 h"). No "Just now" section: Home is one object.

## 2 · Adding money: chosen on purpose, confirmed by a swipe that names the pool
The + opens the picker (nothing preselected, fixed order). The Home "Add to Friday dinners" shortcut is gone. Inside a pool, its own + Add goes straight to Amount for that pool (you chose it by opening it). Amount and the duplicate guard are unchanged from Round 9.
- **0 Round 9**: arrow knob, "Slide to add $40".
- **1 The pool is the knob**: the knob is the pool's photo; the track reads "Slide to add / $40 to Friday dinners"; a trail fills behind the knob; past 85% it reads "Let go to add" (and a tick of haptics on Android); release locks it with a check.
- **2 Pull it into the pool**: a $40 coin above the pool (the pool's name on its surface). Pull it down; past 80% the pool rises to meet it ("Let go to drop it in"); release drops it in and the pour begins.
- **3 Swipe the card up** (wildcard): the pool's card with "+$40" on it; push it up past the line and it flies off.
A visually hidden "Add $40 to Friday dinners" button stays for VoiceOver in every option.

## 3 · Pool chat with Drippy
Every option: members talk; money moments live in the same pool; Drippy answers only when called, with **@Drippy** (the @ list puts Drippy first, labelled "Pool's helper · replies for everyone") or **its button in the message field** (opens three asks for this pool). Its replies show to everyone, with the Preview chip. A line at the top: "Drippy only reads messages that call it. Everyone in Friday dinners sees its replies." Drippy's answers carry buttons (a vote on three places); booking anything that uses the pool's card needs a member's slide. Never called an AI agent; only the existing Drippy image.
- **1 One stream** (his lean): the pool's colour header stays pinned (name, plan, balance, card or "+$40 on its way", faces). Below, one stream, newest at the bottom: messages, money moments as cards, Drippy. Composer: sun "+ Add", the field with Drippy's button, send.
- **2 Chat · Moments**: same header, two tabs. Chat as above; Moments is the Round 9 feed with the Add money dock.
- **3 Chat in a sheet**: the Round 9 pool page stays; above Add money, the latest line peeks ("Drippy Three spots for 6…" + Chat). The chat pulls up as a sheet.
- **4 Stream + the plan** (wildcard): One stream, plus a pin under the header that Drippy keeps current ("Friday 8 pm · the plan, kept by Drippy · Seoul Garden leads · 4 of 6 voted"); it updates when people vote.
A friend's add drops into the stream at the bottom (loud: falls and settles); scrolled up, a pill offers it instead. Your own add appears in the stream when you come back from the landing.

## Loud landing polish ("The pool fills")
Fuller pour (wider stream), bigger splash and rise (band up to 20% of the screen), the amount counts up as it appears, one soft drop sound and a haptic tick when your face lands (sound follows the silent switch; haptics only where the browser allows).
